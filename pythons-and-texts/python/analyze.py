import subprocess

for lib in ['OspServer.so', 'mappserver.so', 'ShpWinServer.so']:
    path = f'/mnt/d/bada-os/1.2/shpapp/SystemFS/Osp/{lib}'
    result = subprocess.run(['readelf', '--syms', '--wide', path], capture_output=True, text=True)
    syms = []
    for l in result.stdout.splitlines():
        parts = l.split()
        if len(parts) >= 8 and 'FUNC' in l and 'UND' not in l:
            syms.append(parts[-1])
    result2 = subprocess.run(['c++filt'], input='\n'.join(syms), capture_output=True, text=True)
    demangled = result2.stdout.strip().splitlines()
    print(f'=== {lib}: {len(demangled)} funciones ===')
    for s in demangled[:15]:
        print(f'  {s}')
    print()
