"""
Interprete minimo de CIL (.NET IL) para ejecutar los metodos ImageUtils.decompress1 /
decompress2 de Wave_Remaker_NEW.exe directamente sobre un buffer de memoria simulado,
sin necesitar un runtime .NET real.

Modelo de memoria: un unico bytearray grande ("mem"). Todo "puntero" en el codigo
original (arg0=dst, arg1=src, ldsflda de las tablas estaticas) es simplemente un
entero = indice dentro de ese bytearray. Esto replica fielmente la aritmetica de
punteros sin seguridad (unsafe) que usa el C#/C++-CLI original.
"""
import struct
import dnfile
from dncil.cil.body.reader import CilMethodBodyReaderBase
from dncil.cil.body import CilMethodBody
from dncil.clr.token import Token

MASK32 = 0xFFFFFFFF


class Reader(CilMethodBodyReaderBase):
    def __init__(self, pe):
        self.pe = pe
        self.pos = 0

    def read(self, n):
        d = self.pe.get_data(self.pos, n)
        self.pos += n
        return d

    def tell(self):
        return self.pos

    def seek(self, rva):
        self.pos = rva
        return self.pos


def ldc_value(insn):
    if insn.operand is not None:
        return insn.operand
    mapping = {
        'ldc.i4.0': 0, 'ldc.i4.1': 1, 'ldc.i4.2': 2, 'ldc.i4.3': 3, 'ldc.i4.4': 4,
        'ldc.i4.5': 5, 'ldc.i4.6': 6, 'ldc.i4.7': 7, 'ldc.i4.8': 8, 'ldc.i4.m1': -1,
    }
    return mapping[insn.opcode.name]


class CilRunner:
    def __init__(self, exe_path):
        self.pe = dnfile.dnPE(exe_path)
        self.reader = Reader(self.pe)
        self.md = self.pe.net.mdtables
        self._body_cache = {}

    def get_method_row(self, name):
        for row in self.md.MethodDef.rows:
            n = row.Name.value if hasattr(row.Name, 'value') else row.Name
            if isinstance(n, bytes):
                n = n.decode(errors='replace')
            if n == name:
                return row
        return None

    def _rid_to_name(self, rid):
        if rid not in getattr(self, '_rid_cache', {}):
            if not hasattr(self, '_rid_cache'):
                self._rid_cache = {}
            row = self.md.MethodDef.rows[rid - 1]
            n = row.Name.value if hasattr(row.Name, 'value') else row.Name
            if isinstance(n, bytes):
                n = n.decode(errors='replace')
            # memcpy es RVA 0 (metodo externo/pinvoke)
            if row.Rva == 0:
                n = 'memcpy'
            self._rid_cache[rid] = n
        return self._rid_cache[rid]

    def _count_params(self, name):
        # para los helpers que necesitamos: todos toman exactamente 1 parametro (int ptr)
        counts = {
            'ImageUtils.qmd_get_header': 1,
            'ImageUtils.qmd_get_ver': 1,
            'ImageUtils.qmd_get_size': 1,
            'ImageUtils.qmd_get_decompress_size': 1,
            'ImageUtils.decompress1': 3,
            'ImageUtils.decompress2': 3,
        }
        return counts.get(name, 1)

    def get_body(self, name):
        if name not in self._body_cache:
            row = self.get_method_row(name)
            self.reader.seek(row.Rva)
            self._body_cache[name] = CilMethodBody(self.reader)
        return self._body_cache[name]

    def run(self, name, args, mem, table_bases, max_steps=200_000_000):
        """Ejecuta el metodo `name` con argumentos enteros `args` sobre el
        bytearray `mem`. `table_bases` es un dict token_rid -> direccion base
        en `mem` para resolver ldsflda de campos estaticos (las tablas)."""
        body = self.get_body(name)
        insns = body.instructions
        by_offset = {insn.offset: idx for idx, insn in enumerate(insns)}

        args = list(args)
        n_locals = 32  # suficiente holgura; locals no usados quedan en 0
        locs = [0] * n_locals

        def s32(x):
            x &= MASK32
            return x - 0x100000000 if x & 0x80000000 else x

        stack = []
        ip = 0
        steps = 0
        trace = []
        debug = getattr(self, 'debug', False)
        while True:
            steps += 1
            if steps > max_steps:
                raise RuntimeError("demasiados pasos, posible bucle infinito")
            insn = insns[ip]
            if debug:
                trace.append((insn.offset, insn.opcode.name, insn.operand, list(stack), list(locs)))
                if len(trace) > 15:
                    trace.pop(0)
            op = insn.opcode.name
            nextip = ip + 1

            if op == 'nop':
                pass
            elif op.startswith('ldarg'):
                if insn.operand is not None:
                    idx = insn.operand.index if hasattr(insn.operand, 'index') else insn.operand
                else:
                    idx = int(op.rsplit('.', 1)[1])
                stack.append(args[idx])
            elif op.startswith('starg'):
                idx = insn.operand.index if hasattr(insn.operand, 'index') else insn.operand
                args[idx] = stack.pop() & MASK32
            elif op.startswith('ldloc'):
                if insn.operand is not None:
                    idx = insn.operand.index if hasattr(insn.operand, 'index') else insn.operand
                else:
                    idx = int(op.rsplit('.', 1)[1])
                stack.append(locs[idx])
            elif op.startswith('stloc'):
                if insn.operand is not None:
                    idx = insn.operand.index if hasattr(insn.operand, 'index') else insn.operand
                else:
                    idx = int(op.rsplit('.', 1)[1])
                locs[idx] = stack.pop() & MASK32
            elif op.startswith('ldc.i4'):
                stack.append(ldc_value(insn) & MASK32)
            elif op == 'add':
                b = stack.pop(); a = stack.pop(); stack.append((a + b) & MASK32)
            elif op == 'sub':
                b = stack.pop(); a = stack.pop(); stack.append((a - b) & MASK32)
            elif op == 'mul':
                b = stack.pop(); a = stack.pop(); stack.append((a * b) & MASK32)
            elif op == 'and':
                b = stack.pop(); a = stack.pop(); stack.append((a & b) & MASK32)
            elif op == 'or':
                b = stack.pop(); a = stack.pop(); stack.append((a | b) & MASK32)
            elif op == 'xor':
                b = stack.pop(); a = stack.pop(); stack.append((a ^ b) & MASK32)
            elif op == 'shl':
                b = stack.pop() & 0x1F; a = stack.pop(); stack.append((a << b) & MASK32)
            elif op == 'shr':
                b = stack.pop() & 0x1F; a = s32(stack.pop()); stack.append((a >> b) & MASK32)
            elif op == 'shr.un':
                b = stack.pop() & 0x1F; a = stack.pop(); stack.append((a >> b) & MASK32)
            elif op == 'neg':
                a = s32(stack.pop()); stack.append((-a) & MASK32)
            elif op == 'dup':
                stack.append(stack[-1])
            elif op == 'pop':
                stack.pop()
            elif op in ('conv.i4', 'conv.u4', 'conv.u1', 'conv.i1', 'conv.u2', 'conv.i2', 'conv.u', 'conv.i'):
                v = stack.pop()
                if op in ('conv.u1', 'conv.i1'):
                    v &= 0xFF
                elif op in ('conv.u2', 'conv.i2'):
                    v &= 0xFFFF
                stack.append(v & MASK32)
            elif op in ('ldind.i4', 'ldind.u4'):
                addr = stack.pop(); stack.append(struct.unpack_from('<I', mem, addr)[0])
            elif op == 'ldind.i1':
                addr = stack.pop(); v = mem[addr]; stack.append(v - 256 if v >= 128 else v)
            elif op == 'ldind.u1':
                addr = stack.pop(); stack.append(mem[addr])
            elif op == 'ldind.i2':
                addr = stack.pop(); v = struct.unpack_from('<H', mem, addr)[0]
                stack.append(v - 65536 if v >= 32768 else v)
            elif op == 'ldind.u2':
                addr = stack.pop(); stack.append(struct.unpack_from('<H', mem, addr)[0])
            elif op == 'stind.i4':
                v = stack.pop() & MASK32; addr = stack.pop(); struct.pack_into('<I', mem, addr, v)
            elif op == 'stind.i2':
                v = stack.pop() & 0xFFFF; addr = stack.pop(); struct.pack_into('<H', mem, addr, v)
            elif op == 'stind.i1':
                v = stack.pop() & 0xFF; addr = stack.pop(); mem[addr] = v
            elif op == 'ldsflda':
                tok = insn.operand
                rid = tok.value & 0xFFFFFF if isinstance(tok, Token) else tok & 0xFFFFFF
                stack.append(table_bases[rid])
            elif op.startswith('br') or op.startswith('bne') or op.startswith('beq') \
                    or op.startswith('bgt') or op.startswith('bge') or op.startswith('blt') \
                    or op.startswith('ble'):
                target = insn.operand
                if op in ('br', 'br.s'):
                    nextip = by_offset[target]
                elif op in ('brtrue', 'brtrue.s'):
                    v = stack.pop()
                    if v != 0:
                        nextip = by_offset[target]
                elif op in ('brfalse', 'brfalse.s'):
                    v = stack.pop()
                    if v == 0:
                        nextip = by_offset[target]
                else:
                    b = stack.pop(); a = stack.pop()
                    unsigned = op.endswith('.un') or op.endswith('.un.s')
                    if unsigned:
                        av, bv = a & MASK32, b & MASK32
                    else:
                        av, bv = s32(a), s32(b)
                    cond = {
                        'beq': av == bv, 'beq.s': av == bv,
                        'bne.un': av != bv, 'bne.un.s': av != bv,
                        'bgt.un': av > bv, 'bgt.un.s': av > bv,
                        'bgt': av > bv, 'bgt.s': av > bv,
                        'bge.un': av >= bv, 'bge.un.s': av >= bv,
                        'bge': av >= bv, 'bge.s': av >= bv,
                        'blt.un': av < bv, 'blt.un.s': av < bv,
                        'blt': av < bv, 'blt.s': av < bv,
                        'ble.un': av <= bv, 'ble.un.s': av <= bv,
                        'ble': av <= bv, 'ble.s': av <= bv,
                    }[op]
                    if cond:
                        nextip = by_offset[target]
            elif op == 'switch':
                targets = insn.operand
                n = stack.pop()
                if 0 <= n < len(targets):
                    nextip = by_offset[targets[n]]
            elif op == 'call':
                tok = insn.operand
                rid = tok.value & 0xFFFFFF if isinstance(tok, Token) else tok & 0xFFFFFF
                target_name = self._rid_to_name(rid)
                if target_name == 'memcpy':
                    length = stack.pop(); src = stack.pop(); dst = stack.pop()
                    mem[dst:dst + length] = mem[src:src + length]
                    stack.append(dst)
                else:
                    nargs = self._count_params(target_name)
                    call_args = [stack.pop() for _ in range(nargs)][::-1]
                    result = self.run(target_name, call_args, mem, table_bases, max_steps)
                    if result is not None:
                        stack.append(result & MASK32)
            elif op == 'ret':
                return stack.pop() if stack else None
            else:
                raise NotImplementedError(f"opcode no soportado: {op} en IL_{insn.offset:04x}")
            if debug:
                self.last_trace = trace
            ip = nextip
