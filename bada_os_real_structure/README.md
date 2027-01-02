# Bada OS real directory structure (reconstructed from FactoryFs_S8500_Open_Europe_Common.ffs)

1497 real files, in their real paths, reconstructed from the Wave's factory
TFS4 filesystem image. This replaces the earlier flat, offset-named
extraction (`FactoryFs_extracted/`, `FactoryFs_real_structure/`) with the
actual on-device folder layout.

## How each file's content boundary was determined
- 773 files: found by file-signature carving (ELF/PNG/JPEG/WAV/ZIP with a
  real end marker — IEND for PNG, FFD9 for JPEG, the RIFF size field for
  WAV, the real End-Of-Central-Directory for ZIP, or the section header
  table for ELF) and matched to their real path (the nearest preceding
  directory-entry record, within 0x900 bytes).
- 743 files: no recognized signature (plain text, XML, .ini config, etc.) —
  extracted via the gap between this entry's own 2048-byte (0x800) metadata
  record and the position where the *next* directory-entry record begins.
  Verified against known file types (e.g. `AppEx/BDAgentUpdate/.../signature.xml`,
  a valid XML manifest with an embedded X.509 certificate chain) — this
  method works well for files stored contiguously with their neighboring
  metadata entries, which in practice is most small/medium files.
- 113 entries were skipped (zero or negative computed size — likely quirks
  of the directory-entry scan, such as overlapping/duplicate path matches).

## Known limitation
No explicit size/offset field was ever found inside the 2048-byte metadata
record itself (tried as a raw byte count, as block/sector counts at several
common block sizes, and as absolute file offsets — none matched). For a
handful of **large** files (confirmed with `z7clientengine.exe`, ~4.5MB),
the gap-to-next-entry heuristic breaks down, meaning large files are likely
stored in a separate, non-contiguous data area of the filesystem that this
method doesn't follow. Those cases are each covered correctly here only
when a real signature was found (see `.../z7update/.../Bin/z7clientengine.exe`
in this tree, which used the signature-based method, not the gap heuristic).

See `../FactoryFs_real_structure/all_paths.txt` for the complete list of all
3571 real paths (files and directories) found in the image, regardless of
whether their content could be extracted.
