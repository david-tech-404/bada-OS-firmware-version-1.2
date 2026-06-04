import struct, os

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
        flags = struct.unpack('<I', data[pos+4:pos+8])[0]
        size  = struct.unpack('<I', data[pos+8:pos+12])[0]

        path_data = data[pos+16:pos+16+256]
        null = path_data.find(b'\x00\x00')
        if null % 2 != 0: null += 1
        try:
            path = path_data[:null].decode('utf-16-le').strip('/')
        except:
            continue

        full_path = os.path.join(out_path, path.replace('/', os.sep))

        if flags == 0:
            os.makedirs(full_path, exist_ok=True)
            dirs += 1
        elif flags == 1:
            os.makedirs(os.path.dirname(full_path), exist_ok=True)
            file_data = data[pos + 0x810 : pos + 0x810 + size]
            with open(full_path, 'wb') as f:
                f.write(file_data)
            extracted += 1
            if extracted % 200 == 0:
                print(f"  [{extracted}] {path}")

    print(f"\n[+] Listo: {dirs} dirs, {extracted} archivos")

import shutil
shutil.rmtree('/mnt/d/bada-OS/extracted', ignore_errors=True)
extract(
    '/mnt/d/bada-OS/1.2/FactoryFs_S8500_Open_Europe_Common.ffs',
    '/mnt/d/bada-OS/extracted'
)
