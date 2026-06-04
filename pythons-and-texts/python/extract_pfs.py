import struct, os, sys

def extract(ffs_path, out_path):
    data = open(ffs_path, 'rb').read()
    print(f"[*] Leyendo {len(data)} bytes...")

    positions = []
    i = 0
    while True:
        pos = data.find(b'DCB:', i)
        if pos == -1: break
        positions.append(pos)
        i = pos + 4

    print(f"[*] {len(positions)} entradas encontradas")
    extracted = 0
    dirs = 0

    for pos in positions:
        header = data[pos:pos+16]
        flags  = struct.unpack('<I', header[4:8])[0]
        size   = struct.unpack('<I', header[8:12])[0]

        path_data = data[pos+16:pos+16+256]
        null = path_data.find(b'\x00\x00')
        if null % 2 != 0: null += 1
        try:
            path = path_data[:null].decode('utf-16-le').strip('/')
        except:
            continue

        full_path = os.path.join(out_path, path.replace('/', os.sep))

        if flags == 0:  # directorio
            os.makedirs(full_path, exist_ok=True)
            dirs += 1
        elif flags == 1:  # archivo
            os.makedirs(os.path.dirname(full_path), exist_ok=True)
            # datos empiezan después del header+ruta, alineados
            data_start = pos + 16 + null + 2
            # alinear a 16 bytes
            data_start = (data_start + 15) & ~15
            file_data = data[data_start:data_start+size]
            with open(full_path, 'wb') as f:
                f.write(file_data)
            extracted += 1
            if extracted % 100 == 0:
                print(f"  [{extracted}] {path}")

    print(f"\n[+] Listo: {dirs} directorios, {extracted} archivos")
    print(f"[+] Extraído en: {out_path}")

extract(
    '/mnt/d/bada-OS/1.2/FactoryFs_S8500_Open_Europe_Common.ffs',
    '/mnt/d/bada-OS/extracted'
)
