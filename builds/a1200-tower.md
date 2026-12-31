---
---

# Amiga 1200 Tower

I built this Tower around a PAL A1200 Rev 2B motherboard in a black Fractal Design Focus G. The Phase 5 Blizzard 1230-IV runs at 50 MHz. I boot from an external BlueSCSI v2 connected to the Blizzard’s SCSI module. An Elbox Mediator 1200TX+ Black F carries four PCI cards. My [keyboard-style A1200](a1200.md) has a separate build diary.

[SPAG 11 video](#spag-11-video) · [RAM photos](#low-profile-ram) · [AmigaShell results](#amigashell-results) · [SysInfo](#sysinfo-with-the-blizzard) · [WhichAmiga](#whichamiga-with-the-blizzard) · [PCI cards](#mediator-pci-slot-layout) · [Drivers](#mediator-and-network-drivers) · [Radeon screen modes](#radeon-9250-screen-modes) · [Storage](#mounted-drives) · [BlueSCSI speed](#workbench-drive-test) · [Clock check](#clock-check) · [Previous TF1260 configuration and Workbench photo](#previous-tf1260-configuration)

## Parts list

The entries marked **Bought** still need checking against the installed hardware.

| Part | Specification | Status | Source |
| --- | --- | --- | --- |
| Case | 1 × black Fractal Design Focus G mid-tower (FD-CA-FOCUS-BK-W) with a windowed side panel. | In use | [Amazon UK](https://www.amazon.co.uk/dp/B06XQ5JSRR) |
| Case conversion | Satin black stainless steel rear panel and motherboard baseplate for the Fractal Design Focus G. | Fitted | [Rear panel and baseplate](#rear-panel-and-baseplate) |
| USB hub mount | 3D-printed bracket for the sky-blue four-port GL850G hub, fitted below the PSU on arymanx’s rear panel. | Fitted | [STL, 3MF and fitting notes](https://github.com/HoodPaul/amiga-3d-prints/tree/main/a1200-tower-usb-hub-mount) |
| Motherboard | PAL A1200 Rev 2B. The seller reported replacing the capacitors with polymer types, fixing the timing and cleaning the board ultrasonically. | Fitted | [eBay listing](https://www.ebay.co.uk/itm/326934796055) |
| Motherboard insulation | Insulating sheet under the A1200 motherboard. | Fitted | [AmigaKit](https://www.amigakit.com/a1200-motherboard-insulation-layer-p-611.html) |
| PSU | EVGA SuperNOVA 550 GM, 550 W SFX, 80 PLUS Gold. | Fitted | [eBay listing](https://www.ebay.co.uk/itm/267721801056) |
| Power adaptor | Blue ATX/SFX adaptor board with cable loom and power loopback. | Fitted, unused | [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) |
| Fan and floppy power | SimonGk power distribution boards from [arymanx on AmiBay](https://www.amibay.com/members/arymanx.15647/). | Fitted | [Board details](#fan-and-floppy-drive-power) |
| Accelerator | Phase 5 Blizzard 1230-IV with a 50 MHz Motorola MC68030RC50B and a [SCSI module](#blizzard-1230-iv-configuration). | Fitted | [eBay listing](https://www.ebay.co.uk/itm/358687801926) |
| FPU | Motorola MC68882RC50A floating-point unit running at 50 MHz. | Fitted | [Card specifications](https://bigbookofamigahardware.com/bboah/Product.aspx?id=151) |
| Fast RAM | 256 MB from two 128 MB Keystron 72-pin SIMMs rated at 50 ns. [Compare the SIMM heights and see both boards](#low-profile-ram). | Fitted | [Keystron](https://keystron.com/products/128mb-72pin-50ns-low-profile-simm-ram-memory-fit-blizzard-scsi-kit-iv-for-1230-iv-1240-and-1260-accelerators-amiga?variant=32350435835986) |
| Chip RAM | 2 MB. | Fitted | |
| Real-time clocks | The Blizzard has its own clock. The second RTC sits on the A1200 motherboard clockport, to the right of the two Kickstart ROMs. | [Both fitted, timekeeping under investigation](#clock-check) | [Blizzard specifications](https://amiga.resource.cx/exp/blizzard1230mk4) · [iComp installation guide](https://wiki.icomp.de/wiki/RTC_module) |
| Gayle adaptor | Separate Alinea Gayle adaptor. Nothing is connected to it. The [A1200 wedge](a1200.md) uses its own adaptor for reset. | Fitted | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Amiga-1200-Gayle-adapter::1065.html) |
| Expansion | Elbox Mediator 1200TX+ Black F with six PCI slots. [Current PCI card layout](#mediator-pci-slot-layout) | Fitted | [Sordan](https://sordan.ie/product/795/mediator-pci-1200-tx-black-busboard-6x-pci-for-amiga-tower-elbox/) · [TX family](https://www.elbox.com/products/mediator_pci_1200_tx.html) |
| Expansion bracket | PCI/Zorro bracket for the rear panel. | Fitted | [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) |
| PCMCIA adaptor | KA37 right-angle adaptor for the PCMCIA slot. | Fitted | [Sordan](https://sordan.ie/product/535/ka37-angle-90-degree-pcmcia-adapter-amiga-600-1200-tower-system/) |
| Native video | Indivision AGA MK3 scandoubler for the A1200 and A4000T. | Fitted and working | [eBay listing](https://www.ebay.co.uk/itm/277335897275) |
| RTG graphics | [Sapphire Radeon 9250 PCI](#radeon-9250-screen-modes) with 128 MB of video memory and VGA, DVI and S-Video outputs. | Fitted and working | [eBay listing](https://www.ebay.co.uk/itm/257047096112) |
| VGA monitor switch | Ratte Auto Monitor Switch with a PLCC CIA adaptor, a VGA cable and an Indivision MK3 cable for the A1200. | Fitted and working | [highpuff on AmiBay](https://www.amibay.com/threads/ratte-auto-monitor-switches.2443255/) |
| Monitor switch bracket | I mounted the Ratte switch on the rear bracket from a StarTech two-port RS-232 PCI card. | Fitted | [eBay listing](https://www.ebay.co.uk/itm/287175120866) |
| VGA extensions | I use one of the three 30 cm male-to-female extensions as a loop cable for the Ratte switch. | One in use | [Pair](https://www.aliexpress.com/item/1005007931265977.html) · [Single lead](https://www.aliexpress.com/item/1005008250149594.html) |
| Sound | TerraTec Promedia TT801-QD, version 1.0, PCI sound card. | Fitted and working | [eBay listing](https://www.ebay.co.uk/itm/397744312078) |
| Audio loop | 3.5 mm stereo to twin RCA adaptor, option C. | One of two in use | [AliExpress](https://www.aliexpress.com/item/1005006843496413.html) |
| Monitor audio | I use the monitor’s hard-wired 3.5 mm lead if it has one. Otherwise I use a stereo cable with a 3.5 mm plug at each end. | In use |  |
| USB controller | Elbox Spider II USB 2.0 PCI controller on the Mediator. | Fitted and working | [AMIGAstore.eu](https://amigastore.eu/en/418-spiderii-usb-20-hi-speed-card-for-mediator-pci.html) · [Elbox specifications](https://www.elbox.com/products/spider_usb_20_pci.html) |
| USB HID panel extensions | AMST-AFPCB-BK and AMUP-AF-BK USB 2.0 leads for the keyboard and mouse. I bought both types in 10 cm and 20 cm lengths. The fitted lengths and quantities are unconfirmed. | Bought | [AliExpress](https://www.aliexpress.com/item/1005009862187964.html) |
| Gotek USB adaptor | A 15 cm USB 3.0 to USB 2.0 adaptor connects the Gotek to the case’s USB 3.0 header. It has a 20-pin male plug and a 9-pin female socket. | Fitted | [AliExpress](https://www.aliexpress.com/item/1005008038691036.html) |
| Spider II USB lead | USB-A male to 9-pin male lead from the Spider II PCI card to the case USB header. | Fitted | [AliExpress](https://www.aliexpress.com/item/1005007394991982.html) |
| Networking | I use the external BlueSCSI v2 for Wi-Fi. | In use | [BlueSCSI Wi-Fi guide for Amiga](https://bluescsi.com/docs/WiFi-Amiga) |
| Wired Ethernet | Edimax EN-9130TXA 10/100 Mbps PCI Ethernet card, part number 52-0000178-00. | Fitted and working | [Elbox driver guide](https://www.elbox.com/mdg.html) |
| Boot device | External 25-pin (DB25) BlueSCSI v2 on the Blizzard 1230-IV’s SCSI module. | In use | [Amiga68k](https://amiga68k.com/product/bluescsi-v2-external-db25/) |
| SCSI cable | 40 cm Blizzard SCSI Kit cable for the external BlueSCSI v2. | In use | [AmigaKit](https://www.amigakit.com/blizzard-scsi-cable-p-498.html) |
| BlueSCSI media | 128 GB SanDisk microSD card. | In use | Personal stock |
| CompactFlash readers | 2 × StarTech 35BAYCF2IDE single-slot CompactFlash-to-IDE readers for 3½-inch drive bays. | In use | [Amazon UK](https://www.amazon.co.uk/dp/B000T9QQP0) |
| CompactFlash cards | 64 GB SanDisk Extreme PRO CompactFlash (UDMA 7), rated for reads up to 160 MB/s. | Used as needed | [CeX UK](https://uk.webuy.com/product-detail/?id=619659102463) |
| Ultra ATA ribbon cables | Two 45 cm Aquarius 80-conductor IDE cables. One connects to the DVD-RW drive and the other serves both StarTech CompactFlash readers. | Two fitted | [Amazon UK](https://www.amazon.co.uk/dp/B00BJMB35E) · [AliExpress](https://www.aliexpress.com/item/1005006387956996.html) |
| Previous IDE controller | Elbox FastATA 1200 MK-V CF/SATA. I removed it after stability problems in this Tower. The [four 40-pin Kickstart ROM sockets and angled riser](../parts.md#a1200-tower-purchases) I used as spacers are still attached. | Removed and unused | [Sordan](https://sordan.ie/product/793/fastata-elbox-1200-mk-v-cfsata-fast-ide-for-amiga-1200/) |
| IDE controller | Elbox 4xEIDE’99 buffered interface for the DVD-RW drive. | In use | [Elbox 4xEIDE’99](https://shop.elbox.com/index.php?controller=product&id_product=21&rewrite=4xeide-99-interface) |
| Boot settings | Workbench on `DH0:` uses `1230scsi.device`, unit 0, with 310 buffers. | Boot priority still to check | [Workbench drive test](#workbench-drive-test) |
| Optical drive | DVD-RW drive connected to the Elbox 4xEIDE’99. | In use | [Controller details](../projects.md#networking-storage-and-drives) |
| Optical drive audio cable | Internal audio lead from the DVD-RW drive to the TerraTec Promedia TT801-QD sound card. | Fitted | [eBay listing](https://www.ebay.co.uk/itm/226580415428) |
| Floppy emulator | The Gotek is the only floppy device. It has a custom 5¼-inch front panel and a grey LCD1602 display. | Fitted and working | [Panel parts](#gotek-front-panel) |
| Cooling fans | Two case fans and one 40 × 40 × 20 mm Noctua fan over the Blizzard 1230-IV. | Fitted | [Fan power](#fan-and-floppy-drive-power) |
| Mediator heatsinks | Black 10 × 10 × 10 mm aluminium heatsinks with thermal pads on the chips of the Elbox Mediator 1200TX+ Black F. | Fitted | [AliExpress](https://www.aliexpress.com/item/1005004935354385.html) |
| Keyboard | Black Perixx PERIBOARD-106, full-size UK layout with 105 keys and a wired USB-A connection. | In use | [Amazon UK](https://www.amazon.co.uk/dp/B016I5ZGB8) |
| USB input adaptor | SimonGk USB HID adaptor running RISKYKVM for the keyboard and mouse. | Fitted | [Adaptor photo](#keyboard-and-mouse) |
| USB hub | Sky-blue four-port GL850G USB 2.0 hub fitted to the back of the RISKYKVM adaptor for the keyboard and mouse. | In use | [AliExpress](https://www.aliexpress.com/item/1005003614172238.html) |
| Additional USB hubs | One blue GL850G and two GL850G boards with USB sockets. These are separate purchases from the sky-blue hub. | Bought | [Blue hub](https://www.aliexpress.com/item/1005003614172238.html) · [Hubs with sockets](https://www.aliexpress.com/item/1005005391073913.html) |
| Mouse | Paicreate dual-mode wireless mouse with 2.4 GHz USB, Bluetooth 5.1 and a USB-C adaptor. | In use | [Amazon UK](https://www.amazon.co.uk/dp/B0FZJS7T6D) · [USB adaptor](#keyboard-and-mouse) |
| Joystick | Immortal Joystick V2 self-build kit (JL-BK-R-1-1). The stick is on the left and the buttons are on the right. The case is black with translucent red buttons and a matching ball top. | In use | [Joystick details](../parts.md#product-and-fit-references) |
| Kickstart ROMs | Standard AMIGAstore.eu A1200 pair without the TF1230/TF1260 boot modification. The Tower boots with Kickstart 3.2.3 (47.115). | Fitted | [AMIGAstore.eu](https://amigastore.eu/en/857-kickstart-rom-amigaos-323.html) · [AmigaShell results](#amigashell-results) |
| Software | Workbench 3.1 setup with `workbench.library` 47.37 and [Amiga Game Selector](https://www.amigagameselector.co.uk/) (AGS) 3.0 / 3.1 beta, customised for the Elbox Mediator. | In use | [Mediator hardware](../projects.md#processors-and-expansion) |
| RTG software | P96 for the Radeon 9250 on the Elbox Mediator. | In use | [P96 documentation](https://wiki.icomp.de/wiki/P96) · [Software purchases](../parts.md#software) |
| Patches and drivers | SetPatch 43.7, `pci.library` 13.18, `Radeon.card` 2.23, `fm801.audio` 4.16 and `spider.device` 3.22. | Versions checked | [Mediator and network drivers](#mediator-and-network-drivers) |

## Mediator PCI slot layout

With the Blizzard 1230-IV fitted, I use four of the six slots on the Mediator 1200TX+ Black F. The positions below run from the top of the Tower downwards.

| Position | PCI card |
| --- | --- |
| Top | Sapphire Radeon 9250 graphics card (128 MB) |
| Second | Empty |
| Third | Edimax EN-9130TXA 10/100 Mbps PCI Ethernet card |
| Fourth | Elbox Spider II USB 2.0 controller |
| Fifth | Empty |
| Bottom | TerraTec Promedia TT801-QD sound card (version 1.0) |

### PCIInfo with the Blizzard

On **30 December 2026** I ran `PCIInfo` with the Blizzard 1230-IV fitted. It listed **seven functions across four PCI cards**. The Spider II accounts for three entries and the TerraTec accounts for two. I matched the numbered entries on screen to the slots in the table above.

| PCIInfo | Physical slot | Vendor and device ID | Function |
| --- | --- | --- | --- |
| 1 | Top | `1002:5960` | ATI RV280, identified as Radeon 9200 Pro / 9250 |
| 2 | Third | `10EC:8139` | Realtek RTL-8100/8101L/8139 Fast Ethernet on the Edimax |
| 3 and 4 | Fourth | `1033:0035` | Two NEC OHCI USB controllers on the Spider II |
| 5 | Fourth | `1033:00E0` | NEC µPD72010x USB 2.0 controller on the Spider II |
| 6 | Bottom | `1319:0801` | ForteMedia FM801 audio |
| 7 | Bottom | `1319:0802` | ForteMedia FM801 game port |

The [older TF1260 photo](#previous-tf1260-configuration) shows nine functions across five cards. It includes the earlier RTL8029AS Ethernet card and the Bt878 TV tuner. The current setup has the Edimax card and no tuner.

## Rear panel and baseplate

[arymanx](https://www.amibay.com/members/arymanx.15647/) designed and supplied the [Focus G conversion kit](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) for the Amiga 600 and 1200. I painted the 0.8 mm stainless steel rear panel and baseplate satin black for this A1200 Tower.

<figure class="diary-photo">
  <a href="../photos/diary/a1200-tower-rear-panel.jpg"><img src="../photos/diary/a1200-tower-rear-panel.jpg" alt="Satin black rear panel on the open Fractal Design Focus G, with the Corsair SF450 on the left, motherboard port cut-outs along the bottom and the PCI/Zorro bracket on the right" width="2000" height="1500" loading="lazy"></a>
  <figcaption>The satin black rear panel from <a href="https://www.amibay.com/members/arymanx.15647/">arymanx</a> fitted to the Focus G. The Corsair SF450 on the left was in the case when I took this photo. I now use an EVGA SuperNOVA 550 GM. <a href="../photos/diary/a1200-tower-rear-panel.jpg">View full size</a></figcaption>
</figure>

I fitted the PCI/Zorro bracket on the right. The kit also came with a stiffener, a holder for a microSD extension and a printed bracket for an SD-to-IDE or CF-to-IDE adaptor. The blue ATX/SFX adaptor is mounted in the case but I don’t use it.

I fitted a [3D-printed USB hub mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/a1200-tower-usb-hub-mount) below the power supply. It holds the [sky-blue four-port GL850G USB 2.0 hub](https://www.aliexpress.com/item/1005003614172238.html) on the back of the RISKYKVM keyboard and mouse adaptor.

The rear panel already had two holes for a dummy load. The locating peg fits into one to stop the bracket turning, and a single M3 screw and nut secure it through the other. I didn’t need to drill any new holes.

## Fan and floppy drive power

SimonGk, known as [arymanx](https://www.amibay.com/members/arymanx.15647/) on AmiBay, supplied the boards I use to power the Tower’s fans and Gotek. I have two case fans and a 40 × 40 × 20 mm Noctua fan over the Blizzard 1230-IV. We based our [Amiga Power Distribution](https://github.com/HoodPaul/amiga-power-distribution) design on his boards.

I use four-pin female-to-female [Angitu leads](../parts.md#shared-supplies) for floppy drive power distribution. I bought them in 30 cm and 50 cm lengths.

<figure class="diary-photo portrait">
  <a href="../photos/diary/a1200-tower-simongk-power.webp"><img src="../photos/diary/a1200-tower-simongk-power.webp" alt="Three blue and purple power distribution boards, one showing the white connectors and two showing the solder joints" width="360" height="640" loading="lazy"></a>
  <figcaption>The connector side is on the left. Both boards on the right carry the marking “SimonGk 11/2023”. <a href="../photos/diary/a1200-tower-simongk-power.webp">View full size</a></figcaption>
</figure>

## Gotek front panel

I originally mounted the Gotek in the second drive bay using a 5¼-inch to 3½-inch adaptor from an HP desktop. [arymanx](https://www.amibay.com/members/arymanx.15647/) designed the custom 5¼-inch front panel and sent me the 3D print files in a ZIP archive. The printed panel is now fitted and working.

[Jon at JMC Electronics](https://www.jmc-electronics.co.uk/) modified the Gotek to use the case’s existing wiring. The Gotek drives the grey LCD1602 display over I²C.

I connected the Gotek to the case’s USB 3.0 header with a 15 cm adaptor. A separate USB-A to 9-pin lead connects the Spider II to the case USB header.

<figure class="diary-photo portrait">
  <a href="../photos/diary/a1200-tower-gotek.webp"><img src="../photos/diary/a1200-tower-gotek.webp" alt="Green Gotek circuit board with pin headers along the lower edge and a wired buzzer at the top left" width="360" height="640" loading="lazy"></a>
  <figcaption>The header at the bottom left replaces the USB socket. The headers on the right take the leads from the front-panel buttons. <a href="../photos/diary/a1200-tower-gotek.webp">View full size</a></figcaption>
</figure>

| Part | Specification | Status | Source |
| --- | --- | --- | --- |
| Display | Snvi LCD1602, 16 characters × 2 lines, grey, with a PCF8574 I²C interface. | Fitted and working | [AliExpress](https://www.aliexpress.com/item/1005007758009506.html) |
| Rotary encoder | KY-040 module with a knob. | Fitted | [eBay listing](https://www.ebay.co.uk/itm/296204887011) |
| Push-button | Black 8 mm momentary switch, rated at 1 A at 24 V. | Fitted | [eBay listing](https://www.ebay.co.uk/itm/187656455362) |
| Indicator LEDs | 3 mm diffused white indicator LEDs. | Fitted | [eBay listing](https://www.ebay.co.uk/itm/354844415659?var=625586251269) |
| Gotek speaker | Mini plug-in PC speaker. | Fitted | [Mini speaker](https://www.aliexpress.com/item/1005007550841623.html) |

## Keyboard and mouse

I use one of SimonGk’s USB HID adaptors for the Perixx keyboard and Paicreate mouse. It runs [RISKYKVM firmware](https://github.com/arkadiuszmakarenko/RISKYKVM). I fitted a [sky-blue four-port GL850G USB 2.0 hub](https://www.aliexpress.com/item/1005003614172238.html) to the back of the board so I could plug both devices into it.

I bought two types of panel-mount USB extension for this setup. The [parts register](../parts.md#a1200-tower-purchases) lists the quantities I ordered for each length.

<figure class="diary-photo">
  <a href="../photos/diary/a1200-tower-simongk-usb-hid.webp"><img src="../photos/diary/a1200-tower-simongk-usb-hid.webp" alt="Two SimonGk USB HID adaptors with USB sockets on the left, a long blue board above a shorter black board" width="960" loading="lazy"></a>
  <figcaption>The blue board has a right-angle pin header along its lower edge. The same holes on the black board are empty. <a href="../photos/diary/a1200-tower-simongk-usb-hid.webp">View full size</a></figcaption>
</figure>

I originally considered using separate adaptors for the keyboard and mouse. I’ve kept the second board as a spare for possible use in the [A4000D](a4000d.md).

## Build diary

### SPAG 11 video

On **28 November 2026** I took the Tower to the Stamford Peterborough Amiga Group meet. Retro32’s *Merry Chipsmas* tour [shows the Tower at 14:00](https://www.youtube.com/watch?v=Gkw1VWg6-LM&t=840s), then moves across to [my A4000D components](a4000d.md#spag-11-video).

[The conversation starts at 15:47](https://www.youtube.com/watch?v=Gkw1VWg6-LM&t=947s). We talk about the Blizzard 1230-IV and the Mediator. [At 17:21](https://www.youtube.com/watch?v=Gkw1VWg6-LM&t=1041s) we discuss the custom rear panel, power boards and USB keyboard and mouse adaptor. The visit to my table finishes at about 18:00.

### AmigaShell results

On **30 December 2026** I checked the Tower with the **Blizzard 1230-IV** fitted. `ShowConfig` reported a 68030, a 68882 FPU and a 68030 MMU, along with AA PAL Alice and AA Lisa. The expansion IDs were `8512/17`, `2206/60` and `2206/188`.

I fitted two 128 MB SIMMs. The Fast RAM maximum in `Avail` was **255.5 MiB**, 512 KiB below the nominal 256 MiB.

| Memory | Available (bytes) | In use (bytes) | Maximum (bytes) |
| --- | --- | --- | --- |
| Chip | 2,013,384 | 79,672 | 2,093,056 |
| Fast | 257,856,720 | 10,054,448 | 267,911,168 |
| Total | 259,870,104 | 10,134,120 | 270,004,224 |

`Version` reported **Kickstart 47.115 and Workbench 40.42**. The Workbench number matches `version.library`. When I queried `workbench.library` directly, it returned **47.37**.

| Check | Version | Date reported |
| --- | --- | --- |
| `Version workbench.library FULL` | 47.37 | 17 December 2022 |
| `Version version.library FULL` | 40.42 | 18 February 1994 |
| `Version C:SetPatch FILE FULL` | 43.7 | 28 August 1999 |

### SysInfo with the Blizzard

On **30 December 2026** I ran [SysInfo 4.4](https://sysinfo.d0.se/) in PAL High Res at 50 Hz. It reported **51.80 MHz** for the Blizzard’s 50 MHz 68030, detected the 68882 FPU and showed the 68030 MMU **in use**. The instruction and data caches were both on.

| Accelerator | Dhrystones | MIPS | MFLOPS | Chip RAM speed vs A600 |
| --- | --- | --- | --- | --- |
| Blizzard 1230-IV | 8,439 | 8.80 | 1.32 | 3.28× |

The Tower scored just over twice as high as my [PiStorm A1200 wedge](a1200.md#sysinfo-and-whichamiga) in the Chip RAM test. The wedge scored **1.57×** against the same reference A600.

### WhichAmiga with the Blizzard

WhichAmiga 1.3.3 reported **50.0 MHz** for the MC68030, matching the Blizzard’s rated speed. It also detected the MC68882, confirmed the 68030 MMU was running and identified Picasso96 as the graphics system.

| Check | WhichAmiga result |
| --- | --- |
| AGA chipset | PAL Alice 8374 (rev 3–4) and Lisa 4203 (rev 0) |
| Other chips | Paula 8364 (rev 0) and Gayle (rev 13) |
| Chip RAM | 2,048 KiB, compared with 2,044 KiB in `Avail` |
| Fast RAM | 261,632 KiB (255.5 MiB), matching `Avail` |
| System software | ROM 47.115, Workbench 40.42 and SetPatch 43.7 |

WhichAmiga displayed `Kickstart unknown` alongside 47.115. The version number matches [AmigaShell](#amigashell-results) and SysInfo.

WhichAmiga called the graphics card an RV280 Radeon 9200 Pro. [PCIInfo](#pciinfo-with-the-blizzard) listed both the 9200 Pro and the 9250 under the same ID, `1002:5960`. I’ve kept the Sapphire Radeon 9250 in my parts list.

### Mediator and network drivers

On **30 December 2026** I checked the Mediator drivers in AmigaShell. `Version pci.library` returned **13.18**. I used `FILE FULL` to read the dates from the files on disk.

| Component | File | Version | Release date |
| --- | --- | --- | --- |
| Mediator | `LIBS:pci.library` | 13.18 | 25 July 2025 |
| Radeon 9250 | `LIBS:Picasso96/Radeon.card` | 2.23 | 31 December 2014 |
| TerraTec sound | `DEVS:AHI/fm801.audio` | 4.16 | 8 January 2019 |
| Spider II USB | `DEVS:USBHardware/spider.device` | 3.22 | 16 September 2011 |

[Elbox’s download list](https://www.elbox.com/downloads_mediator.html) dates `pci.library` 13.18 to 25 July 2025 and lists `fm801.audio` 4.16 as a test release.

I normally use [BlueSCSI Wi-Fi](https://bluescsi.com/docs/WiFi-Amiga) through DaynaPORT emulation. I also have a wired connection through the Edimax card. I listed `DEVS:Networks` and ran `Version` with `FILE FULL` on those two drivers. This confirms the versions installed on disk. The listing doesn’t show which network connection was active.

| Network driver | Version | File size (bytes) | Intended use |
| --- | --- | --- | --- |
| `scsidayna.device` | 1.5 | 20,232 | BlueSCSI v2 Wi-Fi |
| `FastEthernet.device` | 1.25 | 7,024 | Edimax card (Realtek 8139 family) |
| `MediatorNET.device` | Unchecked | 6,176 | Previous RTL8029AS card |
| `prism2.device` | Unchecked | 42,760 | PCMCIA Wi-Fi |

The [DaynaPORT 1.5 source](https://github.com/RobSmithDev/daynaport-amiga/blob/1.5/version.h) dates the driver to **9 March 2026**. Rob Smith [published the release](https://github.com/RobSmithDev/daynaport-amiga/releases/tag/1.5) on 19 April 2026. [Elbox](https://www.elbox.com/downloads_mediator.html) dates `FastEthernet.device` 1.25 to **21 November 2010**. I used its [driver guide](https://www.elbox.com/mdg.html) to match the two Ethernet drivers to my current and previous cards.

### Radeon 9250 screen modes

On **24 July 2026** I confirmed that **1024 × 768 at 60 Hz** worked over VGA on the Tower. I couldn’t select 65 MHz, so I used **64.69 MHz** with a frame size of **1328 × 812**. I also recorded the 1280 × 1024 settings, but I have no test result for that mode.

For both modes, select the Radeon 9250 in `Prefs/Picasso96Mode` and start with **8 Bit Chunky** (256 colours). Leave **Interlace** and **Double Scan** unticked. Save the mode, then select it in `Prefs/ScreenMode`.

#### 1024 × 768 at 60 Hz

**Pixel clock · 64.69 MHz**

| Setting | Horizontal | Vertical |
| --- | --- | --- |
| Frame size | 1328 | 812 |
| Border size | 0 | 0 |
| Position | 24 | 29 |
| Sync size | 136 | 6 |
| Sync polarity | Negative | Negative |
| Approximate frequency | 48.71 kHz | 60 Hz |

#### 1280 × 1024 at 60 Hz

**Pixel clock · 108.00 MHz**

| Setting | Horizontal | Vertical |
| --- | --- | --- |
| Frame size | 1688 | 1066 |
| Border size | 0 | 0 |
| Position | 48 | 1 |
| Sync size | 112 | 3 |
| Sync polarity | Positive | Positive |
| Approximate frequency | 64 kHz | 60 Hz |

### Mounted drives

All eight mounted devices in `Info` showed read/write access and **zero reported errors**. `CD0:` and `CF0:` were empty. I’ve kept the units and rounding from AmigaShell.

| Device | Size | Used | Free | Full |
| --- | --- | --- | --- | --- |
| `DF0:` | 837K | 0K | 837K | 0% |
| `DH0:` [Workbench](#workbench-drive-test) | 462.3M | 421.3M | 41.0M | 91% |
| `DH1:` | 1.9G | 1.8G | 90.5M | 95% |
| `DH2:` | 10.3G | 9.6G | 736.7M | 93% |
| `DH3:` | 9.4G | 8.2G | 1.1G | 88% |
| `DH4:` | 4.2G | 3.6G | 576.9M | 87% |
| `RAM:` | 248.0M | 211K | 247.8M | 0% |
| `UMSD:` | 57.7G | 169.7M | 57.6G | 0% |

The other mounted volumes were Work, WHDLoad, Media, Games, RAM Disk, blank and 64GBUSB. The photo cuts off the `Type` and `Name` columns, so I’ve left the other device names and volumes separate.

### Workbench drive test

On **30 December 2026** SysInfo 4.4 measured **6,144,000 bytes/s** (6.144 MB/s) on the external BlueSCSI v2 connected to the Blizzard SCSI module. The Workbench volume uses `1230scsi.device`, unit **0**, with **310 buffers**.

| Workbench volume | Total | Used | Free |
| --- | --- | --- | --- |
| 512-byte blocks | 946,776 | 862,734 | 84,042 |
| Capacity | 462.3 MiB | 421.3 MiB | 41.0 MiB |

All three figures match [`DH0:` in AmigaShell](#mounted-drives). SysInfo reported `Disk OK, Read/Write` and **zero disk errors**. Its separate drive type field said `Not a DOS Disk`, so I’ve left the filesystem type unconfirmed.

### Clock check

[SysInfo 4.4](#sysinfo-with-the-blizzard) and [WhichAmiga 1.3.3](#whichamiga-with-the-blizzard) both detected a hardware clock. In AmigaShell, `Date` returned `Friday 10-Feb-78 04:34:11`, which explains why `Info` labelled most volume creation dates as `Future`.

On **30 December 2026** I confirmed that the separate RTC plugs into the **A1200 motherboard clockport**, just to the right of the two standard AMIGAstore.eu Kickstart ROMs. The [Blizzard 1230-IV](https://amiga.resource.cx/exp/blizzard1230mk4) has its own clock. Neither utility identified which clock it detected.

My parts list identifies the separate module as an iComp RTC. [Individual Computers](https://wiki.icomp.de/wiki/RTC_module) advises against using it on the motherboard clockport with an accelerator that has its own clock. The [motherboard clockport and accelerator share the clock select signal](https://www.ianstedman.co.uk/a1200-clockport-information/), so the two clocks could interfere with each other.

With the Blizzard out of the Tower, I measured **2.65 V** across the tabbed coin cell beside the 68030. About three minutes later it read **2.63 V**. A later reading was **2.60 V**, down 50 mV from the first measurement. I’ve left the cell and its charging circuit unchanged since purchase. I haven’t confirmed the cell’s part number.

The [Phase 5 manual, page VIII](https://amiga.resource.cx/manual/Blizzard1230IV.pdf#page=11) describes a rechargeable battery that can fully discharge after six weeks without power. These readings don’t tell me how long the cell can keep the clock running. I still need to check whether the Blizzard keeps time with the Tower unplugged and the separate RTC disconnected.

### Previous TF1260 configuration

Before I fitted the Blizzard 1230-IV, I ran a **TerribleFire TF1260** with a **Revision 6 Motorola MC68060 at 50 MHz**. The Workbench screen below shows the five PCI cards I used with that setup.

<figure class="diary-photo">
  <a href="../photos/diary/a1200-tower-tf1260.webp"><img src="../photos/diary/a1200-tower-tf1260.webp" alt="Workbench on the A1200 Tower with PCIInfo on the left, ShowConfig at the top right and WhichAmiga below it" width="1640" loading="lazy"></a>
  <figcaption>PCIInfo on the left, ShowConfig at the top right and WhichAmiga below it. <a href="../photos/diary/a1200-tower-tf1260.webp">View full size</a></figcaption>
</figure>

WhichAmiga detected the 68060’s FPU, an active MMU, Gayle revision 13 and a hardware clock. I was running **Workbench 3.1 (40.42)** with **Kickstart 3.2.3 (47.115)** and Picasso96. The SetPatch version looks like 43.7 in the photo.

WhichAmiga shows **2 MB of Chip RAM**. The system-wide Fast RAM reading appears to be **226,304 K (221 MiB)**. The [TF1260](https://www.retropassion.co.uk/product/tf1260-amiga-a1200/) carried 128 MB. The [Mediator can share Radeon memory with AmigaOS](https://www.elbox.com/downloads_mediator.html), which could account for the extra 93 MiB. I can’t confirm the setting from the photo.

PCIInfo lists **nine functions across five cards**. The numbers below follow the PCIInfo display. The photo doesn’t show which slots the cards occupied at the time.

- **1** · ATI Radeon RV280, identified as a Radeon 9200 Pro / 9250, with 128 MB of video memory.
- **2 to 4** · NEC USB 2.0 controller, consistent with my Spider II.
- **5** · Realtek RTL8029AS 10 Mbps Ethernet card.
- **6 and 7** · Brooktree Bt878 video and audio capture, consistent with the TerraTec TerraTValue tuner I now keep as a [spare](../parts.md#spares-and-backups).
- **8 and 9** · ForteMedia FM801 sound card and game port.

### Blizzard 1230-IV configuration

On **30 December 2026** I took the Blizzard and its SCSI module out of the Tower to [check the clock battery](#clock-check). With both boards out, I could read the chip markings and the labels on the two Keystron SIMMs. Each SIMM has 72 pins, holds 128 MB and is rated at 50 ns.

| Board | Chips and clock speed | Keystron SIMM |
| --- | --- | --- |
| Blizzard 1230-IV | Motorola MC68030RC50B and MC68882RC50A, both 50 MHz | `MK16DS3232LPA-50` labelled for an angled socket |
| Blizzard SCSI module | Symbios Logic 53CF94-2 controller and a 40.000 MHz oscillator | `MK16DS3232LP-50` labelled 32 × 32, non-parity |

#### Low-profile RAM

I laid the two 128 MB SIMMs side by side to show the difference in height. Both are rated at 50 ns. The extra **A** in `LPA-50` identifies the one I use on the Blizzard.

<figure class="diary-photo">
  <a href="../photos/diary/a1200-tower-keystron-simms.jpg"><img src="../photos/diary/a1200-tower-keystron-simms.jpg" alt="Low-angle view of the two Keystron SIMMs showing their different heights, with the labelled Blizzard SIMM above the SCSI SIMM" width="1440" height="1080" loading="lazy"></a>
  <figcaption>The Blizzard SIMM is at the top, marked “for Angled socket”. The SCSI SIMM is below it. Compare how far the black chips stand above the green boards along the top edge of each SIMM. <a href="../photos/diary/a1200-tower-keystron-simms.jpg">View full size</a></figcaption>
</figure>

<div class="photo-pair">
<figure class="diary-photo">
  <a href="../photos/diary/a1200-tower-blizzard-simm.jpg"><img src="../photos/diary/a1200-tower-blizzard-simm.jpg" alt="Blizzard 1230-IV with the Keystron 128 MB SIMM to the right of the 68030 and the tabbed clock battery" width="1080" height="1440" loading="lazy"></a>
  <figcaption><strong>Blizzard 1230-IV.</strong> I fitted the <code>MK16DS3232LPA-50</code> alongside the 68030 and the clock battery. <a href="../photos/diary/a1200-tower-blizzard-simm.jpg">View full size</a></figcaption>
</figure>
<figure class="diary-photo">
  <a href="../photos/diary/a1200-tower-scsi-simm.jpg"><img src="../photos/diary/a1200-tower-scsi-simm.jpg" alt="Blizzard SCSI module with a Keystron 128 MB SIMM on the right and the Symbios Logic controller at the top left" width="1080" height="1440" loading="lazy"></a>
  <figcaption><strong>Blizzard SCSI module.</strong> The <code>MK16DS3232LP-50</code> adds the second 128 MB, bringing the Tower to 256 MB of Fast RAM. <a href="../photos/diary/a1200-tower-scsi-simm.jpg">View full size</a></figcaption>
</figure>
</div>

#### Tower configuration

- **29 December 2026** · The Tower has a PAL A1200 Rev 2B motherboard. I bought the Blizzard 1230-IV with its SCSI module and a SIMM labelled **64 MB**.
  - I fitted the EVGA SuperNOVA 550 GM after the [rear panel photo](#rear-panel-and-baseplate) was taken.
  - The 68030 and 68882 FPU both run at 50 MHz.
  - I upgraded the Fast RAM from 64 MB to 256 MB with two 128 MB SIMMs from Keystron. The Tower also has 2 MB of Chip RAM.
  - I use the Indivision AGA MK3 for native Amiga video and the Radeon 9250 for RTG graphics.
  - I fitted the Ratte Auto Monitor Switch for VGA in the Tower. It came in the [same kit as the wedge’s HDMI switch](a1200.md#build-diary). Both switches are working.
  - The TerraTec Promedia TT801-QD (version 1.0) and Elbox Spider II USB 2.0 are both working. I bought the Spider II from AMIGAstore.eu.
  - The third PCI slot holds an Edimax EN-9130TXA (52-0000178-00). My original notes describe the chipset as a Realtek 8139D. Wired Ethernet works, although I usually connect over Wi-Fi through the BlueSCSI v2.
  - I painted arymanx’s rear panel and baseplate satin black and fitted them with the PCI/Zorro bracket. The blue ATX/SFX adaptor is fitted but unused.
  - Jon converted the Gotek connections to pin headers. I fitted a mini speaker and connected the drive to the case’s USB 3.0 header. The custom front panel works with the case wiring and one of the two grey LCD1602 displays I bought.
  - I use the Perixx keyboard and Paicreate mouse through the sky-blue GL850G hub on arymanx’s RISKYKVM board. My Immortal Joystick V2 has the stick on the left and translucent red buttons on the right.
  - I now keep the [PCMCIA Wi-Fi card](../parts.md#spares-and-backups) as a spare.
  - The two StarTech 35BAYCF2IDE readers share one 45 cm Aquarius ribbon cable. The DVD-RW drive has its own 45 cm cable. I think I damaged and discarded the [other three Ultra ATA cables](../parts.md#a1200-tower-purchases) while trying to get the FastATA working.
  - I boot from the external BlueSCSI v2 using a 128 GB SanDisk microSD card I already had. I use CompactFlash as needed.
  - I run Kickstart 3.2.3 (47.115) and Workbench 3.1 with [Amiga Game Selector](https://www.amigagameselector.co.uk/) 3.0 / 3.1 beta. I adapted this setup for my [A4000D](a4000d.md), which also uses a Mediator.
  - The [32 GB CompactFlash card](../parts.md#spares-and-backups) is a spare.
  - I gave Jon the [AmigaKit buffered 4xIDE interface and FastIDE adaptor](../parts.md#previous-purchases-and-fallback-parts).
  - I mounted the Ratte switch on the StarTech serial card’s rear bracket and used one 30 cm VGA extension as a loop cable.
  - I use P96 for the Radeon 9250.
  - I fitted an Alinea Gayle adaptor and left it unconnected. The Tower also has a [separate clockport RTC](#clock-check).
  - I fitted the six-slot Mediator and the KA37 right-angle PCMCIA adaptor. I used 10 × 10 × 10 mm aluminium heatsinks with thermal pads on the Mediator chips.
  - I replaced the FastATA MK-V with an Elbox 4xEIDE’99 after stability problems. The 4xEIDE’99 runs the DVD-RW drive. I connected the drive’s audio output to the TerraTec sound card with a separate internal lead.
  - The [AmiKey1200](../parts.md#spares-and-backups) is a spare. I use the RISKYKVM board for the keyboard and mouse.
  - I use the 40 cm Blizzard SCSI Kit cable for the external BlueSCSI v2. I also fitted the A1200 motherboard insulation in the Tower.

[Shared projects](../projects.md) · [Parts and suppliers](../parts.md#a1200-tower-purchases)
