# QMD / decompress1 — estado del análisis

## Resuelto y verificado (ejecutando el IL real de Wave_Remaker_NEW.exe)
- `qmd_get_header(ptr)`, `qmd_get_ver(ptr)`, `qmd_get_decompress_size(ptr)` quedaron
  reimplementados en `cil_interp.py` (CilRunner, un intérprete minimo de CIL).
- Contra el Segmento 2 real de `apps_compressed.bin` (seg2_va40100000.bin, QMD\0...):
  - versión = 1283 (0x503)
  - header offset = 0
  - **decompress size = 95.420.416 bytes** — coincide con lo ya documentado
    ("kernel_dec.bin (95MB) descomprimido con Wave_Remaker").
- Tablas estáticas `rc1` y `difftableQMG` (256 entradas uint16 cada una) extraídas
  byte a byte desde los inicializadores C++/CLI del propio .exe — guardadas en
  `rc1.json` / `difftableQMG.json`.
- Formato del bloque (tabla en header+0x100, entradas de 12 bytes: type/param/srcoff),
  switch de 15 tipos confirmado (type 1,3,10,15→memcpy crudo; type 8→64 sub-bloques;
  type 7→LZ vía decompress1/decompress2 — OJO, VER MÁS ABAJO, esto puede estar mal).
- Bug encontrado y corregido: para ver=1283, `lz_mode`=1 (no 0 como creí al principio).

## Sin resolver
Al llamar `decompress1(dst, src=buffer+entry.srcoff, mode=1)` sobre una entrada real
`type=1` (ej. srcoff=0x200000 del seg2), el campo "off1" que decompress1 lee en
`src+4` da un valor absurdo (~1.7 mil millones) — descartado: error de lectura de
bytes, bug de token decompress1/decompress2, transformación previa del buffer,
corrimiento de pocos bytes. Posibles próximos pasos:
- Revisar si el switch realmente mapea type=1 a decompress1/2, o si hay un caso
  que no se tradujo bien (revisar de nuevo el switch completo de qmd_parser).
- Conseguir Wine/Mono en otro entorno para ejecutar Wave_Remaker_NEW.exe de verdad
  y comparar paso a paso contra este intérprete.
- Probar si "type=1" en la práctica舍 siempre va seguido de otro type=1 y quizás
  el verdadero offset/dato está en una codificación distinta (ej. encadenado).

## Uso
```python
from cil_interp import CilRunner
runner = CilRunner('Wave_Remaker_NEW.exe')
runner.run('ImageUtils.qmd_get_decompress_size', [direccion_del_buffer], mem, {})
```
`mem` es un bytearray donde todo "puntero" es un índice entero.
