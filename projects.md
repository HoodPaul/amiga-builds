---
---

# Shared hardware projects

Some boards belong to one machine. Others have more than one build on the bench. These are the designs, test reports and printed parts I use to keep track of them.

## Processors and expansion

| Project | Machine | What it does | Source |
| --- | --- | --- | --- |
| N2630 | [A2000 EATX](builds/a2000-eatx.md) | 68030 processor card. My version B plan uses a PGA 68882 and 256 MB of Fast RAM. I bought the MC68030RC50C processor and MC68882RC50A FPU, both rated at 50 MHz. | [N2630 design](https://github.com/jasonsbeer/Amiga-N2630) · [Processor, FPU and CPLDs](parts.md#board-parts) |
| PiStorm | [A500](builds/a500.md) | I fitted the PiStorm with its A500/A500+ relocator. The Raspberry Pi 3 Model A+ has 512 MB of onboard RAM. I use it for Wi-Fi and boot from a 128 GB SD card with a 64 GB image. | [AMIGAstore.eu](https://amigastore.eu/853-pistorm.html) · [Original kit details](parts.md#a500-and-a600-purchases) |
| PiStorm 600 | [A600](builds/a600.md) | My Raspberry Pi 3 Model A+ has 512 MB of onboard RAM. It handles Wi-Fi and boots from a 128 GB SD card with a 64 GB image. I use the [FrameThrower 600](#video-audio-and-power) for HDMI. | [AMIGAstore.eu](https://amigastore.eu/951-pistorm-600.html) |
| PiStorm32 Lite | [A1200 wedge](builds/a1200.md) | My 8 GB Raspberry Pi 4B boots from a 128 GB SD card with a 64 GB image. A separate Pi Zero 2 W provides Wi-Fi through the A314-CP. | [AMIGAstore.eu](https://amigastore.eu/937-pistorm32-lite-amiga-1200.html) · [A1200 parts](parts.md#a1200-purchases) |
| Focus G case conversion | [A1200 Tower](builds/a1200-tower.md) | [arymanx](https://www.amibay.com/members/arymanx.15647/) designed and supplied the stainless steel rear panel and baseplate for my A1200 Tower. I painted them satin black. | [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) · [Rear panel photo and notes](builds/a1200-tower.md#rear-panel-and-baseplate) |
| Blizzard 1230-IV | [A1200 Tower](builds/a1200-tower.md) | The 68030 and 68882 FPU both run at 50 MHz. I fitted one [128 MB Keystron SIMM](https://keystron.com/products/128mb-72pin-50ns-low-profile-simm-ram-memory-fit-blizzard-scsi-kit-iv-for-1230-iv-1240-and-1260-accelerators-amiga?variant=32350435835986) to the Phase 5 accelerator and another to its SCSI module, giving 256 MB of Fast RAM. The SCSI module also connects my external BlueSCSI v2. | [eBay listing](https://www.ebay.co.uk/itm/358687801926) · [Card specifications](https://bigbookofamigahardware.com/bboah/Product.aspx?id=151) |
| Bluster | [A2000 EATX](builds/a2000-eatx.md) | CPLD replacement for the A2000 Buster. My parts list is for Rev C. | [Bluster design](https://github.com/LIV2/Bluster) |
| BFG9060 | [A4000D](builds/a4000d.md) | PCBWay made the accelerator PCB. I bought two [PGA-206 sockets](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-replacement-parts/Socket-for-68060-processor-PGA-206::1460.html) for the project. The card carries 128 MB of Fast RAM and a [Motorola MC68060RC50](https://amiga68k.com/product/mc68060rc50-cpu-revision-6-mask-71e41j/) revision 6, mask 71E41J. I use the 50 MHz and 100 MHz settings. | [Board design](https://gitlab.com/MHeinrichs/a4000-tk) · [Documentation](https://gitlab.com/tkurbad/amiga-hardware-info/-/tree/master/BFG9060) · [RetroBench32 results](builds/a4000d.md#retrobench32-benchmark) |
| BFG9060 fan bracket | [A4000D](builds/a4000d.md) | I designed and 3D-printed a bracket to hold a 60 × 60 × 15 mm Noctua NF-A6x15 FLX fan over the 68060’s 50 × 50 × 15 mm heatsink. | [3MF files and fitting notes](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a4000-cpu-fan-bracket) · [Cooling components](builds/a4000d.md#cooling) · [12 V fan](https://www.amazon.co.uk/dp/B0DJMHV4RP) |
| PMC-to-PCI carrier | [A4000D](builds/a4000d.md) | I ordered an Emerson PrPMC8005E-1259 module for this project. It has a 450 MHz PowerPC G4 and 128 MB of RAM. I also ordered LSI 9300-16i and 9361-8i brackets to check the fit. | [PowerPC module](https://www.ebay.co.uk/itm/184255849620) · [PPC carrier brackets](parts.md#board-parts) |
| Elbox Mediator | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | The A4000D uses the 4000Di 3V MK-IV Black with four PCI slots and three available Zorro slots. The A1200 Tower uses the six-slot Mediator 1200TX+ Black F. | [A1200 TX](https://www.elbox.com/products/mediator_pci_1200_tx.html) · [4000Di 3V MK-IV](https://shop.elbox.com/index.php?controller=product&id_product=9&rewrite=mediator-pci-4000di-3v-mk-iv) · [Tower busboard](https://sordan.ie/product/795/mediator-pci-1200-tx-black-busboard-6x-pci-for-amiga-tower-elbox/) |
| Elbox Spider II USB 2.0 PCI | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | I bought the [Tower’s Spider II](https://amigastore.eu/en/418-spiderii-usb-20-hi-speed-card-for-mediator-pci.html) from AMIGAstore.eu. Both Mediator builds use this USB controller. The A4000D has a separate 3D-printed mount for a rear USB-A socket. | [Elbox specifications](https://www.elbox.com/products/spider_usb_20_pci.html) · [Mediator driver guide](https://www.elbox.com/mdg.html) · [USB mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/single-usb-mount) |
| SimonGk USB HID keyboard and mouse adaptor | [A1200 Tower](builds/a1200-tower.md) | I use one adaptor from [arymanx](https://www.amibay.com/members/arymanx.15647/) running RISKYKVM by arkadiuszmakarenko. The keyboard and mouse share a [four-port GL850G USB hub](https://www.aliexpress.com/item/1005005391073913.html) on the back of the board. | [RISKYKVM firmware](https://github.com/arkadiuszmakarenko/RISKYKVM) · [Adaptor photo and notes](builds/a1200-tower.md#keyboard-and-mouse) |
| Elbox eFlash 4000 | [A4000D](builds/a4000d.md) | This 2 MB Zorro III card can load libraries and ROM updates from flash memory at startup. | [Elbox specifications](https://www.elbox.com/products/eflash_4000.html) · [AMIGAstore.eu](https://amigastore.eu/953-eflash-4000-2mb.html) |
| A7 SIMMs | [A4000D](builds/a4000d.md) | I built these 72-pin SIMMs using chips from [Hyundai donor SIMMs](https://www.ebay.co.uk/itm/287615083199). Four modules provide 16 MB of Fast RAM and a fifth provides 2 MB of usable Chip RAM. | [Board](https://github.com/HoodPaul/amiga-72pin-fpm-simm) · [Test](https://github.com/HoodPaul/amiga-72pin-fpm-simm/blob/main/docs/2026-11-07-FIRST-A4000D-HARDWARE-TEST.md) |
| A500 Chip RAM and clock | [A500](builds/a500.md) | The ACE2b supplies 2 MB of Chip RAM. The A512 trapdoor expansion carries the real-time clock module. | [ACE2b](https://shop.icomp.de/index.php/en/shop/product/ace2.html) · [A512](https://www.amiga-shop.net/en/Amiga-Hardware/Ram-storage-media/A512-KB-memory-expansion-for-A500::816.html) · [iComp RTC](https://shop.icomp.de/index.php/en/shop/product/rtc-module.html) |
| A600 trapdoor expansion | [A600](builds/a600.md) | I fitted the A604n and its real-time clock module. The expansion brings the A600 to 2 MB of Chip RAM. | [A604n](https://shop.icomp.de/index.php/en/shop/product/a604n.html) · [iComp RTC](https://shop.icomp.de/index.php/en/shop/product/rtc-module.html) |
| A314-CP clockport adaptor | [A1200 wedge](builds/a1200.md) | I use a Raspberry Pi Zero 2 W for Wi-Fi. A 12 cm, 22-pin ribbon cable connects the A314-CP to the clockport. | [A314-CP project](https://github.com/niklasekstrom/clockport_pi_interface) · [Wedge parts](builds/a1200.md#parts-list) |
| A1200 clockport and Gayle adaptors | [A1200](builds/a1200.md) · [A1200 Tower](builds/a1200-tower.md) | I fitted the supplied Gayle adaptor for reset on the wedge. The Alinea four-way expander and 21 mm riser are both unfitted. I bought the Tower’s Gayle adaptor separately. | [Expander kit](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/4-way-clockport-expander-for-Amiga-1200::995.html) · [Riser](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Clock-port-riser-card-for-Amiga-1200::1002.html) · [Cables](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-cables-adapters/Clockport-cable-12cm::665.html) · [Tower adaptor](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Amiga-1200-Gayle-adapter::1065.html) |

## Networking, storage and drives

| Project | Machine | What it does | Source |
| --- | --- | --- | --- |
| Realtek Ethernet | [A1200 Tower](builds/a1200-tower.md) | The 10/100 Mbps card is fitted and working. I normally connect over Wi-Fi through the BlueSCSI v2. | [Elbox driver guide](https://www.elbox.com/mdg.html) |
| Zorro LAN IDE CP | [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | The A4000D card runs the [Pioneer DVR-112D BK DVD writer](https://www.ebay.co.uk/itm/358402770731) over IDE. I plan to fit a second card to the A2000 EATX. I have 14-pin ribbons in three lengths (20, 30 and 50 cm) and two RJ45 extensions (30 and 50 cm). I still need to check the route before choosing a machine for the separate socket. | [Card](https://gitlab.com/MHeinrichs/Zorro-LAN-IDE) · [LAN mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/zorro-lan-ide-cp-lan-mount) · [Bezel spacers](https://github.com/HoodPaul/amiga-3d-prints/tree/main/zorro-lan-ide-cp/ethernet-bezel-spacers) · [CPLDs and cables](parts.md#board-parts) |
| A2000 IDE options | [A2000 EATX](builds/a2000-eatx.md) | I’d prefer the Individual Computers Buddha Zorro controller. I ordered the RIPPLE IDE from RetroZen as an alternative. | [Buddha](https://www.ebay.co.uk/itm/920070933371) · [RetroZen board](https://retrozen.pl/en_US/p/RIPPLE-IDE-GOLD-CONTROLLER/678) |
| Tower IDE controller | [A1200 Tower](builds/a1200-tower.md) | The Elbox 4xEIDE’99 replaced the FastATA MK-V and runs the DVD-RW drive. The external BlueSCSI v2 remains my main storage device. | [Elbox 4xEIDE’99](https://shop.elbox.com/index.php?controller=product&id_product=21&rewrite=4xeide-99-interface) |
| Amiga A4092 | [A4000D](builds/a4000d.md) | I’ve bought all the parts for the Rev C SCSI-2 controller. I still need to assemble and fit it. | [Controller](https://github.com/A4091/A4092) · [Firmware](https://github.com/A4091/a4091-software) · [Controller chips and support parts](parts.md#board-parts) |
| BlueSCSI v2 external | [A1200 Tower](builds/a1200-tower.md) | I use the 25-pin (DB25) model for Wi-Fi and main storage with a 128 GB SanDisk microSD card. The two StarTech readers are still available for CompactFlash. | [Amiga68k](https://amiga68k.com/product/bluescsi-v2-external-db25/) · [BlueSCSI Wi-Fi guide for Amiga](https://bluescsi.com/docs/WiFi-Amiga) · [40 cm SCSI cable](https://www.amigakit.com/blizzard-scsi-cable-p-498.html) |
| BlueSCSI v2 internal | [A4000D](builds/a4000d.md) | I mounted the internal 50-pin model with Wi-Fi flat under the PSU using a 3D-printed bracket, M3 nuts and screws. | [Amiga68k](https://amiga68k.com/product/bluescsi-v2/) · [BlueSCSI](https://bluescsi.com/) · [Bracket files](https://github.com/HoodPaul/amiga-3d-prints/tree/main/bluescsi-a4000-tray) |
| Gotek FlashFloppy PLUS | [A4000D](builds/a4000d.md) | The black Gotek with OLED display and rotary control is fitted and working alongside the TEAC FD-235HF. | [eBay listing](https://www.ebay.co.uk/itm/126371834387) · [Floppy drives](builds/a4000d.md#floppy-drives) |
| Buffered IDE-to-CompactFlash adaptors | [A600](builds/a600.md) · [A1200 wedge](builds/a1200.md) | Each machine has a buffered adaptor. I passed a separate pair to Jon with the TF1260. | [Previous purchases](parts.md#previous-purchases-and-fallback-parts) |
| External Gotek drives | [A500](builds/a500.md) · [A600](builds/a600.md) · [A1200 wedge](builds/a1200.md) | The large FlashFloppy PLUS stays with the A500. The A600 and A1200 wedge share the smaller black Gotek. Both external drives work with their own Sordan cables. The A4000D and A1200 Tower have internal drives. | [A500 drive](https://www.ebay.co.uk/itm/126371834387) · [A1200 drive](https://www.ebay.co.uk/itm/133034967949) · [Interface cables](https://sordan.ie/product/622/interface-cable-adapter---gotek-external-fdd-amiga-500-600-1200/) |
| Custom Gotek front panel | [A1200 Tower](builds/a1200-tower.md) | [arymanx](https://www.amibay.com/members/arymanx.15647/) designed the 5¼-inch panel and supplied the 3D print files. Jon fitted pin headers to the Gotek so I could use the case wiring. The grey LCD1602 display and panel are working. | [AliExpress](https://www.aliexpress.com/item/1005007758009506.html) · [Panel parts](builds/a1200-tower.md#gotek-front-panel) |
| HDDLW | [A2000](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | I ordered the Rev 1 PCBs. The [TEAC FD-235HF](https://www.ebay.co.uk/itm/227565170610) is fitted in the A4000D. I still need to build the HDDLW adaptor for that machine. | [HDDLW design](https://github.com/schlae/amiga-hddlw) |
| IDE expander | [A4000D](builds/a4000d.md) | Two IDE channels and a floppy pass-through on a compact prototype PCB. | [Board](https://github.com/HoodPaul/amiga-4000d-ide-expansion) · [IDE and floppy headers](parts.md#board-parts) |
| Rear SD bay | [A4000D](builds/a4000d.md) | My printed bracket holds the SD35VC0 SD-to-IDE adaptor at the back of the case. I swap manually between SD and a 64 GB SanDisk Extreme PRO CompactFlash card. | [Rear bay bracket](https://github.com/HoodPaul/amiga-3d-prints/tree/main/sd35vc0-expansion-bay-bracket) · [CompactFlash adaptor](https://www.aliexpress.com/item/1005004672188280.html) · [SD35VC0](https://www.aliexpress.com/item/1005012270492071.html) |

## Video, audio and power

| Project | Machine | What it does | Source |
| --- | --- | --- | --- |
| RGB2HDMI Amiga 500 Angled | [A500](builds/a500.md) | I donated the angled RGB2HDMI kit to Jon. It had its own Pi Zero W and configured SD card. | [AMIGAstore.eu](https://amigastore.eu/963-rgb2hdmi-amiga-500-angled.html) |
| FrameThrower | [A500](builds/a500.md) | I use FrameThrower with the PiStorm for HDMI output from the A500. | [PiStorm project](https://github.com/PiStorm/Framethrower_Denise) |
| FrameThrower 600 | [A600](builds/a600.md) | The Retro Ready FT600 passes native video through to HDMI on the PiStorm 600. | [eBay listing](https://www.ebay.co.uk/itm/168308383569) |
| Indivision ECS V4 | [A2000 EATX](builds/a2000-eatx.md) | I’ll use the OCS/ECS version in place of the standard Denise for native Amiga video. | [iComp shop](https://shop.icomp.de/en/shop/product/Flickerfixer_Scandoubler.html?flifi_type=OCS_ECS) · [Manual](https://wiki.icomp.de/wiki/Indivision_ECS_V4) |
| Indivision AGA MK3 (A4000D) | [A4000D](builds/a4000d.md) | Converts the Amiga’s native AGA video for a monitor with a VGA or digital input. | [iComp guide](https://wiki.icomp.de/wiki/Indivision_AGA_MK3) · [iComp store](https://shop.icomp.de/en/shop/product/Flickerfixer_Scandoubler.html?flifi_type=A4000D%2FCD32) |
| Indivision AGA MK3 (wedge) | [A1200](builds/a1200.md) | I use the A1200/A4000T version for native Amiga video. The Tower has a separate unit. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Indivision-AGA-MK3-flickerfixer-for-AGA-Amigas::1357.html) |
| Indivision AGA MK3 (Tower) | [A1200 Tower](builds/a1200-tower.md) | I use the A1200 and A4000T version for native Amiga video in the Tower. | [eBay listing](https://www.ebay.co.uk/itm/277335897275) |
| Ratte Auto Monitor Switch | [A4000D](builds/a4000d.md) | Lets the Indivision and an RTG graphics card share one monitor. The dual VGA bracket is for the RetroZen case. | [highpuff on AmiBay](https://www.amibay.com/threads/ratte-auto-monitor-switches.2443255/) · [Dual VGA bracket](https://github.com/HoodPaul/amiga-3d-prints/tree/main/ratte-auto-monitor-switch-bracket) |
| Amiga HDMI Switch v2 | [A1200 wedge](builds/a1200.md) | I fitted the HDMI switch from highpuff’s Ratte kit in the wedge. The VGA switch went into the Tower. | [highpuff on AmiBay](https://www.amibay.com/members/highpuff.6749/) |
| Ratte Auto Monitor Switch (VGA) | [A1200 Tower](builds/a1200-tower.md) | I use the VGA switch in the Tower, which has an Indivision AGA MK3 and a Radeon 9250. | [highpuff on AmiBay](https://www.amibay.com/threads/ratte-auto-monitor-switches.2443255/) |
| Ratte Monitor Switch with cables | [Spare](parts.md#spares-and-backups) | I’m keeping this switch, its CIA adaptor and both ribbon cables together as a spare. | [shaman on AmiBay](https://www.amibay.com/threads/ratte-monitor-switch-with-cables.2461250/) |
| Ratte switch bracket | [A1200 Tower](builds/a1200-tower.md) | I bought a StarTech two-port serial card for its rear bracket. I designed a separate 3D-printed bracket for the A4000D. | [Donor card](https://www.ebay.co.uk/itm/287175120866) |
| Sapphire Radeon 9250 PCI | [A4000D](builds/a4000d.md) | This 128 MB PCI card is fitted to the Mediator for RTG graphics. | [eBay listing](https://www.ebay.co.uk/itm/188912040996) |
| TerraTec SoundSystem 512i Digital | [A4000D](builds/a4000d.md) | PCI sound card with a ForteMedia FM801 chipset. Elbox supplies the `fm801.audio` driver for Amiga AHI. | [Mediator driver guide](https://www.elbox.com/mdg.html) · [Elbox downloads](https://www.elbox.com/downloads_mediator.html) · [eBay listing](https://www.ebay.co.uk/itm/376752905839) |
| Tower graphics | [A1200 Tower](builds/a1200-tower.md) | I use the 128 MB Sapphire Radeon 9250 PCI for RTG graphics. It has VGA, DVI and S-Video outputs. | [eBay listing](https://www.ebay.co.uk/itm/257047096112) |
| P96 RTG software | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | Both Mediator systems use P96 with their Radeon 9250 graphics cards. | [P96 documentation](https://wiki.icomp.de/wiki/P96) · [Software purchases](parts.md#software) |
| Tower sound | [A1200 Tower](builds/a1200-tower.md) | The TerraTec Promedia TT801-QD PCI sound card (version 1.0) is working on the Mediator. | [eBay listing](https://www.ebay.co.uk/itm/397744312078) |
| GBAPII++ | [A2000 EATX](builds/a2000-eatx.md) | My RTG card uses a Cirrus Logic CL-GD5434. It came with a black PCB, ENIG finish and mounting bracket. | [Graphics project](https://gitlab.com/MHeinrichs/A500-GraKa) · [CL-GD5434 chips](parts.md#board-parts) |
| RGBtoHDMI and AmiGUS | [A2000 EATX](builds/a2000-eatx.md) | Our optional Rev 8 board routes Paula stereo to AmiGUS separately from the HDMI video. It still needs testing. The [RGB2HDMI DX](https://www.ebay.co.uk/itm/167413312630) is my fallback. | [Video board](https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi) · [AmiGUS](https://github.com/necronomfive/AmiGUS-pub) |
| Tower fan and floppy power | [A1200 Tower](builds/a1200-tower.md) | I fitted SimonGk’s original boards in the Tower. He supplied them as [arymanx](https://www.amibay.com/members/arymanx.15647/) on AmiBay. We based our own power distribution design on them. | [Board photo](builds/a1200-tower.md#fan-and-floppy-drive-power) · [Amiga Power Distribution](https://github.com/HoodPaul/amiga-power-distribution) |
| Drive and fan power | [A2000](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | The board has 5 V and 12 V fan variants. I fitted the 12 V version in the A4000D to power the BFG9060 fan. The two front fans use 5 V from the Berg connector. The separate A2000 EATX mount spans two fan holes in the Focus G. | [12 V guide](https://github.com/HoodPaul/amiga-power-distribution/blob/main/12V-FAN/README.md) · [Boards](https://github.com/HoodPaul/amiga-power-distribution) · [A2000 bar](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a2000-eatx-power-distribution-mount) · [A4000 mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a4000-power-distribution-mount) |
| [DB23 connector project](#db23-connectors-for-future-builds) | Future builds | Our 3D-printed ABS bracket adapts a 23-pin solder-cup D-sub connector for right-angle mounting. I prefer M3 brass inserts. | [Connector design](https://github.com/HoodPaul/amiga-db23-alternative) · [Connector purchases](parts.md#board-parts) |
| BitFunx OSSC v1.8 | Shared across Amiga builds | I keep this scan converter with the shared video equipment. | [AliExpress](https://www.aliexpress.com/item/32992317490.html) · [Shared supplies](parts.md#shared-supplies) |

## DB23 connectors for future builds

For future builds that need a 23-pin D-sub connector, I’ll use [our DB23 alternative](https://github.com/HoodPaul/amiga-db23-alternative). I’ll print the bracket in **ABS** and fit a solder-cup connector. The same bracket design takes a **male DB23 for video** or a **female DB23 for the external floppy drive**.

<figure class="diary-photo">
  <a href="photos/diary/db23-connectors.webp"><img src="photos/diary/db23-connectors.webp" alt="Male and female DB23 connectors in black printed brackets with the separate socket fit gauge on the right" width="1280" height="960" loading="lazy"></a>
  <figcaption>From left to right, the video connector, the external floppy connector and the socket fit gauge. <a href="photos/diary/db23-connectors.webp">View full size</a></figcaption>
</figure>

The two bracket versions differ in how they attach to the motherboard.

| Bracket | Motherboard fixing | Print file |
| --- | --- | --- |
| **02 · Preferred** | M3 screws into brass heat-set inserts | [Brass insert STL](https://github.com/HoodPaul/amiga-db23-alternative/blob/main/print/bracket/02-One-piece-inserts.stl) |
| 01 · Alternative | M3 screws with nuts that slide into the rear slots | [Rear nut STL](https://github.com/HoodPaul/amiga-db23-alternative/blob/main/print/bracket/01-One-piece-rear-nuts.stl) |

I bought the DB23 pair for my [current A4000D](builds/a4000d.md#parts-list) separately from Individual Computers.

## Keyboard cases

**Shared A2000 EATX and A4000D keyboard.** I had the A4000 keyboard case professionally 3D printed in black. A light coat of textured black spray paint gave the surface an even, finely grained finish.

<div class="keyboard-photos">
  <figure class="diary-photo">
    <a href="photos/diary/amiga-keyboard-textured-case.jpg"><img src="photos/diary/amiga-keyboard-textured-case.jpg" alt="Empty black 3D-printed keyboard case with the textured finish visible across the ribbed top panel" width="1800" height="990" loading="lazy"></a>
    <figcaption>The textured black finish on the printed case. <a href="photos/diary/amiga-keyboard-textured-case.jpg">View full size</a></figcaption>
  </figure>
  <figure class="diary-photo">
    <a href="photos/diary/amiga-keyboard-assembled.jpg"><img src="photos/diary/amiga-keyboard-assembled.jpg" alt="Assembled black Amiga keyboard with UK keycaps, separate cursor keys and numeric keypad" width="2000" height="1100" loading="lazy"></a>
    <figcaption>The Mitsumi mechanism fitted with black UK keycaps. <a href="photos/diary/amiga-keyboard-assembled.jpg">View full size</a></figcaption>
  </figure>
</div>

I fitted a [Mitsumi A500/A500+ keyboard](https://www.ebay.co.uk/itm/800075330488) with a green LED and a [ZonKEY 6570 controller](https://www.ebay.co.uk/itm/235736884759). I used the [black UK keycaps](https://www.a1200.net/shop/amiga-keycaps-black/) I bought in February.

To adapt the A500/A500+ mechanism for use as an external keyboard on the A2000, A3000 or A4000, I lifted one leg of a transistor on the keyboard PCB. The cable also needs the correct pinout for the machine. My keyboard and cable work on the [A4000D](builds/a4000d.md#shared-keyboard). I bought a [DIN adaptor](https://www.ebay.co.uk/itm/178306276619) for the [A2000 EATX](builds/a2000-eatx.md#shared-keyboard).

I bought a [3 m PS/2 lead](https://www.aliexpress.com/item/1005005860866697.html) for the shared keyboard. I chose [12 × 4 mm black rubber feet](https://www.ebay.co.uk/itm/394861449648?var=663426583256) for the case and prepared the flexible cable strain relief for printing in TPU.

My [A500](builds/a500.md) has a separate [Mitsumi keyboard](https://www.ebay.co.uk/itm/389581104271) with its own ZonKEY 6570 and the UK keycaps I bought with the black case in April. The [keyboard parts list](parts.md#keyboard-parts) lists both green-LED Mitsumi mechanisms.

[Enclosure design reference](https://www.cgtrader.com/3d-print-models/gadgets/pc-laptop/amiga-4000-keyboard-3d-printed-enclosure) · [Video I followed](https://www.youtube.com/watch?v=57I-TQW23pg)

**Checkmate keyboard.** A separate black Checkmate case, an A500/+ keyboard, black keycaps and a [Keyrah V3 USB keyboard and joystick interface](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Keyrah-V3-USB-Keyboard-Joystick-Interface::1311.html). I set aside a [1 m PS/2 lead](https://www.aliexpress.com/item/1005005860866697.html) for this project. [Checkmate](https://www.checkmate1500plus.com/)

[All printed parts](https://github.com/HoodPaul/amiga-3d-prints) · [Parts and suppliers](parts.md)
