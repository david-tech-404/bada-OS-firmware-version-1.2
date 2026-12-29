# apps_compressed.bin — Segment 2 fully decompressed (QMD codec solved)

`kernel_osp_framework.elf` is the complete, byte-for-byte correct decompression
of the QMD-compressed blob embedded in apps_compressed.bin's Segment 2
(95,420,416 bytes). It is itself a nested ELF (same entry point 0x40100000,
8 program headers) containing the real Bada OSP userspace framework —
this is the actual "kernel.bin" referred to in earlier analysis notes.

Verified byte-for-byte identical against a real decompression produced by
the original Wave_Remaker_NEW.exe tool (0 byte differences across all
95,420,416 bytes).

## How it was produced
See `../qmd_decompression/full_decode.py` — this is the tool that does it,
pure Python + a tiny CIL interpreter running the *real* IL of
`ImageUtils.decompress1` from Wave_Remaker_NEW.exe (no Wine, no Windows
needed). The key bug that blocked this for a long time: the QMD block
table's `srcoff` field is relative to the **start of the whole file**, not
relative to where the "QMD" magic itself lives (which is itself offset
0x40000 into the file) — this was the one remaining piece once the
container format itself was already understood.

## What's inside (extracted via file-signature carving, validated with `file`)
- `elf/elf_00000000.elf` — the same nested kernel ELF itself (as its own file)
- `png/` — 8 valid PNG images
- `jpeg/` — 24 valid JPEG images
- `wav/` — 2 valid WAV audio files

Readable embedded strings confirm real Bada source tree paths, e.g.
`../ShpApp2/Application/AppBase/Admin/Delete/AdmUiLbs.c`,
`../ShpMessenger/MMS/UC/MsgUcUiQuickAccess.c`,
`../ShpKJava/MVM/Javacall_Impl/MIDP/javacall_events.c` (Sun's Java ME
reference implementation, used for Bada's KJava/MIDlet support), and
`cairo-pen.c` (the Cairo 2D graphics library).
