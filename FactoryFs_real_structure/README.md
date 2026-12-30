# FactoryFs real directory structure and named extraction

`all_paths.txt` — all 3571 real UTF-16 file/directory paths found in the TFS4
filesystem image, in their real on-disk order, each with its byte offset.
This is the actual Wave's factory filesystem tree (confirmed: fixed 2048-byte
(0x800) metadata records per entry storing a null-terminated UTF-16 full
path; file content for small/early files appears to begin very close to the
end of its own entry's record — exact size/offset field within the record
not yet identified).

This directory has 1636 files extracted by file-signature carving (same
method as the original `FactoryFs_extracted/`), each matched to the nearest
preceding real path entry (within 0x900 bytes) and saved under that real
name (`/` replaced with `__`). 760 of the 1636 got a confident name match;
the rest are named `_unmatched_<type>_<offset>.<ext>` (signature found, but
no real path was close enough to trust the match).

See `manifest.csv` for the full offset/path/filename mapping.
