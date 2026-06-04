import subprocess

path = '/mnt/d/bada-os/1.2/shpapp/SystemFS/Osp/ShpAppFrmwkClient.so'
result = subprocess.run(['strings', path], capture_output=True, text=True)
lines = result.stdout.splitlines()

print('Todos los strings de ShpAppFrmwkClient.so:')
for l in lines:
    print(l)
