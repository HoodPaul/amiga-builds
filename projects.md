---
---

# Shared hardware projects

Some boards belong to one machine. Others have more than one build on the bench. These are the designs, test reports and printed parts I use to keep track of them.

## Processors and expansion

| Project | Machine | What it does | Source |
| --- | --- | --- | --- |
| N2630 | [A2000 EATX](builds/a2000-eatx.md) | 68030 processor card. My version B plan uses a PGA 68882 and 256 MB of Fast RAM. | [N2630 design](https://github.com/jasonsbeer/Amiga-N2630) |
| PiStorm | [A500](builds/a500.md) | I chose the A500 relocator and Raspberry Pi 3 Model A+ with a 64 GB AmigaOS 3.2.3 SD card. | [AMIGAstore.eu](https://amigastore.eu/853-pistorm.html) |
| PiStorm 600 | [A600](builds/a600.md) | I bought the A600 board without a Raspberry Pi or SD card. I also bought a [FrameThrower 600](#video-audio-and-power) for HDMI output. | [AMIGAstore.eu](https://amigastore.eu/951-pistorm-600.html) |
| Focus G case conversion | [A1200 Tower](builds/a1200-tower.md) | [arymanx](https://www.amibay.com/members/arymanx.15647/) designed and supplied the stainless steel rear panel and baseplate for my A1200 Tower. I painted them satin black. | [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) · [Build notes](builds/a1200-tower.md#rear-panel-and-baseplate) |
| Blizzard 1230-IV | [A1200 Tower](builds/a1200-tower.md) | The 68030 and 68882 FPU both run at 50 MHz. I fitted one [128 MB Keystron SIMM](https://keystron.com/products/128mb-72pin-50ns-low-profile-simm-ram-memory-fit-blizzard-scsi-kit-iv-for-1230-iv-1240-and-1260-accelerators-amiga?variant=32350435835986) to the Phase 5 accelerator and another to its SCSI module, giving 256 MB of Fast RAM. The SCSI module also connects my external BlueSCSI v2. | [eBay listing](https://www.ebay.co.uk/itm/358687801926) · [Card specifications](https://bigbookofamigahardware.com/bboah/Product.aspx?id=151) |
| Bluster | [A2000 EATX](builds/a2000-eatx.md) | CPLD replacement for the A2000 Buster. My parts list is for Rev C. | [Bluster design](https://github.com/LIV2/Bluster) |
| BFG9060 | [A4000D](builds/a4000d.md) | PCBWay made the accelerator PCB. It carries 128 MB of Fast RAM and a [Motorola MC68060RC50](https://amiga68k.com/product/mc68060rc50-cpu-revision-6-mask-71e41j/) revision 6, mask 71E41J. I use the 50 MHz and 100 MHz settings. | [Board design](https://gitlab.com/MHeinrichs/a4000-tk) · [Documentation](https://gitlab.com/tkurbad/amiga-hardware-info/-/tree/master/BFG9060) · [RetroBench32 results](builds/a4000d.md#retrobench32-benchmark) |
| BFG9060 fan bracket | [A4000D](builds/a4000d.md) | I designed and 3D-printed a bracket to hold a 60 × 60 × 15 mm Noctua NF-A6x15 FLX fan over the 68060’s passive heatsink. | [Cooling components](builds/a4000d.md#cooling) · [12 V fan](https://www.amazon.co.uk/dp/B0DJMHV4RP) |
| PMC-to-PCI carrier | [A4000D](builds/a4000d.md) | I ordered an Emerson PrPMC8005E-1259 module for this project. It has a 450 MHz PowerPC G4 and 128 MB of RAM. | [PowerPC module](https://www.ebay.co.uk/itm/184255849620) |
| Elbox Mediator | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | The A4000D uses the 4000Di 3V MK-IV Black with four PCI slots and three available Zorro slots. The A1200 Tower uses a separate TX-series busboard. | [A1200 TX](https://www.elbox.com/products/mediator_pci_1200_tx.html) · [4000Di 3V MK-IV](https://shop.elbox.com/index.php?controller=product&id_product=9&rewrite=mediator-pci-4000di-3v-mk-iv) |
| Elbox Spider II USB 2.0 PCI | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | I bought the [Tower’s Spider II](https://amigastore.eu/en/418-spiderii-usb-20-hi-speed-card-for-mediator-pci.html) from AMIGAstore.eu. Both Mediator builds use this USB controller. The A4000D has a separate 3D-printed mount for a rear USB-A socket. | [Elbox specifications](https://www.elbox.com/products/spider_usb_20_pci.html) · [Mediator driver guide](https://www.elbox.com/mdg.html) · [USB mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/single-usb-mount) |
| USB keyboard and mouse adaptor | [A1200 Tower](builds/a1200-tower.md) | I use one adaptor from [arymanx](https://www.amibay.com/members/arymanx.15647/) running RISKYKVM by arkadiuszmakarenko. The keyboard and mouse share a [four-port GL850G USB hub](https://www.aliexpress.com/item/1005005391073913.html) on the back of the board. | [RISKYKVM firmware](https://github.com/arkadiuszmakarenko/RISKYKVM) · [Build notes](builds/a1200-tower.md#keyboard-and-mouse) |
| Elbox eFlash 4000 | [A4000D](builds/a4000d.md) | This 2 MB Zorro III card can load libraries and ROM updates from flash memory at startup. | [Elbox specifications](https://www.elbox.com/products/eflash_4000.html) · [AMIGAstore.eu](https://amigastore.eu/953-eflash-4000-2mb.html) |
| A7 SIMMs | [A4000D](builds/a4000d.md) | I built these 72-pin SIMMs using chips from [Hyundai donor SIMMs](https://www.ebay.co.uk/itm/287615083199). Four modules provide 16 MB of Fast RAM and a fifth provides 2 MB of usable Chip RAM. | [Board](https://github.com/HoodPaul/amiga-72pin-fpm-simm) · [Test](https://github.com/HoodPaul/amiga-72pin-fpm-simm/blob/main/docs/2026-11-07-FIRST-A4000D-HARDWARE-TEST.md) |

## Networking, storage and drives

| Project | Machine | What it does | Source |
| --- | --- | --- | --- |
| Realtek Ethernet | [A1200 Tower](builds/a1200-tower.md) | The 10/100 Mbps card is fitted and working. I normally connect over Wi-Fi through the BlueSCSI v2. | [Elbox driver guide](https://www.elbox.com/mdg.html) |
| Zorro LAN IDE CP | [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | The card in the A4000D runs the CD-RW drive over IDE. I plan to fit a second card to the A2000 EATX. The Ethernet ribbon length will determine which machine gets the separate RJ45 socket. | [Card](https://gitlab.com/MHeinrichs/Zorro-LAN-IDE) · [LAN mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/zorro-lan-ide-cp-lan-mount) · [Bezel spacers](https://github.com/HoodPaul/amiga-3d-prints/tree/main/zorro-lan-ide-cp/ethernet-bezel-spacers) |
| Amiga A4092 | [A4000D](builds/a4000d.md) | I’ve bought all the parts for the Rev C SCSI-2 controller. I still need to assemble and fit it. | [Controller](https://github.com/A4091/A4092) · [Firmware](https://github.com/A4091/a4091-software) |
| BlueSCSI v2 external | [A1200 Tower](builds/a1200-tower.md) | I use the 25-pin (DB25) model for Wi-Fi and main storage with a 128 GB SanDisk microSD card. The two StarTech readers are still available for CompactFlash. | [Amiga68k](https://amiga68k.com/product/bluescsi-v2-external-db25/) · [BlueSCSI Wi-Fi guide for Amiga](https://bluescsi.com/docs/WiFi-Amiga) |
| BlueSCSI v2 internal | [A4000D](builds/a4000d.md) | I mounted the internal 50-pin model with Wi-Fi flat under the PSU using a 3D-printed bracket, M3 nuts and screws. | [Amiga68k](https://amiga68k.com/product/bluescsi-v2/) · [BlueSCSI](https://bluescsi.com/) · [Bracket files](https://github.com/HoodPaul/amiga-3d-prints/tree/main/bluescsi-a4000-tray) |
| Gotek FlashFloppy PLUS | [A4000D](builds/a4000d.md) | The black Gotek with OLED display and rotary control is fitted and working alongside the TEAC FD-235HF. | [eBay listing](https://www.ebay.co.uk/itm/126371834387) · [Floppy drives](builds/a4000d.md#floppy-drives) |
| Custom Gotek front panel | [A1200 Tower](builds/a1200-tower.md) | [arymanx](https://www.amibay.com/members/arymanx.15647/) designed the 5¼-inch panel and supplied the 3D print files. Jon fitted pin headers to the Gotek so I could use the case wiring. The grey LCD1602 display and panel are working. | [AliExpress](https://www.aliexpress.com/item/1005007758009506.html) · [Panel parts](builds/a1200-tower.md#gotek-front-panel) |
| HDDLW | [A2000](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | I ordered the Rev 1 PCBs. The [TEAC FD-235HF](https://www.ebay.co.uk/itm/227565170610) is fitted in the A4000D. I still need to build the HDDLW adaptor for that machine. | [HDDLW design](https://github.com/schlae/amiga-hddlw) |
| IDE expander | [A4000D](builds/a4000d.md) | Two IDE channels and a floppy pass-through on a compact prototype PCB. | [Board](https://github.com/HoodPaul/amiga-4000d-ide-expansion) |
| Rear SD bay | [A4000D](builds/a4000d.md) | My printed bracket holds the SD35VC0 SD-to-IDE adaptor at the back of the case. I swap manually between SD and a 64 GB SanDisk Extreme PRO CompactFlash card. | [Rear bay bracket](https://github.com/HoodPaul/amiga-3d-prints/tree/main/sd35vc0-expansion-bay-bracket) · [CompactFlash adaptor](https://www.aliexpress.com/item/1005004672188280.html) |

## Video, audio and power

| Project | Machine | What it does | Source |
| --- | --- | --- | --- |
| RGB2HDMI Amiga 500 Angled | [A500](builds/a500.md) | The angled video adaptor uses a Raspberry Pi Zero W and its own configured SD card. | [AMIGAstore.eu](https://amigastore.eu/963-rgb2hdmi-amiga-500-angled.html) |
| FrameThrower 600 | [A600](builds/a600.md) | FT600 HDMI passthrough for PiStorm 600 or PiStorm16. | [eBay listing](https://www.ebay.co.uk/itm/168308383569) |
| Indivision AGA MK3 (A4000D) | [A4000D](builds/a4000d.md) | Converts the Amiga’s native AGA video for a monitor with a VGA or digital input. | [iComp guide](https://wiki.icomp.de/wiki/Indivision_AGA_MK3) · [iComp store](https://shop.icomp.de/en/shop/product/Flickerfixer_Scandoubler.html?flifi_type=A4000D%2FCD32) |
| Indivision AGA MK3 (A1200) | [A1200 Tower](builds/a1200-tower.md) | I use the A1200 and A4000T version for native Amiga video in the Tower. | [eBay listing](https://www.ebay.co.uk/itm/277335897275) |
| Ratte Auto Monitor Switch | [A4000D](builds/a4000d.md) | Lets the Indivision and an RTG graphics card share one monitor. The dual VGA bracket is for the RetroZen case. | [highpuff on AmiBay](https://www.amibay.com/threads/ratte-auto-monitor-switches.2443255/) · [Dual VGA bracket](https://github.com/HoodPaul/amiga-3d-prints/tree/main/ratte-auto-monitor-switch-bracket) |
| Sapphire Radeon 9250 PCI | [A4000D](builds/a4000d.md) | This 128 MB PCI card is fitted to the Mediator for RTG graphics. | [eBay listing](https://www.ebay.co.uk/itm/188912040996) |
| TerraTec SoundSystem 512i Digital | [A4000D](builds/a4000d.md) | PCI sound card with a ForteMedia FM801 chipset. Elbox supplies the `fm801.audio` driver for Amiga AHI. | [Mediator driver guide](https://www.elbox.com/mdg.html) · [Elbox downloads](https://www.elbox.com/downloads_mediator.html) · [eBay listing](https://www.ebay.co.uk/itm/376752905839) |
| Tower graphics | [A1200 Tower](builds/a1200-tower.md) | I use the 128 MB Sapphire Radeon 9250 PCI for RTG graphics. It has VGA, DVI and S-Video outputs. | [eBay listing](https://www.ebay.co.uk/itm/257047096112) |
| Tower sound | [A1200 Tower](builds/a1200-tower.md) | The TerraTec Promedia TT801-QD PCI sound card (version 1.0) is working on the Mediator. | [eBay listing](https://www.ebay.co.uk/itm/397744312078) |
| GBAPII++ | [A2000 EATX](builds/a2000-eatx.md) | RTG graphics using a Cirrus Logic CL-GD5434. | [Graphics project](https://gitlab.com/MHeinrichs/A500-GraKa) |
| RGBtoHDMI and AmiGUS | [A2000 EATX](builds/a2000-eatx.md) | Rev 8 routes Paula stereo to AmiGUS separately from the HDMI video. Hardware testing is still to come. | [Video board](https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi) · [AmiGUS](https://github.com/necronomfive/AmiGUS-pub) |
| Tower fan and floppy power | [A1200 Tower](builds/a1200-tower.md) | I fitted the original boards from [arymanx](https://www.amibay.com/members/arymanx.15647/) in the Tower. We based our own power distribution design on them. | [Tower build](builds/a1200-tower.md#rear-panel-and-baseplate) · [Amiga Power Distribution](https://github.com/HoodPaul/amiga-power-distribution) |
| Drive and fan power | [A2000](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | The board has 5 V and 12 V fan variants. I fitted the 12 V version in the A4000D to power the BFG9060 fan. The two front fans use 5 V from the Berg connector. The separate A2000 EATX mount spans two fan holes in the Focus G. | [12 V guide](https://github.com/HoodPaul/amiga-power-distribution/blob/main/12V-FAN/README.md) · [Boards](https://github.com/HoodPaul/amiga-power-distribution) · [A2000 bar](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a2000-eatx-power-distribution-mount) · [A4000 mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a4000-power-distribution-mount) |

## Keyboard cases

**3D-printed A4000 keyboard case.** I had the case professionally printed in black and fitted a [Mitsumi A500/A500+ keyboard](https://www.ebay.co.uk/itm/800075330488) with a green LED and a [ZonKEY 6570 controller](https://www.ebay.co.uk/itm/235736884759). The assembled keyboard works on my [A4000D](builds/a4000d.md). I bought a [DIN adaptor](https://www.ebay.co.uk/itm/178306276619) to share it with the [A2000 EATX](builds/a2000-eatx.md).

I chose [12 × 4 mm black rubber feet](https://www.ebay.co.uk/itm/394861449648?var=663426583256) for the case and prepared the flexible cable strain relief for printing in TPU. I also chose the ZonKEY 6570 for my separate [A500](builds/a500.md) keyboard.

[Enclosure design reference](https://www.cgtrader.com/3d-print-models/gadgets/pc-laptop/amiga-4000-keyboard-3d-printed-enclosure) · [Video I followed](https://www.youtube.com/watch?v=57I-TQW23pg)

**Checkmate keyboard.** A separate black Checkmate case, an A500/+ keyboard, black keycaps and a Keyrah V3. I keep this assembly separate from the printed A4000 case. [Checkmate](https://www.checkmate1500plus.com/)

[All printed parts](https://github.com/HoodPaul/amiga-3d-prints) · [Parts and suppliers](parts.md)
