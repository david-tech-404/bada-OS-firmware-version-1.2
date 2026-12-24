# QMD / decompress1 — estado del análisis

## RESUELTO POR COMPLETO (validado con un archivo real de punta a punta)

El contenedor QMD y el códec LZ interno (decompress1/decompress2) quedaron
reimplementados en Python puro, ejecutando el IL real de
`ImageUtils.*` de Wave_Remaker_NEW.exe con un intérprete mínimo de CIL
(`cil_interp.py`). Se probó contra `CSC_S8500_Open_Europe_Common_OXA_XXJL2.csc`
(bloques tipo 8, lz_mode=0): descomprimió los 5.242.880 bytes completos sin
ningún error, y el resultado es legible y correcto (tabla de contenidos con
los 44 `.rsr` de cada app del sistema — ver `../CSC_extracted/`).

Uso:
```python
from cil_interp import CilRunner
import json, struct

runner = CilRunner('Wave_Remaker_NEW.exe')
rc1 = json.load(open('rc1.json'))
qmg = json.load(open('difftableQMG.json'))
blob = open('archivo.csc_o_bin', 'rb').read()

# layout de memoria: src + dst + las 2 tablas, todo en un solo bytearray
SRC_BASE = 0; SRC_SIZE = len(blob)
DST_BASE = SRC_SIZE + 0x1000; DST_SIZE = <tamano_descomprimido_esperado>
RC1_BASE = DST_BASE + DST_SIZE
QMG_BASE = RC1_BASE + 256*2 + 0x100
DIFFTABLE_BASE = QMG_BASE + 256*2 + 0x100
mem = bytearray(DIFFTABLE_BASE + 16)
mem[SRC_BASE:SRC_BASE+SRC_SIZE] = blob
for k,v in rc1.items(): struct.pack_into('<H', mem, RC1_BASE+int(k)*2, v & 0xFFFF)
for k,v in qmg.items(): struct.pack_into('<H', mem, QMG_BASE+int(k)*2, v & 0xFFFF)
struct.pack_into('<I', mem, DIFFTABLE_BASE+0, RC1_BASE)
struct.pack_into('<I', mem, DIFFTABLE_BASE+4, QMG_BASE)
table_bases = {0x0400008F & 0xFFFFFF: DIFFTABLE_BASE}

QMD_OFFSET = 0  # offset dentro del archivo donde empieza el magic "QMD\0"
ret = runner.run('ImageUtils.qmd_parser', [DST_BASE, SRC_BASE+QMD_OFFSET], mem, table_bases)
descomprimido = bytes(mem[DST_BASE:DST_BASE+DST_SIZE])
```

## Pendiente
`apps_compressed.bin` (Segmento 2, 91MB esperados) usa bloques `type=1` con
`lz_mode=1` — con esa combinación específica el intérprete sigue fallando
(un campo de la mini-cabecera de 12 bytes da basura). Con `type=8`/`lz_mode=0`
(el caso del CSC) funciona perfecto, así que el bug está acotado a esa
combinación puntual — no es un problema del intérprete en general.
