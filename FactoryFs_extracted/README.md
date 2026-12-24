# Content extracted from FactoryFs_S8500_Open_Europe_Common.ffs

Extracted by file-signature carving (no full TFS4 parser) from the Wave's
factory filesystem. Everything verified with `file`/`unzip` — these are real,
valid files.

| Folder | Count | Size | Content |
|---|---|---|---|
| png/  | 1094 | 8.6M  | UI icons and graphics (RGBA) |
| jpeg/ | 1235 | 24M   | Photos/wallpapers (some with EXIF metadata: "Adobe Photoshop CS3", April 2010) |
| wav/  | 10   | 1.8M  | System sounds / ringtones (16-bit PCM, 44.1kHz) |
| elf/  | 5    | 9.0M  | **Unstripped** ARM binaries/libraries (with debug symbols) |
| zip/  | 11   | 12M   | Java MIDlet apps (J2ME) — confirms Bada ran MIDlets alongside native OSP apps |

`manifest.csv` has the exact offset (start/end) within the original .ffs for
each extracted file, in case they ever need to be relocated back into the
original filesystem.

Note: ELF files were cut using the section header table (e_shoff/e_shnum)
where possible; otherwise the next ELF header found was used as an
approximate boundary.
