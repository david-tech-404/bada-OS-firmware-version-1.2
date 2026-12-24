# CSC_S8500_Open_Europe_Common_OXA_XXJL2.csc — descomprimido y extraído

El .csc usa el mismo contenedor QMD que apps_compressed.bin (misma cabecera
triple-redundante cada 512 bytes, mismo magic "QMD\0"). Se descomprimió
completo (5.242.880 bytes, 0 errores) usando el interprete de CIL en
qmd_decompression/cil_interp.py sobre el IL real de Wave_Remaker_NEW.exe.

`_full_decoded_csc.bin` es el blob descomprimido completo.
Los demás 44 archivos son los `.rsr` (formato GLS_BINARY) de cada app del
sistema, extraídos vía la tabla de contenidos (registros de 52 bytes:
nombre[40] + reservado[4] + offset[4] + tamaño[4]) que empieza justo
después de las entradas "SystemCSC"/"String".

manifest.csv tiene nombre/offset/tamaño de cada uno.
