import subprocess

libs = ['Osp.so', 'mbaseio.so', 'newlibAdaptor.so', 'matrix.so', 'ShpAppFrmwkClient.so']
keywords = ['rc1', 'RC1', 'QMD', 'qmd', 'Rsrc', 'rsrc', 'decrypt', 'AES', 'key', 'resource', 'bitmap', 'font']

for lib in libs:
    path = '/mnt/d/bada-os/1.2/shpapp/SystemFS/Osp/' + lib
    result = subprocess.run(['strings', path], capture_output=True, text=True)
    matches = [l for l in result.stdout.splitlines() if any(k in l for k in keywords)]
    if matches:
        print('=== ' + lib + ' ===')
        for m in matches[:15]:
            print('  ' + m)
