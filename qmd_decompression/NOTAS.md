# QMD / decompress1 — RESUELTO POR COMPLETO

El contenedor QMD y el códec LZ interno (`decompress1`) están reimplementados
en Python puro (`cil_interp.py`, un intérprete mínimo de CIL que ejecuta el
IL real de `ImageUtils.*` de Wave_Remaker_NEW.exe — no hace falta Windows
ni Wine).

**Verificado byte a byte contra una descompresión real** hecha con el
Wave_Remaker original: 0 diferencias en los 95.420.416 bytes completos
de Segmento 2 de `apps_compressed.bin`. Ver `../apps_compressed_FULLY_DECOMPRESSED/`.

## El bug que lo bloqueaba (ya resuelto)
El campo `srcoff` de cada entrada de la tabla de bloques QMD es relativo al
**inicio del archivo completo** que se le pasa a `bada_decompress`/
`qmd_parser` — NO relativo a dónde vive el magic `"QMD\0"` en sí (que está
en el offset 0x40000 dentro del archivo). Antes sumaba ese 0x40000 de más
en cada cuenta, lo que hacía que la mini-cabecera de 12 bytes de cada bloque
comprimido se leyera en la posición equivocada.

## Uso (ver `full_decode.py` para el ejemplo completo y resumible)
```python
from cil_interp import CilRunner
runner = CilRunner('Wave_Remaker_NEW.exe')
# parsear la tabla de bloques en header_offset + 0x100 (header_offset se
# obtiene con qmd_get_header(0) sobre el ARCHIVO COMPLETO, no un recorte)
# por cada entrada: type/param/srcoff, donde srcoff es offset ABSOLUTO
# desde el inicio del archivo completo.
```

Los tipos de bloque:
- type en {1,3,10,15}: copia directa (memcpy), tamaño = param
- type 8: subtabla de 64 entradas de 16 bits (tamaño/"run" por sub-bloque);
  run==0x1000 significa "sin comprimir" (copia directa), cualquier otro
  valor dispara una llamada real a `decompress1`
- type 1 (ojo, mismo valor "1" pero por posición de switch distinta,
  revisar el selector real `type-1` contra el array de switch): bloque LZ
  completo vía `decompress1`/`decompress2` según la versión del header
