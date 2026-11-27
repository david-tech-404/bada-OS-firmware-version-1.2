# Bada OS frontend
It’s just the interface and some additional components extracted and placed in this repo—in case anyone wants to reverse-engineer the proprietary firmware that was extracted.

I know artificial intelligence was used to help with the frontend, but THAT DOES NOT MEAN EVERYTHING WAS CREATED BY AI.

## How is it possible to do it, or how was it possible to do it?

1. Download GT-S8500 firmware from Archive.org:
   `https://archive.org/details/s8500-firmwares`
2. Run `extract_pfs.py` on `FactoryFs_S8500_Open_Europe_Common.ffs`
3. Run `extract_pfs.py` on `ShpApp.app`
4. System libraries will be in `SystemFS/Osp/`

## 
