# Contenido extraído de FactoryFs_S8500_Open_Europe_Common.ffs

Extracción por firmas de archivo (sin parser completo de TFS4) desde el filesystem
de fábrica del Wave. Todo verificado con `file`/`unzip` — son archivos reales y válidos.

| Carpeta | Cantidad | Tamaño | Contenido |
|---|---|---|---|
| png/  | 1094 | 8.6M  | Iconos y gráficos de UI (RGBA) |
| jpeg/ | 1235 | 24M   | Fotos/wallpapers (algunos con metadata EXIF: "Adobe Photoshop CS3", abril 2010) |
| wav/  | 10   | 1.8M  | Sonidos de sistema / ringtones (PCM 16-bit, 44.1kHz) |
| elf/  | 5    | 9.0M  | Binarios/librerías ARM **sin stripear** (con símbolos de debug) |
| zip/  | 11   | 12M   | Apps Java MIDlet (J2ME) — confirmado: Bada corría MIDlets además de apps OSP nativas |

`manifest.csv` tiene el offset exacto (inicio/fin) dentro del .ffs original de cada
archivo extraído, por si hace falta volver a ubicarlos en el filesystem original.

Nota: los ELF se cortaron usando la tabla de secciones (e_shoff/e_shnum) cuando fue
posible; si no, se usó el siguiente header ELF encontrado como límite aproximado.
