# CSC_S8500_Open_Europe_Common_OXA_XXJL2.csc — decompressed and extracted

The .csc uses the same QMD container as apps_compressed.bin (same
triple-redundant header every 512 bytes, same "QMD\0" magic). It was fully
decompressed (5,242,880 bytes, 0 errors) using the CIL interpreter in
qmd_decompression/cil_interp.py, running the real IL of Wave_Remaker_NEW.exe.

`_full_decoded_csc.bin` is the complete decompressed blob.
The other 44 files are the `.rsr` files (GLS_BINARY format) for each system
app, extracted via the table of contents (52-byte records: name[40] +
reserved[4] + offset[4] + size[4]) that starts right after the
"SystemCSC"/"String" entries.

manifest.csv has the name/offset/size of each one.
