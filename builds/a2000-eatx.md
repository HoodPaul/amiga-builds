---
---

# Amiga 2000 EATX

I wanted an A2000 with room for full-size expansion cards, a real floppy drive and a Gotek. The Fractal Design Focus G gave me the space, but I had to make a new drive caddy and support the edge of the motherboard.

## Parts list

The board and expansion cards are at different stages. **Parts ready** means the parts list is covered. **Planned** specifications still need checking on the finished machine.

| Part | Specification | Status | Source |
| --- | --- | --- | --- |
| Case | Black Fractal Design Focus G (FD-CA-FOCUS-BK-W). Original 5¼-inch cage removed and one clearance cut made. | Modified | [eBay listing](https://www.ebay.co.uk/itm/327179875937) · [Fractal Design](https://www.fractal-design.com/products/cases/focus/focus-g/black/) |
| Motherboard | Amiga 2000 EATX, Rev 3.1 build plan. Nine mounting holes line up with the tray. | PCB ordered | [Board project](https://github.com/jasonsbeer/Amiga-2000-EATX) |
| PSU | Corsair SF450, 450 W SFX, 80 PLUS Gold, with an SFX-to-ATX bracket. Allow for an ATX extension lead. | On hand | [eBay listing](https://www.ebay.co.uk/itm/267565148163) |
| Peripheral power cable | Four-pin peripheral lead advertised for the Corsair CX750M. I haven’t confirmed compatibility with the SF450. | Bought | [eBay listing](https://www.ebay.co.uk/itm/177307759076) |
| Accelerator | Amiga N2630, version B, with a 50 MHz 68030 and a socketed MC68882RC50A FPU in PGA68. | Planned | [N2630](https://github.com/jasonsbeer/Amiga-N2630) |
| Chip RAM | 2 MB target with an 8375 Agnus. | Agnus ordered | [eBay listing](https://www.ebay.co.uk/itm/800944263761) |
| Fast RAM | 256 MB target on the N2630. | Planned | [CPU card](https://github.com/jasonsbeer/Amiga-N2630) |
| Custom chips | A500+ donor parts and separately sourced chips including Gary, Paula, two CIAs and Denise. Final Denise revision to check. | Sourcing | Donor hardware |
| Bus controller | Bluster Rev C replacement for the A2000 Buster. | Parts ready | [Bluster](https://github.com/LIV2/Bluster) |
| Expansion | Zorro slots and ISA connectors. The ISA section is included in the parts list. | Planned | [EATX project](https://github.com/jasonsbeer/Amiga-2000-EATX) |
| Native video | Indivision ECS V4 for OCS/ECS computers. | Shipped | [iComp shop](https://shop.icomp.de/en/shop/product/Flickerfixer_Scandoubler.html?flifi_type=OCS_ECS) · [Manual](https://wiki.icomp.de/wiki/Indivision_ECS_V4) |
| HDMI option | RGBtoHDMI with Raspberry Pi Zero. Our Rev 8 design adds a separate Paula audio output for AmiGUS. | Rev 8 untested | [Video board](https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi) |
| Backup HDMI adaptor | RGB2HDMI DX for the A2000 in case our Rev 8 board isn’t ready in time. | Fallback | [eBay listing](https://www.ebay.co.uk/itm/167413312630) |
| RTG graphics | GBAPII++ with Cirrus Logic CL-GD5434. | Bought on AmiBay | [Project](https://gitlab.com/MHeinrichs/A500-GraKa) |
| Sound | AmiGUS sound card. | Planned | [AmiGUS](https://github.com/necronomfive/AmiGUS-pub) |
| Networking and IDE | Zorro LAN IDE CP with Ethernet, IDE and a clock port. | Installation planned | [Zorro LAN IDE CP](https://gitlab.com/MHeinrichs/Zorro-LAN-IDE) |
| IDE controller options | Individual Computers Buddha Zorro card or the RIPPLE IDE from my RetroZen order. I haven’t chosen which to use yet. | To decide | [Buddha](https://www.ebay.co.uk/itm/920070933371) · [RetroZen board](https://retrozen.pl/en_US/p/RIPPLE-IDE-GOLD-CONTROLLER/678) · [Controller notes](../projects.md#networking-storage-and-drives) |
| Optical drive | LG / HL-DT-ST GT80N, 12.7 mm slimline SATA CD/DVD drive, in the top bay. | Caddy reference | [Drive caddy](https://github.com/HoodPaul/amiga-3d-prints/tree/main/drive-caddy-2000-eatx) |
| Optical drive adaptor | Chenyang CY-SA-101 bidirectional IDE (PATA) to SATA converter for the slimline CD/DVD drive. | Bought | [Amazon UK](https://www.amazon.co.uk/dp/B07MC2TMR4) |
| Floppy drive | Samsung SFD-321B 3½-inch drive in the middle bay. | Caddy reference | [Drive caddy](https://github.com/HoodPaul/amiga-3d-prints/tree/main/drive-caddy-2000-eatx) |
| Floppy emulator | Lower bay for a Gotek with FlashFloppy, display and rotary encoder, or a second floppy drive. | Planned | [FlashFloppy](https://github.com/keirf/flashfloppy) |
| Floppy ribbon cable | AmigaKit CABFDD260, 60 cm, for two drives. | Allocated | [AmigaKit](https://www.amigakit.com/a2000-a4000-dual-floppy-drive-cable-60cm-length-p-647.html) |
| Floppy power cable | One two-way power lead for the drive bays. | Allocated | [Power leads](../parts.md#project-components) |
| Floppy adaptor | HDDLW Rev 1 high-density adaptor. Drive compatibility still to check. | Parts ready | [HDDLW](https://github.com/schlae/amiga-hddlw) |
| Cooling and power | Retain the front fans. A printed bar carries the distribution PCB across two unused mounting points 126 mm apart. | Mount designed | [PCB](https://github.com/HoodPaul/amiga-power-distribution) · [Bar](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a2000-eatx-power-distribution-mount) |
| Keyboard | Shared black 3D-printed keyboard with a Mitsumi A500/A500+ mechanism, green LED and ZonKEY 6570 controller. | Working on the A4000D | [Mitsumi keyboard](https://www.ebay.co.uk/itm/800075330488) · [Keyboard cases](../projects.md#keyboard-cases) |
| Keyboard adaptor | 5-pin DIN male to 6-pin mini-DIN female adaptor for the A2000 EATX keyboard socket. | Bought | [DIN adaptor](https://www.ebay.co.uk/itm/178306276619) |
| PS/2 keyboard adaptor | PC keyboard adaptor sold for the Amiga 1500. I plan to use the shared keyboard instead. | Likely to remain unused | [eBay listing](https://www.ebay.co.uk/itm/146384808545) |
| Keyboard controller | ZonKEY 6570 in the shared keyboard. The A500 has its own ZonKEY controller. | Fitted | [ZonKEY](https://www.ebay.co.uk/itm/235736884759) |
| Keyboard feet | Black 3M rubber feet, 12 × 4 mm, for the shared keyboard. | Bought | [Feet](https://www.ebay.co.uk/itm/394861449648?var=663426583256) |
| ROM and software | Kickstart 2.04 ordered. Installed ROM, Workbench and driver versions to follow. | ROM ordered | Build notes |

## Case and drive fit

Three points along the overhanging edge need extra support. I made printed feet for the gap and kept the standard mounting height so the rear connectors and expansion cards would still line up.

The [two-piece drive caddy](https://github.com/HoodPaul/amiga-3d-prints/tree/main/drive-caddy-2000-eatx) uses outer frame V0.10 and inner carrier V0.9d. The slim optical drive sits above two 3½-inch bays. The removable carrier lets me change the lower drive without remaking the front of the case.

## Build diary

- **November 2026** · Ordered the EATX PCB and started collecting parts for the N2630 and Bluster boards.
- **December 2026** · Trial-fitted the motherboard in the Focus G and printed successive drive carriers to check the hole positions.
- **23 December 2026** · Published the drive caddy and power distribution mount.
- **29 December 2026** · Matched the Focus G case and SF450 power supply to their original listings. I also recorded the Mitsumi keyboard and DIN adaptor for the [shared A4000D keyboard](a4000d.md#shared-keyboard).
  - I bought a CY-SA-101 converter for the slimline SATA optical drive in the top bay.
  - I have an RGB2HDMI DX as a fallback for our Rev 8 board. I’m still choosing between the Buddha and RIPPLE IDE controllers.
  - iComp shipped the OCS/ECS version of the Indivision ECS V4.
  - I set aside a 60 cm dual-drive ribbon cable and a separate two-way floppy power lead for this build.

## Still to check

Check the motherboard supports with the cards installed, then measure the Ethernet ribbon route and record the final video arrangement. The Indivision and RGBtoHDMI entries describe two native video options.

[Shared projects](../projects.md) · [Parts and suppliers](../parts.md) · [Amiga 4000D](a4000d.md)
