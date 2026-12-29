import json, struct, time, os, sys
from cil_interp import CilRunner
from dncil.cil.body import CilMethodBody
from cil_interp import ldc_value

WHOLE_PATH = 'apps_dec.bin'
STATE_PATH = 'decode_state.json'
OUT_PATH = 'full_decoded.bin'
TIME_BUDGET = 260  # segundos por llamada, deja margen bajo el limite de 300

def extract_array_init(runner, name, elemsize=2):
    row = runner.get_method_row(name)
    runner.reader.seek(row.Rva)
    body = CilMethodBody(runner.reader)
    insns = body.instructions
    entries = {}
    i = 0; n = len(insns)
    while i < n:
        ins = insns[i]
        if ins.opcode.name == 'ldsflda':
            j = i+1; off = 0
            if j < n and insns[j].opcode.name.startswith('ldc.i4') and j+1 < n and insns[j+1].opcode.name == 'add':
                off = ldc_value(insns[j]); j += 2
            if j < n and insns[j].opcode.name.startswith('ldc.i4'):
                val = ldc_value(insns[j]); j += 1
                if j < n and insns[j].opcode.name.startswith('stind'):
                    entries[off // elemsize] = val
                    i = j + 1
                    continue
        i += 1
    return entries


def main():
    runner = CilRunner('Wave_Remaker_NEW.exe')
    rc1 = extract_array_init(runner, '?A0x8bbdda1c.??__E?A0x8bbdda1c@rc1@@YMXXZ')
    qmg = extract_array_init(runner, '?A0x8bbdda1c.??__E?A0x8bbdda1c@difftableQMG@@YMXXZ')

    whole = open(WHOLE_PATH, 'rb').read()
    SRC_BASE = 0
    SRC_SIZE = len(whole)
    SCRATCH_BASE = SRC_SIZE + 0x1000   # para decompress1/2: dst temporal de un solo bloque
    SCRATCH_SIZE = 0x400000            # 4MB alcanza para el bloque mas grande individual
    RC1_BASE = SCRATCH_BASE + SCRATCH_SIZE
    QMG_BASE = RC1_BASE + 256 * 2 + 0x100
    DIFFTABLE_BASE = QMG_BASE + 256 * 2 + 0x100
    MEM_SIZE = DIFFTABLE_BASE + 16

    mem = bytearray(MEM_SIZE)
    mem[SRC_BASE:SRC_BASE + SRC_SIZE] = whole
    for k, v in rc1.items():
        struct.pack_into('<H', mem, RC1_BASE + k * 2, v & 0xFFFF)
    for k, v in qmg.items():
        struct.pack_into('<H', mem, QMG_BASE + k * 2, v & 0xFFFF)
    struct.pack_into('<I', mem, DIFFTABLE_BASE + 0, RC1_BASE)
    struct.pack_into('<I', mem, DIFFTABLE_BASE + 4, QMG_BASE)
    table_bases = {0x0400008F & 0xFFFFFF: DIFFTABLE_BASE}

    # cabecera real: ya confirmamos header_offset=0x40000, version 1283 -> lz_mode=1
    header_off = 0x40000
    table_base = header_off + 0x100
    lz_mode = 1

    # parsear la tabla completa de entradas UNA vez
    entries = []
    i = 0
    while True:
        off = table_base + i * 12
        t, p, s = struct.unpack_from('<III', whole, off)
        if t == 0:
            break
        entries.append((t, p, s))
        i += 1

    total_entries = len(entries)

    # estado: dst_pos acumulado + proximo indice de entrada a procesar
    if os.path.exists(STATE_PATH):
        state = json.load(open(STATE_PATH))
    else:
        state = {'entry_idx': 0, 'dst_pos': 0}
        if os.path.exists(OUT_PATH):
            os.remove(OUT_PATH)

    out_f = open(OUT_PATH, 'r+b' if os.path.exists(OUT_PATH) else 'w+b')

    def decompress_call(name, dst_scratch_off, src_abs, mode):
        # limpiar el scratch antes de cada llamada (evita arrastrar basura de la corrida anterior)
        mem[SCRATCH_BASE:SCRATCH_BASE + SCRATCH_SIZE] = bytes(SCRATCH_SIZE)
        ret = runner.run(name, [SCRATCH_BASE + dst_scratch_off, src_abs, mode], mem, table_bases, max_steps=60_000_000)
        return ret

    t_start = time.time()
    idx = state['entry_idx']
    dst_pos = state['dst_pos']
    processed_this_run = 0

    while idx < total_entries:
        if time.time() - t_start > TIME_BUDGET:
            break
        t, p, s = entries[idx]
        sel = t - 1
        if sel in (0,):  # type=1 -> bloque LZ completo
            src_abs = SRC_BASE + s
            written = decompress_call('ImageUtils.decompress1', 0, src_abs, lz_mode)
            if not written:
                raise RuntimeError(f'fallo decompress1 en entrada {idx} (type={t} srcoff=0x{s:x})')
            chunk = bytes(mem[SCRATCH_BASE:SCRATCH_BASE + written])
            out_f.seek(dst_pos)
            out_f.write(chunk)
            dst_pos += written
        elif sel in (2, 9, 14):  # type in {3,10,15} -> copia cruda
            chunk = whole[s:s + p]
            out_f.seek(dst_pos)
            out_f.write(chunk)
            dst_pos += p
        elif sel == 7:  # type=8 -> sub-bloques de 64 entradas
            local_off = 0
            for j in range(64):
                run = struct.unpack_from('<H', whole, s + j * 2)[0]
                src_abs = SRC_BASE + s + 128 + local_off
                if run == 4096:
                    chunk = whole[s + 128 + local_off: s + 128 + local_off + run]
                    out_f.seek(dst_pos)
                    out_f.write(chunk)
                    written = run
                else:
                    written = decompress_call('ImageUtils.decompress1', 0, src_abs, lz_mode)
                    if not written:
                        raise RuntimeError(f'fallo decompress1 en sub-bloque {j} de entrada {idx}')
                    chunk = bytes(mem[SCRATCH_BASE:SCRATCH_BASE + written])
                    out_f.seek(dst_pos)
                    out_f.write(chunk)
                dst_pos += written
                local_off += run
        else:
            pass  # no-op (tipos sin manejar explicitamente, segun el switch no hacen nada)
        idx += 1
        processed_this_run += 1

    out_f.flush()
    out_f.close()
    state['entry_idx'] = idx
    state['dst_pos'] = dst_pos
    json.dump(state, open(STATE_PATH, 'w'))

    print(f'Procesadas {processed_this_run} entradas en esta corrida.')
    print(f'Progreso total: {idx}/{total_entries} entradas, {dst_pos} bytes de salida.')
    if idx >= total_entries:
        print('*** DESCOMPRESION COMPLETA ***')
    else:
        print('Todavia falta, correr de nuevo para continuar.')


if __name__ == '__main__':
    main()
