# Content extracted from amss.bin (Qualcomm baseband firmware)

File-signature carving, de-duplicated (JPEGs can embed an EXIF thumbnail that
also starts with the JPEG marker, which would otherwise be double-counted as
a separate file). Everything verified with `file`.

- **15 distinct JPEG-LS images** (SOF marker 0xCE — lossless JPEG, not the
  usual baseline JPEG; needs a JPEG-LS-aware decoder, standard `libjpeg`/PIL
  can't open them directly). Likely test/calibration patterns bundled with
  the modem firmware rather than user photos.
- **1 statically-linked ARM ELF executable, no section headers** — likely
  the actual embedded OKL4/Nucleus payload image.
