---
---

# Parts and suppliers

Building a board? Use the [UK bills of materials](https://hoodpaul.github.io/amiga-builds/boms.html) for quantities per PCB, fitting notes and downloadable supplier lists. This page records purchases, including spares.

On the website you can filter by machine, component, supplier, stock code or marketplace item number. I’ve kept original purchase links, even where a listing has ended. The [reference links](#product-and-fit-references) identify products and designs without confirming the supplier.

I’ve combined repeat purchases of the same part for each project. For example, I bought five heatsinks for the A4000D and fitted one to the 68060. The build pages show what’s installed.

[A4000D](#a4000d-purchases) · [A2000 EATX](#a2000-eatx-purchases) · [A500 and A600](#a500-and-a600-purchases) · [A1200](#a1200-purchases) · [A1200 Tower](#a1200-tower-purchases) · [Emulated Amiga](#emulated-amiga) · [Project components](#project-components) · [Board parts](#board-parts) · [Shared supplies](#shared-supplies) · [Workshop](#workshop) · [Software](#software) · [Donor and test RAM](#donor-and-test-memory) · [Keyboard parts](#keyboard-parts) · [Spares](#spares-and-backups) · [Previous purchases and fallback parts](#previous-purchases-and-fallback-parts)

<a id="bought-or-supplied"></a>

## A4000D purchases

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| RetroZen case kit | [A4000D](builds/a4000d.md) | I bought the black replica desktop case, front bezel and [Chieftec SFX-250VS 250 W power supply](builds/a4000d.md#power-supply) together. The 500 W marking is on the case. | [eBay UK listing](https://www.ebay.co.uk/itm/406695485994) · [RetroZen FP818B](https://retrozen.pl/en_US/p/REPLICA-AMIGA-4000D-CASE/1035) |
| Rear I/O sticker | [A4000D](builds/a4000d.md#rear-io-sticker-and-audio-labels) | Listed separately at £12. I confirmed that the sticker fits the RetroZen case. The audio channel labels still need checking. | [Ordyne on AmiBay](https://www.amibay.com/threads/amiga-a4000-reproduction-case.2445280/) |
| Amiga 4000 Replica Project Board Rev 2B | [A4000D](builds/a4000d.md) | I bought two boards from AMIGAstore.eu and used one in my A4000D. | [AMIGAstore.eu](https://amigastore.eu/en/903-amiga-4000-replica-proyect-board-rev-2b.html) |
| Acill A4000 Rev B motherboard | Jon’s A4000 | JLCPCB made this board for Jon from the updated Acill Rev B Gerbers. | [JLCPCB](https://jlcpcb.com/) · [Acill project](https://github.com/Acill/A4000RevB) · [Updated Gerbers](https://github.com/Acill/A4000RevB/tree/master/Gerbers-JLCPCB) |
| A4000 chipset | [A4000D](builds/a4000d.md) and Jon’s A4000 | Two sets of nine chips (Amiga-a4000chipset). We fitted one complete set in each machine. Analogic listed Alice as used and working and the other eight chips as new. | [Analogic](https://www.analogic.co.uk/analogic-new-amiga-a4000-chipset-please-read-description-17228.html) · [Part numbers and quantities](builds/a4000d.md#a4000-chipset) |
| DB23 male connector | [A4000D](builds/a4000d.md) | One 23-pin male connector from Individual Computers. | [iComp male drawing](https://wiki.icomp.de/wiki/DB23_connector#DB23-male_connector) |
| DB23 female connector | [A4000D](builds/a4000d.md) | One 23-pin female connector from Individual Computers. | [iComp female drawing](https://wiki.icomp.de/wiki/DB23_connector#DB23-female_connector) |
| RP5C01 real-time clocks | [A4000D](builds/a4000d.md) | 4 × DIP-18 clock chips from two packs. | [AliExpress](https://www.aliexpress.com/item/1005007608073865.html) |
| ADV7120KP30 video DACs | [A4000D](builds/a4000d.md) | 5 × digital-to-analogue converters. | [AliExpress](https://www.aliexpress.com/item/1005008420243531.html) |
| 28.37516 MHz oscillators | [A4000D](builds/a4000d.md) | 4 × DIP-14 active oscillators from two packs. | [AliExpress](https://www.aliexpress.com/item/1005006334111876.html) |
| BFG9060 accelerator PCB | [A4000D](builds/a4000d.md) | PCBWay made the bare board. The assembled accelerator has 128 MB of Fast RAM. | [PCBWay](https://www.pcbway.com/) · [BFG9060 design](https://gitlab.com/MHeinrichs/a4000-tk) |
| Motorola MC68060RC50 | [A4000D](builds/a4000d.md) | Revision 6 CPU for the BFG9060, mask 71E41J, rated at 50 MHz. | [Amiga68k](https://amiga68k.com/product/mc68060rc50-cpu-revision-6-mask-71e41j/) |
| 68060 processor sockets | [A4000D](builds/a4000d.md) | 2 × open-centre PGA-206 sockets bought for the BFG9060 accelerator project. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-replacement-parts/Socket-for-68060-processor-PGA-206::1460.html) |
| 68060 heatsink | [A4000D](builds/a4000d.md) | 5 × black aluminium heatsinks, 50 × 50 × 15 mm. I fitted one to the 68060 with a separate fan on my [printed bracket](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a4000-cpu-fan-bracket). | [AliExpress](https://www.aliexpress.com/item/1005009131954149.html) |
| BFG9060 fan | [A4000D](builds/a4000d.md#cooling) | 1 × Noctua NF-A6x15 FLX, 60 × 60 × 15 mm, 12 V, 3-pin. Powered by the distribution board’s fan header. | [Amazon UK](https://www.amazon.co.uk/dp/B0DJMHV4RP) · [Noctua](https://www.noctua.at/en/products/nf-a6x15-flx/specifications) |
| Front case fans | [A4000D](builds/a4000d.md#cooling) | 2 × Noctua NF-A4x10 5V, 40 × 40 × 10 mm each, 5 V, 3-pin. Both share the [5 V floppy drive power lead](builds/a4000d.md#cooling). | [Amazon UK](https://www.amazon.co.uk/dp/B00NEMGCIA) · [Noctua](https://www.noctua.at/en/products/nf-a4x10-5v/specifications) |
| Emerson PrPMC8005E-1259 | [A4000D](builds/a4000d.md) | 450 MHz MPC7410 PowerPC G4 module with 128 MB of RAM for our [Amiga PPC Carrier](https://github.com/HoodPaul/amiga-ppc-carrier). Rev 1.0 is under active development. | [eBay listing](https://www.ebay.co.uk/itm/184255849620) |
| Mediator PCI 4000Di 3V MK-IV Black | [A4000D](builds/a4000d.md) | I bought the kit directly from Elbox. The [two boards](builds/a4000d.md#elbox-mediator) are the 4000Di 3V busboard (Rev 2.3) and the MK-IV Core Logic card (Rev 3.2). | [Elbox store](https://shop.elbox.com/index.php?controller=product&id_product=9&rewrite=mediator-pci-4000di-3v-mk-iv) |
| Elbox eFlash 4000 2 MB | [A4000D](builds/a4000d.md) | Bought from AMIGAstore.eu with the software download option. | [AMIGAstore.eu](https://amigastore.eu/953-eflash-4000-2mb.html) |
| Indivision AGA MK3 | [A4000D](builds/a4000d.md) | I bought the A4000D/CD32 version directly from Individual Computers. It is fitted and working. | [iComp store](https://shop.icomp.de/en/shop/product/Flickerfixer_Scandoubler.html?flifi_type=A4000D%2FCD32) |
| Ratte Auto Monitor Switch | [A4000D](builds/a4000d.md) | Bought from highpuff on AmiBay. | [Seller’s listing](https://www.amibay.com/threads/ratte-auto-monitor-switches.2443255/) |
| VGA extension cables | [A4000D](builds/a4000d.md) | 2 × 50 cm, male to female. | [AliExpress](https://www.aliexpress.com/item/1005007931265977.html) |
| Sapphire Radeon 9250 PCI | [A4000D](builds/a4000d.md) | Bought the 128 MB card on eBay for the Mediator. | [eBay listing](https://www.ebay.co.uk/itm/188912040996) |
| TerraTec SoundSystem 512i Digital | [A4000D](builds/a4000d.md) | Bought on eBay. The seller’s photo shows the board marking `TT801-QD Vers. 1.0`. | [eBay listing](https://www.ebay.co.uk/itm/376752905839) · [Model reference](https://www.dosdays.co.uk/topics/Manufacturers/terratec/512i_digital.php) |
| AMST-AF-BK USB extensions | [A4000D](builds/a4000d.md) | 3 × 30 cm USB 2.0 panel-mount leads for the rear USB-A socket. | [AliExpress](https://www.aliexpress.com/item/1005009862187964.html) · [Mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/single-usb-mount) |
| Edimax EN-9130TXA | [A4000D](builds/a4000d.md) | Stand-in 10/100 Mbps PCI Ethernet card. | [eBay listing](https://www.ebay.co.uk/itm/264292733411) |
| A4092 Rev C | [A4000D](builds/a4000d.md) | All components purchased for the SCSI-2 controller. | [A4092 project](https://github.com/A4091/A4092) |
| BlueSCSI v2 | [A4000D](builds/a4000d.md) | Bought the internal 50-pin version with Wi-Fi from Amiga68k. | [Amiga68k](https://amiga68k.com/product/bluescsi-v2/) · [Printed bracket](https://github.com/HoodPaul/amiga-3d-prints/tree/main/bluescsi-a4000-tray) |
| SCSI ribbon cables | [A4000D](builds/a4000d.md) | 2 × 50 cm, 50-pin (2 × 25) IDC leads for the BlueSCSI. The 30 cm pair is in [spares](#spares-and-backups). | [AliExpress](https://www.aliexpress.com/item/1005006442097525.html) |
| SD35VC0 SD-to-IDE adaptor | [A4000D](builds/a4000d.md) | One 3½-inch, 40-pin adaptor fitted in my printed rear expansion bay bracket. I swap between SD and CompactFlash manually. | [AliExpress](https://www.aliexpress.com/item/1005012270492071.html) · [Bracket](https://github.com/HoodPaul/amiga-3d-prints/tree/main/sd35vc0-expansion-bay-bracket) |
| CompactFlash-to-IDE adaptors | [A4000D](builds/a4000d.md) | 2 × double-sided 3½-inch adaptors with 40-pin female IDE connectors. I use one with a 64 GB SanDisk Extreme PRO card. | [AliExpress](https://www.aliexpress.com/item/1005004672188280.html) |
| Pioneer DVR-112D BK | [A4000D](builds/a4000d.md) | Black ATAPI DVD writer connected to the IDE port on the Zorro LAN IDE CP. | [eBay listing](https://www.ebay.co.uk/itm/358402770731) |
| Optical drive audio cable | [A4000D](builds/a4000d.md) | Ordered one 47 cm CD-ROM audio lead with four drive screws on 29 December 2026 for the Pioneer DVR-112D BK DVD writer. | [eBay item 226580415428](https://www.ebay.co.uk/itm/226580415428) · [tau_cety](https://www.ebay.co.uk/usr/tau_cety) |
| Dual floppy ribbon cable | [A4000D](builds/a4000d.md) | 60 cm AmigaKit CABFDD260 dual-drive data cable. I bought this one on eBay. | [eBay listing](https://www.ebay.co.uk/itm/167023018821) |
| TEAC FD-235HF | [A4000D](builds/a4000d.md) | Black 3½-inch floppy drive fitted in preparation for the HDDLW modification. The adaptor awaits assembly. | [eBay listing](https://www.ebay.co.uk/itm/227565170610) |
| Gotek FlashFloppy PLUS | [A4000D](builds/a4000d.md) | Black floppy emulator with an OLED display, rotary control and AT32F435 microcontroller. Fitted and working alongside the TEAC FD-235HF. | [eBay listing](https://www.ebay.co.uk/itm/126371834387) |
| TEAC FD-235HG | [A4000D](builds/a4000d.md) | Earlier floppy drive, since replaced by the FD-235HF. | [eBay listing](https://www.ebay.co.uk/itm/318519649765) |
| DriveRDY | [A4000D](builds/a4000d.md) | Temporary floppy drive adaptor. | [eBay listing](https://www.ebay.co.uk/itm/394844527396) |
| USB keyboard adaptor | [A4000D](builds/a4000d.md) | Bought for the A4000D. The listing describes it as a CD32 USB keyboard adaptor. I use the [shared Mitsumi keyboard](builds/a4000d.md#shared-keyboard). | [eBay listing](https://www.ebay.co.uk/itm/116717056092) |
| A4000 mouse mat | [A4000D](builds/a4000d.md) | I keep the Amiga 4000 mouse mat with the A4000D kit. | [AmigaKit MSEMATA4K](https://www.amigakit.com/a4000-mouse-p-379.html) |

## A2000 EATX purchases

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Fractal Design Focus G | [A2000 EATX](builds/a2000-eatx.md) | Black mid-tower case, FD-CA-FOCUS-BK-W. I removed the original drive cage to fit the EATX build. | [Amazon UK](https://www.amazon.co.uk/dp/B06XQ5JSRR) · [Fractal Design](https://www.fractal-design.com/products/cases/focus/focus-g/black/) |
| Stainless steel I/O backplates | [A2000 EATX](builds/a2000-eatx.md#build-diary) | Two plates for the standard ATX rear I/O opening. I confirmed receipt on 23 November 2026. I fitted one in the Focus G and the connector cut-outs line up. | [Ordyne on AmiBay](https://www.amibay.com/threads/a2000-eatx-io-back-plates-metal.2462107/) |
| RTC62423A real-time clocks | [A2000 EATX](builds/a2000-eatx.md) | 10 × SOP-24 clock chips. | [AliExpress](https://www.aliexpress.com/item/1005010646086840.html) |
| 15-pin VGA sockets | [A2000 EATX](builds/a2000-eatx.md) | 10 packs of 5 right-angle female sockets, 50 in total. | [AliExpress](https://www.aliexpress.com/item/1005005950949521.html) |
| Corsair SF450 | [A2000 EATX](builds/a2000-eatx.md) | 450 W SFX power supply, 80 PLUS Gold. | [eBay listing](https://www.ebay.co.uk/itm/267565148163) |
| Peripheral power cable | [A2000 EATX](builds/a2000-eatx.md) | Four-pin lead listed for the Corsair CX750M. I confirmed that this lead is compatible with my SF450. | [eBay listing](https://www.ebay.co.uk/itm/177307759076) |
| ATX power extension | [A2000 EATX](builds/a2000-eatx.md) | One 50 cm extension, 24-pin to 20+4-pin. | [AliExpress](https://www.aliexpress.com/item/1005012037866509.html) |
| Indivision ECS V4 | [A2000 EATX](builds/a2000-eatx.md) | Individual Computers shipped the OCS/ECS version for my A2000 EATX. I’ll use it in place of the standard Denise. | [iComp listing](https://shop.icomp.de/en/shop/product/Flickerfixer_Scandoubler.html?flifi_type=OCS_ECS) · [Model reference](https://wiki.icomp.de/wiki/Indivision_ECS_V4) |
| RGB2HDMI DX | [A2000 EATX](builds/a2000-eatx.md) | Fallback for the optional Rev 8 RGBtoHDMI board. | [eBay listing](https://www.ebay.co.uk/itm/167413312630) |
| Agnus 8375 | [A2000 EATX](builds/a2000-eatx.md) | Ordered for the 2 MB Chip RAM build. | [eBay listing](https://www.ebay.co.uk/itm/800944263761) |
| GBAPII++ | [A2000 EATX](builds/a2000-eatx.md) | Cirrus Logic CL-GD5434 card with a black PCB, ENIG finish and mounting bracket. Bought on AmiBay. Original sale link still to add. | [Design reference](https://gitlab.com/MHeinrichs/A500-GraKa) |
| Stereo audio adaptor | [A2000 EATX](builds/a2000-eatx.md) | One 3.5 mm to twin RCA adaptor, option C. | [AliExpress](https://www.aliexpress.com/item/1005006843496413.html) |
| Individual Computers Buddha | [A2000 EATX](builds/a2000-eatx.md) | My first choice for the A2000 EATX Zorro IDE controller. | [eBay listing](https://www.ebay.co.uk/itm/920070933371) |
| RIPPLE IDE | [A2000 EATX](builds/a2000-eatx.md) | Ordered from RetroZen as an alternative to the Buddha. | [RetroZen board](https://retrozen.pl/en_US/p/RIPPLE-IDE-GOLD-CONTROLLER/678) |
| Chenyang CY-SA-101 | [A2000 EATX](builds/a2000-eatx.md) | Bidirectional IDE (PATA) to SATA converter for the slimline CD/DVD drive. | [Amazon UK](https://www.amazon.co.uk/dp/B07MC2TMR4) |
| Slimline SATA lead | [A2000 EATX](builds/a2000-eatx.md) | One 50 cm lead with a 13-pin (7+6) connector, SATA data and Molex power for the optical drive. Ordered. | [AliExpress](https://www.aliexpress.com/item/1005006577742973.html) |
| Dual floppy ribbon cable | [A2000 EATX](builds/a2000-eatx.md) | 60 cm AmigaKit CABFDD260 dual-drive data cable for the Samsung floppy drive and Gotek. | [AmigaKit CABFDD260](https://www.amigakit.com/a2000-a4000-dual-floppy-drive-cable-60cm-length-p-647.html) |
| PS/2 keyboard adaptor | [A2000 EATX](builds/a2000-eatx.md) | Listed for the Amiga 1500. I expect to use the shared A4000D keyboard and DIN adaptor instead. | [eBay listing](https://www.ebay.co.uk/itm/146384808545) |

## A500 and A600 purchases

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Bouncing Ball case badge | [A600](builds/a600.md) · [A1200 wedge](builds/a1200.md) | I fitted matching colour badges to the A600 and A1200 wedge. | [eBay listing](https://www.ebay.co.uk/itm/386320274653) |
| Black A500 case | [A500](builds/a500.md) | Replacement case fitted to my A500. | [A1200.NET](https://www.a1200.net/shop/new-amiga-500-cases/) |
| A500 accessories kit | [A500](builds/a500.md) | Fitted to the black case. The kit includes HDMI, USB, Ethernet and microSD extensions. | [A1200.NET](https://www.a1200.net/shop/amiga-500-accessories-kit/) |
| Black UK keycaps | [A500](builds/a500.md) | I fitted the April set to the A500’s Mitsumi keyboard. | [A1200.NET](https://www.a1200.net/shop/amiga-keycaps-black/) |
| A500 insulation | [A500](builds/a500.md) | I bought a set for the A500/A500+. The sheets I fitted are the originals supplied by Jon. | [AMIGAstore.eu](https://amigastore.eu/en/684-insulation-layers-for-amiga.html) |
| A500 dust cover | [A500](builds/a500.md) | Paired with the matching A500 mouse mat. | [AmigaKit KEYCVRAM5](https://www.amigakit.com/a500-dust-cover-amiga-plus-p-939.html) |
| A500 mouse mat | [A500](builds/a500.md) | A500 logo mouse mat to go with the dust cover. | [AmigaKit MSEMATA50](https://www.amigakit.com/a500-logo-branded-mouse-p-728.html) |
| CA-PSUs | [A500](builds/a500.md) · [A600](builds/a600.md) | Both machines use an Individual Computers CA-PSU. The A1200 wedge uses a third unit from eBay. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/CA-PSU-for-Amiga-500-600-1200::1355.html) |
| ACE2b | [A500](builds/a500.md) | Provides all 2 MB of Chip RAM in the A500. | [iComp](https://shop.icomp.de/index.php/en/shop/product/ace2.html) · [Fitting notes](builds/a500.md#ace2b-fit-at-the-fat-agnus-socket) |
| A512 | [A500](builds/a500.md) | Fitted in the trapdoor as the carrier for the iComp real-time clock module. The ACE2b supplies the 2 MB of Chip RAM. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Ram-storage-media/A512-KB-memory-expansion-for-A500::816.html) |
| PiStorm | [A500](builds/a500.md) | I fitted the accelerator and the A500/A500+ relocator. The original kit listing included a printed guide, a Pi 3 Model A+ and a 64 GB SD card with AmigaOS 3.2.3, applications and games. | [AMIGAstore.eu](https://amigastore.eu/853-pistorm.html) |
| Raspberry Pi | [A500](builds/a500.md) | Raspberry Pi 3 Model A+ with 512 MB of onboard RAM for the PiStorm. Its [HDMI lead runs to a 3D-printed rear bracket](builds/a500.md#revision-6a-hardware-check). | [thepihut.com](https://thepihut.com/products/raspberry-pi-3-model-a-plus) |
| PiStorm microSD card | [A500](builds/a500.md) | I boot Amiga Game Selector 3.1 from a 64 GB microSD card. | Personal stock |
| RGB2HDMI Amiga 500 Angled | [A500](builds/a500.md) | I donated the kit to Jon. It came with a Pi Zero W, a configured SD card and a Mini HDMI to HDMI cable. | [AMIGAstore.eu](https://amigastore.eu/963-rgb2hdmi-amiga-500-angled.html) |
| Enhanced Denise | [A500](builds/a500.md) | Commodore 8373R4PD ECS video chip on the Revision 6A board, with [two 20 × 20 × 20 mm heatsinks](builds/a500.md#revision-6a-hardware-check) fitted. | [eBay listing](https://www.ebay.co.uk/itm/800031992987) |
| Chinon FB-354 | [A500](builds/a500.md#revision-6a-hardware-check) | Original internal floppy drive supplied by Jon. The JMC refurbishment label is dated 12 October 2025. | [JMC Electronics](https://www.jmc-electronics.co.uk/) |
| Large external Gotek | [A500](builds/a500.md#large-external-gotek) | Black FlashFloppy PLUS with OLED display and rotary control. It works with the Sordan cable. I bought the internal A4000D Gotek from the same listing. | [eBay listing](https://www.ebay.co.uk/itm/126371834387) |
| External Gotek interface cables | [A500](builds/a500.md) · [A600](builds/a600.md) · [A1200 wedge](builds/a1200.md) | Each external Gotek has its own Sordan cable. The small drive moves between the A600 and A1200 wedge. | [Sordan](https://sordan.ie/product/622/interface-cable-adapter---gotek-external-fdd-amiga-500-600-1200/) |
| Kickstart 3.2.3 ROMs | [A500](builds/a500.md) · [A600](builds/a600.md) | I fitted standard 3.2.3 ROMs without the TF boot modification. The A500 reported 47.115. The A600’s chip is labelled 3.2.3, but the [A600 booted with 40.68](builds/a600.md#kickstart-and-clock). Emu68 is set to load `KICK.ROM` from its SD card. | [AMIGAstore.eu](https://amigastore.eu/en/857-kickstart-rom-amigaos-323.html) |
| Replacement case (A600CASE) | [A600](builds/a600.md) | I ordered the reconditioned case on 3 June 2026 and fitted it to [my A600](builds/a600.md#finished-case-and-rear-ports) after AMI64 resprayed it black. | [AMI64](https://www.ami64.com/product-page/amiga-600-replacement-case-any-colour?variantId=00000000-0000-0001-0005-8d8daefdf790) |
| Black UK keycaps | [A600](builds/a600.md) | A1200.NET keycaps fitted to the A600 Mitsumi keyboard. | [A1200.NET](https://www.a1200.net/shop/amiga-keycaps-black/) |
| Lower case and trapdoor | [A600](builds/a600.md) | I fitted the shielding from this donor case. | [eBay listing](https://www.ebay.co.uk/itm/236893897206) |
| A600 dust cover | [A600](builds/a600.md) | Received and paired with the matching mouse mat. | [AmigaKit KEYCVRAM6](https://www.amigakit.com/a600-dust-cover-amiga-p-692.html) |
| A600 mouse mat | [A600](builds/a600.md) | A600 logo mouse mat to go with the dust cover. | [AmigaKit MSEMATA60](https://www.amigakit.com/a600-logo-branded-mouse-p-727.html) |
| PiStorm 600 | [A600](builds/a600.md) | PiStorm 600 accelerator with a downloadable guide. I use it for booting and Wi-Fi. | [AMIGAstore.eu](https://amigastore.eu/951-pistorm-600.html) |
| Raspberry Pi and microSD card | [A600](builds/a600.md) | Raspberry Pi 3 Model A+ with 512 MB of onboard RAM. I boot the PiStorm 600 from a 64 GB SanDisk Ultra microSD card. | Personal stock |
| A604n | [A600](builds/a600.md) | Fitted in the A600 trapdoor. It adds 1 MB of Chip RAM and carries the RTC module. | [iComp](https://shop.icomp.de/index.php/en/shop/product/a604n.html) |
| FrameThrower 600 | [A600](builds/a600.md) | The Retro Ready FT600 passes native Amiga video through to HDMI on my PiStorm 600. | [eBay listing](https://www.ebay.co.uk/itm/168308383569) |
| Mitsumi keyboard | [A600](builds/a600.md) | My Mitsumi A600 keyboard works with the black UK keycaps. | [eBay listing](https://www.ebay.co.uk/itm/800323963653) |
| A600 LED board | [A600](builds/a600.md#rev-2d-hardware-check) | I fitted Sordan’s replacement board with three LEDs and a power cable connector. | [Sordan #610](https://sordan.ie/product/588/amiga-600-3x-led-replacement-with-power-cable-connector/) |
| Keyboard membrane | [A600](builds/a600.md) | I bought a rigid replacement for the green Mitsumi type. The keyboard works without it. | [eBay listing](https://www.ebay.co.uk/itm/298384558174) |

<a id="a1200-parts-to-match"></a>

## A1200 purchases

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Amiga 1200 | [A1200](builds/a1200.md) | The original wedge has a Rev 1B motherboard with a fixed joystick port. | [eBay listing](https://www.ebay.co.uk/itm/168035607359) |
| A1200 case and UK keycaps | [A1200](builds/a1200.md) | Black replacement case with matching UK keycaps. The Accuratus label underneath reads `AMIGA1200-BLACK`. | [eBay listing](https://www.ebay.co.uk/itm/277578486288) |
| A1200 mouse mat | [A1200 wedge](builds/a1200.md) | I keep the Amiga 1200 logo mouse mat with the wedge kit. | [AmigaKit MSEMATA12](https://www.amigakit.com/a1200-logo-branded-mouse-p-726.html) |
| Rear panel | [A1200](builds/a1200.md) | Fitted the aluminium rear connector panel with its black inner face. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Rear-panel-for-Amiga-1200::1416.html) |
| CA-PSU | [A1200](builds/a1200.md) | External power supply in use on the A1200 wedge. | [eBay listing](https://www.ebay.co.uk/itm/277493351885) |
| PiStorm32 Lite | [A1200 wedge](builds/a1200.md) | Fitted in the keyboard-style A1200. I bought the accelerator board on its own. | [AMIGAstore.eu](https://amigastore.eu/937-pistorm32-lite-amiga-1200.html) |
| Raspberry Pi 4 Model B and SD card | [A1200 wedge](builds/a1200.md) | I use an 8 GB Pi 4B and a 64 GB boot card on the PiStorm32 Lite. A ribbon cable extends the Pi’s microSD slot. | Personal stock |
| Buffered CF-to-IDE adaptors | [A600](builds/a600.md) · [A1200 wedge](builds/a1200.md) | I fitted one adaptor in each machine. One came with a 55 cm IDE cable with three 44-pin IDC connectors. The other came without a cable. | [AMIGAstore.eu](https://amigastore.eu/en/891-a1200600-cf-ide-adapter-buffered.html) |
| 32 GB SD card with SD-to-IDE adaptor | [A1200 wedge](builds/a1200.md) | The first preconfigured SD card came with the SD-to-IDE interface and ribbon cable. I don’t use the card. | [RetroPassion](https://www.retropassion.co.uk/product/amigaos-32-cd-rom-only/) |
| Second 32 GB SD card | [A1200 wedge](builds/a1200.md) | The second preconfigured card from the same package is also unused. | [RetroPassion](https://www.retropassion.co.uk/product/amigaos-32-cd-rom-only/) |
| A1200 Kickstart LO/HI ROMs | [A1200 wedge](builds/a1200.md) | I fitted the RetroPassion Kickstart 3.2 pair supplied with the AmigaOS 3.2 CD-ROM package. | [RetroPassion](https://www.retropassion.co.uk/product/amigaos-32-cd-rom-only/) |
| Kickstart 3.2.3 for A1200 | [A1200 wedge](builds/a1200.md) | I bought the pair with the TF1230/TF1260 boot modification separately. Neither A1200 uses this pair. The wedge uses the RetroPassion ROMs and the [Tower uses the standard AMIGAstore.eu pair](#a1200-tower-purchases). | [AMIGAstore.eu](https://amigastore.eu/en/857-kickstart-rom-amigaos-323.html) |
| AmigaOS 3.2.2 ehide.device ROMs | [A1200 wedge](builds/a1200.md) | Unused. I no longer use a TF1260 in this machine. | [RetroPassion](https://www.retropassion.co.uk/product/amigaos-3-2-2-rom-burning-service-for-amiga-a1200/) |
| A1200 motherboard service | [A1200 wedge](builds/a1200.md#earlier-build-notes) | Jon cleaned and recapped the Rev 1B board and removed the RF modulator. The service label is dated 24 February 2026. | [JMC Electronics](https://www.jmc-electronics.co.uk/) |
| Chinon FZ-354 | [A1200 wedge](builds/a1200.md#inside-the-a1200) | Jon serviced the original Japanese-made internal floppy drive. | [JMC Electronics](https://www.jmc-electronics.co.uk/) |
| Pi 4B pin cover | [A1200 wedge](builds/a1200.md#trapdoor-and-cooling) | I fitted a separate 3D-printed cover over the pins facing the metal keyboard backplate. | [Installation notes](https://github.com/PiStorm/pistorm32-lite-hardware#readme) |
| Vented trapdoor | [A1200 wedge](builds/a1200.md#trapdoor-and-cooling) | I lowered the 40 mm fan mount to clear the cable to the rear USB-A socket, then printed the modified trapdoor in black. | [Original design by nono4848 on Cults](https://cults3d.com/en/3d-model/gadget/amiga-1200-trap-pistorm32-pi4) |
| Noctua NF-A4x10 FLX fans | [A1200 wedge](builds/a1200.md#trapdoor-and-cooling) | Two 40 × 40 × 10 mm fans rated at 12 V. I fitted one to the trapdoor and one over the Indivision AGA MK3. | [Noctua specifications](https://www.noctua.at/en/products/nf-a4x10-flx/specifications) |
| Fan adaptor coupler | [A1200](builds/a1200.md) | I fitted the four-pin Berg coupler to the fan power adaptor. | [AmigaKit ADAPWRFLP](https://www.amigakit.com/floppy-power-berg-coupler-joiner-adapter-p-91296.html) |
| Indivision AGA MK3 (wedge) | [A1200](builds/a1200.md) | I use the A1200/A4000T version for native video. The Tower has a separate unit from eBay. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Indivision-AGA-MK3-flickerfixer-for-AGA-Amigas::1357.html) |
| Amiga HDMI Switch v2 | [A1200 wedge](builds/a1200.md) | Fitted and working. The HDMI part of the Ratte kit included a PLCC CIA adaptor, an FPC-to-MK3 cable for the A1200 and an RF mounting plate. | [highpuff on AmiBay](https://www.amibay.com/members/highpuff.6749/) |
| Stereo audio cable | [A1200 wedge](builds/a1200.md) | I use the 1.5 m lead with 3.5 mm plugs at both ends when the speaker or monitor connection calls for it. | [AliExpress](https://www.aliexpress.com/item/1005006445881194.html) |
| Stereo audio adaptor | [A1200 wedge](builds/a1200.md) | 3.5 mm to twin RCA adaptor, option C. I use it as needed with the monitor or speakers. | [AliExpress](https://www.aliexpress.com/item/1005006843496413.html) |
| HDD LED adaptor | [A1200](builds/a1200.md) | Archi-Tech adaptor fitted for drive activity on the A1200 LEDs. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/HDD-LED-adapter-for-Amiga-1200::1301.html) |
| A1200 LED board | [A1200 wedge](builds/a1200.md) | Black Rev 1.1 Type 2 (16 mm) board fitted in the wedge. This version suits Rev E and A1200.NET cases. | [AMIGAstore.eu](https://amigastore.eu/en/705-amiga-1200-led-board.html) |
| CompactFlash reset button | [A1200](builds/a1200.md) | I repurposed the RGB2HDMI menu button cable as the CompactFlash reset switch. | [AmigaKit CABRGBHDM](https://www.amigakit.com/push-menu-cable-hdmi-adapter-rgb2hdmi-p-91330.html) |
| Four-way clockport expander | [A1200](builds/a1200.md) | I fitted the supplied Gayle adaptor for reset. The Alinea expander remains unfitted. The kit came without a ROM adaptor. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/4-way-clockport-expander-for-Amiga-1200::995.html) |
| Clockport riser | [A1200](builds/a1200.md) | 21 mm clockport riser, not fitted. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Clock-port-riser-card-for-Amiga-1200::1002.html) |
| A314-CP clockport adaptor | [A1200 wedge](builds/a1200.md) | Fitted and working with the Raspberry Pi Zero 2 W for Wi-Fi. | [Project reference](https://github.com/niklasekstrom/clockport_pi_interface) |
| Clockport cables | [A1200](builds/a1200.md) | I bought two 12 cm, 22-pin ribbon cables and use one for the A314-CP. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-cables-adapters/Clockport-cable-12cm::665.html) |
| Raspberry Pi Zero 2 W | [A1200](builds/a1200.md) | I use this board with pre-soldered colour-coded headers for clockport Wi-Fi on the wedge. | [eBay listing](https://www.ebay.co.uk/itm/198053590828) |
| EasyADF transfer kit | [A1200](builds/a1200.md) | PCMCIA CompactFlash transfer kit. I bought the card separately. | [AmigaKit ADAPCMCFL](https://www.amigakit.com/easyadf-pcmcia-compact-flash-transfer-p-440.html) |
| CompactFlash transfer card | [A1200](builds/a1200.md) | 4 GB card with Professional File System (PFS) for transferring files between the A1200 and my PC. | [AmigaKit HDDCF4A12](https://www.amigakit.com/a1200-compact-flash-card-p-91283.html) |
| Small external Gotek | [A600](builds/a600.md#small-external-gotek) · [A1200 wedge](builds/a1200.md#small-external-gotek) | The A600 and A1200 wedge share one black Gotek running FlashFloppy. It has an OLED display, two buttons and a Sordan cable. The A500 uses the larger PLUS model. | [eBay listing](https://www.ebay.co.uk/itm/133034967949) |

## A1200 Tower purchases

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Fractal Design Focus G | [A1200 Tower](builds/a1200-tower.md) | 1 × black FD-CA-FOCUS-BK-W mid-tower case with a windowed side panel. | [Amazon UK](https://www.amazon.co.uk/dp/B06XQ5JSRR) |
| Rear panel and baseplate | [A1200 Tower](builds/a1200-tower.md#rear-panel-and-baseplate) | I painted the 0.8 mm stainless steel Focus G panels satin black and fitted both. | [arymanx](https://www.amibay.com/members/arymanx.15647/) · [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) |
| PAL A1200 Rev 2B motherboard | [A1200 Tower](builds/a1200-tower.md) | The Rev 2B board is fitted in the Tower. The seller reported fitting polymer capacitors, correcting the timing and cleaning the board ultrasonically. | [eBay listing](https://www.ebay.co.uk/itm/326934796055) |
| Standard A1200 Kickstart ROMs | [A1200 Tower](builds/a1200-tower.md#clock-check) | I fitted the standard AMIGAstore.eu pair without the TF1230/TF1260 boot modification. The Tower [reported Kickstart 3.2.3 (47.115)](builds/a1200-tower.md#amigashell-results). | [AMIGAstore.eu](https://amigastore.eu/en/857-kickstart-rom-amigaos-323.html) |
| A1200 motherboard insulation | [A1200 Tower](builds/a1200-tower.md) | Insulating sheet fitted under the A1200 motherboard in the Tower. | [AmigaKit AMIMTBINS](https://www.amigakit.com/a1200-motherboard-insulation-layer-p-611.html) |
| Separate Gayle adaptor | [A1200 Tower](builds/a1200-tower.md) | Fitted in the Tower with nothing connected. The A1200 wedge uses the Gayle adaptor supplied with its four-way clockport expander. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Amiga-1200-Gayle-adapter::1065.html) |
| EVGA SuperNOVA 550 GM | [A1200 Tower](builds/a1200-tower.md) | 550 W SFX power supply, 80 PLUS Gold. Now fitted in the Tower. The [earlier photo](builds/a1200-tower.md#rear-panel-and-baseplate) shows a Corsair SF450. | [eBay listing](https://www.ebay.co.uk/itm/267721801056) |
| ATX/SFX power adaptor | [A1200 Tower](builds/a1200-tower.md) | Blue board supplied with the cable loom and power loopback. Fitted but unused. | [arymanx](https://www.amibay.com/members/arymanx.15647/) · [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) |
| Fan and floppy drive power boards | [A1200 Tower](builds/a1200-tower.md) | I fitted SimonGk’s original boards, marked “SimonGk 11/2023”. | [arymanx on AmiBay](https://www.amibay.com/members/arymanx.15647/) · [Board photo](builds/a1200-tower.md#fan-and-floppy-drive-power) |
| Phase 5 Blizzard 1230-IV | [A1200 Tower](builds/a1200-tower.md) | I bought the accelerator with a 64 MB SIMM and the SCSI module. The Motorola MC68030RC50B and MC68882RC50A both run at 50 MHz. The SCSI module uses a Symbios Logic 53CF94-2 controller. The [tabbed clock battery and charging circuit](builds/a1200-tower.md#clock-check) are unchanged since purchase. | [eBay listing](https://www.ebay.co.uk/itm/358687801926) |
| Keystron 128 MB SIMMs | [A1200 Tower](builds/a1200-tower.md) | I fitted the `MK16DS3232LPA-50` to the Blizzard 1230-IV and the `MK16DS3232LP-50` to its SCSI module. [Both 72-pin SIMMs](builds/a1200-tower.md#blizzard-1230-iv-configuration) are rated at 50 ns and give 256 MB of Fast RAM in total. | [Keystron](https://keystron.com/products/128mb-72pin-50ns-low-profile-simm-ram-memory-fit-blizzard-scsi-kit-iv-for-1230-iv-1240-and-1260-accelerators-amiga?variant=32350435835986) |
| Elbox Mediator 1200TX+ Black F | [A1200 Tower](builds/a1200-tower.md) | Sordan lists this six-slot busboard as the Mediator PCI 1200 TX Black. | [Sordan](https://sordan.ie/product/795/mediator-pci-1200-tx-black-busboard-6x-pci-for-amiga-tower-elbox/) |
| KA37 PCMCIA adaptor | [A1200 Tower](builds/a1200-tower.md) | 90° adaptor fitted to the Tower’s PCMCIA slot. | [Sordan](https://sordan.ie/product/535/ka37-angle-90-degree-pcmcia-adapter-amiga-600-1200-tower-system/) |
| PCI/Zorro bracket | [A1200 Tower](builds/a1200-tower.md) | Fitted to the custom rear panel. | [arymanx](https://www.amibay.com/members/arymanx.15647/) · [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) |
| Indivision AGA MK3 (Tower) | [A1200 Tower](builds/a1200-tower.md) | A1200 and A4000T version of the scandoubler. | [eBay listing](https://www.ebay.co.uk/itm/277335897275) |
| Ratte Auto Monitor Switch (VGA) | [A1200 Tower](builds/a1200-tower.md) | Fitted and working. The kit included a PLCC CIA adaptor, a VGA cable and an Indivision MK3 cable for the A1200. | [highpuff on AmiBay](https://www.amibay.com/threads/ratte-auto-monitor-switches.2443255/) |
| Ratte switch rear bracket | [A1200 Tower](builds/a1200-tower.md) | I mounted the Ratte Auto Monitor Switch on the rear bracket from a StarTech two-port RS-232 PCI card. | [eBay listing](https://www.ebay.co.uk/itm/287175120866) |
| VGA extension cables | [A1200 Tower](builds/a1200-tower.md) | 3 × 30 cm, male to female. Two from the first listing and one from the second. I use one as the VGA loop cable for the Ratte switch. | [AliExpress 1](https://www.aliexpress.com/item/1005007931265977.html) · [AliExpress 2](https://www.aliexpress.com/item/1005008250149594.html) |
| Sapphire Radeon 9250 PCI | [A1200 Tower](builds/a1200-tower.md) | 128 MB graphics card with VGA, DVI and S-Video outputs. | [eBay listing](https://www.ebay.co.uk/itm/257047096112) |
| TerraTec Promedia TT801-QD | [A1200 Tower](builds/a1200-tower.md) | Version 1.0 PCI sound card. Fitted and working in the bottom slot of the Mediator. | [eBay listing](https://www.ebay.co.uk/itm/397744312078) |
| Stereo audio adaptors | [A1200 Tower](builds/a1200-tower.md) | I bought two 3.5 mm to twin RCA adaptors (option C) and use one for the audio loop. | [AliExpress](https://www.aliexpress.com/item/1005006843496413.html) |
| Elbox Spider II | [A1200 Tower](builds/a1200-tower.md) | USB 2.0 PCI controller for the Mediator. Fitted and working in the Tower. | [AMIGAstore.eu](https://amigastore.eu/en/418-spiderii-usb-20-hi-speed-card-for-mediator-pci.html) |
| AMUP-AF-BK USB extensions | [A1200 Tower](builds/a1200-tower.md#keyboard-and-mouse) | USB 2.0 panel leads for the keyboard and mouse adaptor. I bought one 10 cm lead and one 20 cm lead. | [AliExpress](https://www.aliexpress.com/item/1005009862187964.html) |
| AMST-AFPCB-BK USB extensions | [A1200 Tower](builds/a1200-tower.md#keyboard-and-mouse) | USB 2.0 panel leads for the keyboard and mouse adaptor. I bought two 10 cm leads and two 20 cm leads. | [AliExpress](https://www.aliexpress.com/item/1005009862187964.html) |
| USB 3.0 to USB 2.0 header adaptors | [A1200 Tower](builds/a1200-tower.md) | 2 × 15 cm, 20-pin male to 9-pin female. I used one to connect the Gotek to the case’s USB 3.0 header. | [AliExpress](https://www.aliexpress.com/item/1005008038691036.html) |
| USB-A to internal header leads | [A1200 Tower](builds/a1200-tower.md) | 2 × USB-A male to 9-pin male. I used one to connect the Spider II to the case USB header. | [AliExpress](https://www.aliexpress.com/item/1005007394991982.html) |
| BlueSCSI v2 external | [A1200 Tower](builds/a1200-tower.md) | 25-pin (DB25) model connected to the Blizzard 1230-IV’s SCSI module. I boot from it and use its Wi-Fi. | [Amiga68k](https://amiga68k.com/product/bluescsi-v2-external-db25/) |
| Blizzard SCSI Kit cable | [A1200 Tower](builds/a1200-tower.md) | 40 cm cable in use with the Blizzard 1230-IV SCSI module and external BlueSCSI v2. | [AmigaKit CABSCSKIT](https://www.amigakit.com/blizzard-scsi-cable-p-498.html) |
| SanDisk 128 GB microSD | [A1200 Tower](builds/a1200-tower.md) | I used a card I already had for the external BlueSCSI v2. | Personal stock |
| Elbox FastATA 1200 MK-V CF/SATA | [A1200 Tower](builds/a1200-tower.md) | I removed this controller after stability problems in my Tower. The Elbox 4xEIDE’99 now runs the DVD-RW drive. | [Sordan](https://sordan.ie/product/793/fastata-elbox-1200-mk-v-cfsata-fast-ide-for-amiga-1200/) |
| Kickstart ROM sockets | [A1200 Tower](builds/a1200-tower.md) | I bought four 40-pin sockets in two packs of two and used them as spacers for the FastATA MK-V. They are still attached to the unused controller. | [AmigaKit SOCKCKRM2](https://www.amigakit.com/amiga-kickstart-sockets-a1200-a3000-a4000-p-91348.html) |
| Angled Kickstart riser | [A1200 Tower](builds/a1200-tower.md) | I used the angled ROM riser as a spacer for the FastATA MK-V. It is still attached to the unused controller. | [AmigaKit ADAANGKCK](https://www.amigakit.com/angled-kickstart-riser-socket-adapter-p-1295.html) |
| StarTech 35BAYCF2IDE | [A1200 Tower](builds/a1200-tower.md) | Two single-slot CompactFlash-to-IDE readers for 3½-inch drive bays. Both share one 45 cm IDE ribbon cable. | [Amazon UK](https://www.amazon.co.uk/dp/B000T9QQP0) |
| SanDisk Extreme PRO CompactFlash | [A1200 Tower](builds/a1200-tower.md) · Shared cards | 4 × 64 GB UDMA 7 cards, rated for reads up to 160 MB/s. I use them as needed. | [CeX UK](https://uk.webuy.com/product-detail/?id=619659102463) |
| Ultra ATA ribbon cables | [A1200 Tower](builds/a1200-tower.md) | Five 80-conductor IDE cables with three connectors each (39/40-pin). I use two 45 cm Aquarius cables, one for the DVD-RW drive and one for both StarTech readers. I think I damaged and discarded the other three while troubleshooting the FastATA. | [Amazon UK](https://www.amazon.co.uk/dp/B00BJMB35E) · [AliExpress](https://www.aliexpress.com/item/1005006387956996.html) |
| Optical drive audio cable | [A1200 Tower](builds/a1200-tower.md) | I fitted this internal audio lead between the DVD-RW drive and the TerraTec Promedia TT801-QD sound card. It came with four drive screws. | [eBay listing](https://www.ebay.co.uk/itm/226580415428) |
| Gotek front panel | [A1200 Tower](builds/a1200-tower.md) | Working 5¼-inch panel printed from files supplied by arymanx. Jon fitted pin headers to the Gotek, the Tower’s only floppy device. | [arymanx](https://www.amibay.com/members/arymanx.15647/) · [Panel details](builds/a1200-tower.md#gotek-front-panel) |
| Gotek LCD1602 displays | [A1200 Tower](builds/a1200-tower.md) | 2 × grey Snvi 16 × 2 character displays with PCF8574 I²C interfaces. One is working on the Gotek front panel. | [AliExpress](https://www.aliexpress.com/item/1005007758009506.html) |
| Gotek rotary encoder | [A1200 Tower](builds/a1200-tower.md) | KY-040 module with knob for the custom front panel. | [eBay listing](https://www.ebay.co.uk/itm/296204887011) |
| Gotek push-button | [A1200 Tower](builds/a1200-tower.md) | Black 8 mm momentary switch for the custom front panel. | [eBay listing](https://www.ebay.co.uk/itm/187656455362) |
| Gotek indicator LEDs | [A1200 Tower](builds/a1200-tower.md) | Pack of ten 3 mm diffused white LEDs for the custom front panel. | [eBay listing](https://www.ebay.co.uk/itm/354844415659?var=625586251269) |
| SimonGk USB HID adaptors | [A1200 Tower](builds/a1200-tower.md) | One runs RISKYKVM in the Tower for both the keyboard and mouse. I kept the second as a spare for possible use in the A4000D. | [arymanx](https://www.amibay.com/members/arymanx.15647/) · [AmiBay listing](https://www.amibay.com/threads/customized-back-panel-for-amiga-600-1200.2445380/) · [RISKYKVM firmware](https://github.com/arkadiuszmakarenko/RISKYKVM) · [Adaptor photo](builds/a1200-tower.md#keyboard-and-mouse) |
| GL850G USB 2.0 hubs | [A1200 Tower](builds/a1200-tower.md) | Two four-port boards with USB sockets. These are separate from the sky-blue hub I fitted to the keyboard and mouse adaptor. | [AliExpress](https://www.aliexpress.com/item/1005005391073913.html) |
| Sky-blue GL850G USB 2.0 hub | [A1200 Tower](builds/a1200-tower.md#keyboard-and-mouse) | I fitted the sky-blue four-port hub to the back of the RISKYKVM adaptor for the keyboard and mouse. | [AliExpress](https://www.aliexpress.com/item/1005003614172238.html) |
| Blue GL850G USB 2.0 hub | [A1200 Tower](builds/a1200-tower.md) | One additional blue four-port hub. | [AliExpress](https://www.aliexpress.com/item/1005003614172238.html) |
| Mediator heatsinks | [A1200 Tower](builds/a1200-tower.md) | I bought a pack of 20 black 10 × 10 × 10 mm aluminium heatsinks with thermal pads and fitted some to the Elbox Mediator chips. | [AliExpress](https://www.aliexpress.com/item/1005004935354385.html) |
| Perixx PERIBOARD-106 | [A1200 Tower](builds/a1200-tower.md) | Black 105-key UK-layout keyboard with a wired USB-A connection. | [Amazon UK](https://www.amazon.co.uk/dp/B016I5ZGB8) |

## Emulated Amiga

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Raspberry Pi 500+ Desktop Kit | [Pi 500+](builds/emulated-amiga.md) | UK keyboard computer with 16 GB RAM and a 256 GB SSD. Includes a USB-C power supply, mouse, HDMI cable and guide. | [The Pi Hut](https://thepihut.com/products/raspberry-pi-500-plus-desktop-kit) |
| Raspberry Pi Monitor | [Pi 500+](builds/emulated-amiga.md) | White and red 15.6-inch Full HD IPS display. | [The Pi Hut](https://thepihut.com/products/raspberry-pi-monitor) |
| Raspberry Pi USB 3 Hub | [Pi 500+](builds/emulated-amiga.md) | Four USB-A ports. | [The Pi Hut](https://thepihut.com/products/raspberry-pi-usb-3-hub) |

## Project components

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| A2048 | A500+ | I bought this expansion for an A500+ and later donated it to Jon. | [iComp](https://shop.icomp.de/index.php/en/shop/product/a2048.html) |
| Dual floppy power leads | [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | One two-way power lead for each build. I bought one from Amiga-Shop.net and one from AmigaKit (CABPWRFSP). I haven’t checked which machine has the AmigaKit lead. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-cables-adapters/2-fold-disk-drive-power-cable::1206.html) · [AmigaKit CABPWRFSP](https://www.amigakit.com/floppy-splitter-power-cable-p-1030.html) |
| Real-time clock modules | [A500](builds/a500.md) · [A600](builds/a600.md) · [A1200](builds/a1200.md) · [A1200 Tower](builds/a1200-tower.md) | Four iComp RTC modules. The A500 uses its A512, the A600 uses its A604n and the A1200 wedge carries its module on the Gayle adaptor. The [Tower’s RTC](builds/a1200-tower.md#clock-check), listed in my notes as the fourth iComp module, plugs into the motherboard clockport beside the Kickstart ROMs. The Blizzard 1230-IV has its own clock. | [iComp RTC](https://shop.icomp.de/index.php/en/shop/product/rtc-module.html) |

## Board parts

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Motorola MC68030RC50C | N2630 | 2 × 50 MHz processors. | [AliExpress](https://www.aliexpress.com/item/1005009683727541.html) |
| Motorola MC68882RC50A | N2630 | 2 × 50 MHz floating-point units in PGA68 packages. | [AliExpress](https://www.aliexpress.com/item/1005006842008830.html) |
| Xilinx XC95144XL-10TQG144C | N2630 | 10 × 144-pin CPLDs for the processor cards. | [AliExpress](https://www.aliexpress.com/item/1005004587390118.html) |
| Cirrus Logic CL-GD5434 | GBAPII++ | 2 × QFP-208 graphics chips, listed as J-QC-F. The complete card came from AmiBay. | [AliExpress](https://www.aliexpress.com/item/1005013149828818.html) |
| LSI53C710 SCSI controllers | A4092 | 6 chips in total. I bought two single chips and two packs of two QFP-160 chips. | [AliExpress 1](https://www.aliexpress.com/item/1005009226242387.html) · [AliExpress 2](https://www.aliexpress.com/item/1005012750474546.html) |
| Xilinx XC95144XL-10TQG144C | A4092 | 5 × 144-pin CPLDs for the SCSI controllers. | [AliExpress](https://www.aliexpress.com/item/1005004587390118.html) |
| 50 MHz active oscillators | A4092 | 10 × 5 V oscillators in 5032 packages. | [AliExpress](https://www.aliexpress.com/item/1005006140200465.html) |
| AMS1117-3.3 regulators | A4092 | 10 × 3.3 V regulators in SOT-223 packages. | [AliExpress](https://www.aliexpress.com/item/1005005885801552.html) |
| Xilinx XC95288XL-10TQG144C | Zorro LAN IDE CP | 2 × 144-pin CPLDs. A further three are in [spares](#spares-and-backups). | [AliExpress](https://www.aliexpress.com/item/1005013212844422.html) |
| Xilinx XC95288XL | Zorro LAN IDE CP | 5 chips from a listing covering both 10TQ144I and 10TQG144C. Exact suffix to check. | [AliExpress](https://www.aliexpress.com/item/1005012853690643.html) |
| RJ45 panel extensions | Zorro LAN IDE CP | One 30 cm and one 50 cm lead, male to female. | [AliExpress](https://www.aliexpress.com/item/1005005915910418.html) |
| 14-pin IDC ribbon cables | Zorro LAN IDE CP | One each at 20, 30 and 50 cm. Two rows of seven pins on a 2.54 mm pitch. | [AliExpress](https://www.aliexpress.com/item/1005004762590129.html) |
| LSI 9300-16i slot brackets | [PPC carrier](builds/a4000d.md#amiga-ppc-carrier) | Ordered two packs of three 12 cm brackets. Fit still to check. | [AliExpress](https://www.aliexpress.com/item/1005013048796393.html) |
| LSI 9361-8i slot brackets | [PPC carrier](builds/a4000d.md#amiga-ppc-carrier) | Ordered one pack of five full-height 4U brackets. Fit still to check. | [AliExpress](https://www.aliexpress.com/item/1005009699800731.html) |
| Double-row female headers | [A4000D IDE expansion](https://github.com/HoodPaul/amiga-4000d-ide-expansion) | 2.54 mm pitch. 30 of each listing option, “20Pin” and “17Pin”. | [AliExpress](https://www.aliexpress.com/item/1005008966856219.html) |
| 40-pin IDC box headers | [A4000D IDE expansion](https://github.com/HoodPaul/amiga-4000d-ide-expansion) | 10 right-angle and 10 straight headers, each with two rows of 20 pins. | [AliExpress](https://www.aliexpress.com/item/1005006195593825.html) |
| 34-pin IDC box headers | [A4000D IDE expansion](https://github.com/HoodPaul/amiga-4000d-ide-expansion) | 10 straight headers with two rows of 17 pins for the floppy connection. | [AliExpress](https://www.aliexpress.com/item/1005006195593825.html) |
| DB23 connectors | [DB23 connector project](https://github.com/HoodPaul/amiga-db23-alternative) | 7 male and 5 female connectors on hand for [future builds with our ABS brackets](projects.md#db23-connectors-for-future-builds). The A4000D’s iComp pair is separate. | [AliExpress](https://www.aliexpress.com/item/1005012138133288.html) |
| Additional DB23 connectors | [DB23 connector project](https://github.com/HoodPaul/amiga-db23-alternative) | A further 2 male and 2 female connectors on order. | [AliExpress](https://www.aliexpress.com/item/1005012138133288.html) |

## Shared supplies

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Paicreate wireless mouse | [A500](builds/a500.md) · [A600](builds/a600.md) · [A1200 wedge](builds/a1200.md) · [A1200 Tower](builds/a1200-tower.md#keyboard-and-mouse) · [A4000D](builds/a4000d.md) | I bought four black dual-mode mice from Amazon UK on 21 April, 3 May, 5 June and 19 June 2026. Each came with a USB-C adaptor and supports 2.4 GHz USB and Bluetooth 5.1. In the Tower I use this model with the RISKYKVM adaptor. | [Amazon UK](https://www.amazon.co.uk/dp/B0FZJS7T6D) |
| TruMouse V4 | [A500](builds/a500.md) · [A600](builds/a600.md) · [A1200 wedge](builds/a1200.md) · [A4000D](builds/a4000d.md) | I use a black TruMouse V4 with a Paicreate wireless mouse on each of these machines. | [eBay listing](https://www.ebay.co.uk/itm/145085897288?var=445090468142) |
| BitFunx OSSC v1.8 | Shared across Amiga builds | One Open Source Scan Converter with an ABS enclosure and HDMI output. | [AliExpress](https://www.aliexpress.com/item/32992317490.html) |
| Gotek speakers | Shared across Amiga builds | I fitted a mini plug-in PC speaker to each Gotek. The A600 and A1200 wedge share one drive. I bought 15 speakers in total, one pack of five and one of ten. | [Pack of five](https://www.aliexpress.com/item/1005005342735583.html) · [Pack of ten](https://www.aliexpress.com/item/1005007550841623.html) |
| Angitu floppy power leads | Shared across Amiga builds | Four-pin female-to-female leads for the floppy power distribution boards. I bought nine 30 cm leads and six 50 cm leads in total. That includes one order for six 30 cm leads and three 50 cm leads. | [AliExpress](https://www.aliexpress.com/item/1005003251624675.html) |
| Floppy power leads | Shared across Amiga builds | 4 × 30 cm, 4-pin female to female, from a second supplier listing. | [AliExpress](https://www.aliexpress.com/item/1005002935483870.html) |
| Eight-way DuPont jumper leads | All Amiga builds | I repin these 30 cm leads to make custom cables. The connectors have a 2.54 mm pitch. I bought 20 male-to-male, 20 female-to-female and 10 male-to-female leads in packs of ten, including one order with a pack of each type. | [AliExpress](https://www.aliexpress.com/item/1005005996835448.html) |
| Breakaway pin headers | Shared across Amiga builds | 40 single-row strips of 40 pins each. Pin length 11.5 mm. | [AliExpress](https://www.aliexpress.com/item/1005008747214913.html) |
| M3 low-profile screws | Shared across Amiga builds | 6 mm head diameter. 50 of each length (5, 6, 7, 8, 10 and 12 mm). | [AliExpress](https://www.aliexpress.com/item/1005009412452370.html) |
| M3 × 12 mm low-profile screws | Shared across Amiga builds | 100 screws with 7 mm heads. | [AliExpress](https://www.aliexpress.com/item/1005009412452370.html) |
| M3 hex nuts | Shared across Amiga builds | 100 in 304 stainless steel. | [AliExpress](https://www.aliexpress.com/item/4000152457370.html) |
| M3 hex nuts | Shared across Amiga builds | 300 in carbon steel. | [AliExpress](https://www.aliexpress.com/item/4000152457370.html) |
| CompactFlash case | Shared consumables | I keep this storage case with the unused CompactFlash cards. | [AmigaKit MEDCFLCSE](https://www.amigakit.com/compact-flash-card-case-p-1103.html) |

<a id="unassigned-parts"></a>

## Workshop

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Four-pin floppy power terminals | Workshop | 100 contacts for miniature floppy drive power connectors. | [AliExpress](https://www.aliexpress.com/item/1005001789411803.html) |
| Four-pin floppy power housings | Workshop | 10 housings with 2.54 mm pitch. | [AliExpress](https://www.aliexpress.com/item/1005001789411803.html) |
| Four-pin floppy power connectors | Workshop | 10 flat right-angle connectors. The [high-profile pack](#spares-and-backups) is a spare. | [AliExpress](https://www.aliexpress.com/item/1005001789411803.html) |
| Four-pin floppy power connectors | Workshop | 10 straight connectors. | [AliExpress](https://www.aliexpress.com/item/1005001789411803.html) |
| Red RCA socket | Workshop | Red phono socket for the A600, A1200 or A4000. I used it as a reference for measurements. | [AmigaKit SOCAUDRED](https://www.amigakit.com/phono-audio-socket-amiga-60012004000-p-12678.html) |
| White RCA socket | Workshop | White phono socket for the A600, A1200 or A4000. I used it as a reference for measurements. | [AmigaKit SOCAUDWHT](https://www.amigakit.com/phono-audio-socket-white-amiga-60012004000-p-12680.html) |
| Yellow RCA socket | Workshop | Yellow phono socket for the A600, A1200 or CD32. I used it as a reference for measurements. | [AmigaKit SOCAUDYEL](https://www.amigakit.com/phono-audio-socket-yellow-amiga-6001200cd32-p-12681.html) |
| 40-pin IDE terminators | Workshop | 3 × 40-pin IDE terminators for testing. | [AMIGAstore.eu](https://amigastore.eu/en/716-amiga-ide-terminator-40-pins.html) |
| 44-pin IDE terminator | Workshop | 1 × 44-pin IDE terminator for testing. | [AMIGAstore.eu](https://amigastore.eu/en/752-amiga-ide-terminator-44-pin.html) |
| 34-pin floppy drive terminators | Workshop | 2 × 34-pin floppy drive terminators for testing. | [AMIGAstore.eu](https://amigastore.eu/en/719-amiga-floppy-drive-terminator-34-pins.html) |

## Software

| Software | Machine | Use | Public links |
| --- | --- | --- | --- |
| [Amiga Game Selector](https://www.amigagameselector.co.uk/) 3.1 | [A500](builds/a500.md) · [A600](builds/a600.md) | I use the same 64 GB AGS 3.1 image on both PiStorm machines, each with its own 64 GB microSD card. | [A500 results](builds/a500.md#amigashell-results) · [A600 results](builds/a600.md#amigashell-results) |
| Workbench 3.1 and [Amiga Game Selector](https://www.amigagameselector.co.uk/) | [A1200 wedge](builds/a1200.md) | I boot AGS 3.0a (Unofficial PiStorm Edition) from the wedge’s 64 GB SD card. | [Workbench and networking](builds/a1200.md#workbench-and-networking) |
| Workbench 3.1 and [Amiga Game Selector](https://www.amigagameselector.co.uk/) | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | I run AGS 3.0 / 3.1 beta on the Tower. I adapted its Workbench setup, PCI drivers and boot settings for the A4000D. | [Blizzard configuration](builds/a1200-tower.md#blizzard-1230-iv-configuration) |
| [Amiga Game Selector](https://www.amigagameselector.co.uk/) 3.1 beta | [Raspberry Pi 500+](builds/emulated-amiga.md) | I use this for my standalone Amiga emulation setup. | [Software notes](builds/emulated-amiga.md#amiga-software) |
| AmigaOS 3.2 CD-ROM | [A1200 wedge](builds/a1200.md) | I bought the CD package with the A1200 LO/HI ROMs and two [32 GB SD cards](#a1200-purchases). | [RetroPassion](https://www.retropassion.co.uk/product/amigaos-32-cd-rom-only/) |
| P96 RTG software | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | I use P96 with the Radeon 9250 on both Mediator systems. | [iComp shop](https://shop.icomp.de/index.php/en/shop/product/p96-rtg-software-not-logged-in.html) · [P96 documentation](https://wiki.icomp.de/wiki/P96) |
| AmiTCP install disk (ADF) | Unassigned | Amiga disk image of the AmiTCP networking installer. | [iComp shop](https://shop.icomp.de/index.php/en/shop/product/amitcp-install-disk-adf-not-logged-in.html) · [AmiTCP documentation](https://wiki.icomp.de/wiki/AmiTCP) |

## Donor and test memory

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Hyundai HYM532220WG-70 | [A4000D](builds/a4000d.md) | 8 MB 72-pin FPM donor SIMM. I reused its HY5118160JC-70 chips in my custom 72-pin FPM SIMMs. | [eBay listing](https://www.ebay.co.uk/itm/287615083199) |
| Toshiba 4 MB test SIMM | [A4000D](builds/a4000d.md) | Single-sided 72-pin FPM module with TC514400ASJ-70 chips for testing Fast RAM. | [eBay listing](https://www.ebay.co.uk/itm/276775366256) |
| Toshiba 2 MB test SIMM | [A4000D](builds/a4000d.md) | 72-pin FPM module with TC514256BJ-60 chips for testing Chip RAM. | [eBay listing](https://www.ebay.co.uk/itm/277948644185) |

## Keyboard parts

| Component | Machine or project | Purchase record | Public link |
| --- | --- | --- | --- |
| Mitsumi A500/A500+ keyboard | [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | I fitted the green-LED mechanism in the [textured black case](projects.md#keyboard-cases). The keyboard and cable work on the A4000D. | [eBay listing](https://www.ebay.co.uk/itm/800075330488) |
| Mitsumi A500/A500+ keyboard with green LED | [A500](builds/a500.md) | ZonKEY 6570 v1.1 fitted. I’ve grouped the two green-LED Mitsumi purchases by build for reference. | [eBay listing](https://www.ebay.co.uk/itm/389581104271) |
| Black UK keycaps | [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | I fitted the February set to the [shared keyboard](projects.md#keyboard-cases) in the black printed case. | [A1200.NET](https://www.a1200.net/shop/amiga-keycaps-black/) |
| ZonKEY 6570 | [A500](builds/a500.md) · [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | The A500 keyboard has PCB v1.1. I fitted a second controller to the keyboard shared by the A2000 EATX and A4000D. | [eBay listing](https://www.ebay.co.uk/itm/235736884759) · [LinuxJedi’s design](https://linuxjedi.co.uk/four-new-amiga-products-for-september-2024/) |
| Keyboard adaptor | [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | 5-pin DIN male to 6-pin mini-DIN female. I bought it for the [shared keyboard](builds/a2000-eatx.md#shared-keyboard). | [eBay listing](https://www.ebay.co.uk/itm/178306276619) |
| Keyboard feet | [A2000 EATX](builds/a2000-eatx.md) · [A4000D](builds/a4000d.md) | Black 3M self-adhesive rubber feet, 12 × 4 mm, for the printed keyboard case. | [eBay listing](https://www.ebay.co.uk/itm/394861449648?var=663426583256) |
| Keyrah V3 | [Checkmate keyboard](projects.md#keyboard-cases) | USB interface for the Amiga keyboard and joysticks in the black Checkmate case. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-classic-hardware/Keyrah-V3-USB-Keyboard-Joystick-Interface::1311.html) |
| PS/2 cable | [Checkmate keyboard](projects.md#keyboard-cases) | One 1 m male-to-male lead. | [AliExpress](https://www.aliexpress.com/item/1005005860866697.html) |
| PS/2 cable | [Shared A2000 EATX and A4000D keyboard](projects.md#keyboard-cases) | One 3 m male-to-male lead for the printed keyboard project. | [AliExpress](https://www.aliexpress.com/item/1005005860866697.html) |

## Spares and backups

| Component | Status | Notes | Public link |
| --- | --- | --- | --- |
| Fractal Design Focus G | Spare | I bought this black case on eBay as a spare. The case I modified for the [A2000 EATX](builds/a2000-eatx.md) came from Amazon UK. | [eBay listing](https://www.ebay.co.uk/itm/327179875937) |
| A500 Rev 5 motherboard | Spare | I bought the 1989 board without custom chips. It now holds my [spare chip set](builds/a500.md#spare-a500-rev-5) and has 512 KB of onboard RAM. | [eBay listing](https://www.ebay.co.uk/itm/800405716772) |
| Gary and Paula | A500 Rev 5 spares | I bought Gary 5719 and Paula 8364R7 for the spare Revision 5 motherboard. I’d like to [try the ACE2b on it](builds/a500.md#ace2b-fit-at-the-fat-agnus-socket). | [eBay listing](https://www.ebay.co.uk/itm/800030727683) |
| 8520 CIA chips | Spare | I have two MOS 8520A-1 chips in the spare A500. The listing covers the A500, A500+, A1500 and A2000. | [eBay listing](https://www.ebay.co.uk/itm/800388459685) |
| A500 processor, ROM and custom chips | A500 Rev 5 spares | Motorola MC68000P8, Sharp 315093-02 Kickstart 1.3 ROM (34.5), standard Denise 8362R8 and Fat Agnus 8372A (318069-02). | [Spare A500 inventory](builds/a500.md#spare-a500-rev-5) |
| A502 trapdoor expansion | A500 spare | Separate 16-chip board with a coin cell. Likely the 512 KB model with a real-time clock. | [3-State A502/16 reference](https://amiga.resource.cx/exp/a502_16) |
| AmigaOS 3.2.3 CompactFlash | Spare | 32 GB A1200 CompactFlash card with AmigaOS 3.2.3. | [AMIGAstore.eu](https://amigastore.eu/908-amigaos-321-cf-card.html) |
| TF1260 | Spare | I kept this eBay A1200 accelerator as a spare. The [RetroPassion card](#previous-purchases-and-fallback-parts) went to Jon. | [eBay listing](https://www.ebay.co.uk/itm/298141031428) |
| TF1260 active cooler | Spare | Originally bought for the TF1260. | [eBay listing](https://www.ebay.co.uk/itm/297775719159) |
| 3dfx Voodoo 4 4500 | Spare | PCI graphics card. | [eBay listing](https://www.ebay.co.uk/itm/117037217685) |
| 3dfx Voodoo Banshee | Spare | Creative Labs CT6760 PCI graphics card with 16 MB of video memory. | [eBay listing](https://www.ebay.co.uk/itm/366124916913) |
| Sound Blaster 128 | Spare | Creative CT4750 PCI sound card with a CT5880-DEQ chip. | [eBay listing](https://www.ebay.co.uk/itm/226376476719) |
| Creative AudioPCI 6200 | Spare | PCI sound card listed as ES1371/ES1373. | [eBay listing](https://www.ebay.co.uk/itm/326886566846) |
| TerraTec TerraTValue LR102 | Spare | PCI TV tuner card with S-Video input. | [eBay listing](https://www.ebay.co.uk/itm/287138959479) |
| Realtek RTL8029AS | Backup | 10 Mbps PCI Ethernet card. | [eBay listing](https://www.ebay.co.uk/itm/157734746430) |
| 9130TX | Spare | 10/100 Mbps PCI Ethernet card. | [eBay listing](https://www.ebay.co.uk/itm/187419793309) |
| AmiKey1200 | Spare | USB HID keyboard interface for the A1200. The [A1200 Tower](builds/a1200-tower.md) uses a RISKYKVM adaptor. | [Sordan](https://sordan.ie/product/1504/amikey1200-amiga-1200-usb-hid-keyboard-compact-interface-adapter/) |
| Black Tank Mouse | Spare | Wireless USB and Bluetooth 5.0 model without a scroll wheel. | [Sordan (original link now redirects)](https://sordan.ie/product/1599/tank-mouse-black-usb-wireless-bluetooth-50-amiga-pc-no-scroll/) |
| Mitsumi keycap springs | Spare | Pack of 100 replacement keyboard springs. | [Sordan](https://sordan.ie/product/1587/100x-mitsumi-keyboard-keycaps-springs---amiga-500-600-1200-4000/) |
| DiagROM v2.0 | Spare | Diagnostic ROM pair (HI and LO) for the A1200, A3000 and A4000. | [Sordan](https://sordan.ie/product/647/diagrom-v20-stable-diagnostic-rom-for-amiga-1200-3000-4000/) |
| PCMCIA Wi-Fi card | Spare | Originally bought for the [A1200 Tower](builds/a1200-tower.md). My purchase record identifies it as a Fujitsu card. | [eBay listing](https://www.ebay.co.uk/itm/165579814502) |
| Samsung SFD-321B | Spare | 1.44 MB high-density floppy drive. | [eBay listing](https://www.ebay.co.uk/itm/407186111545) |
| 44-pin IDE ribbon cable | Likely unused | 5 cm female-to-female cable for a 2½-inch IDE device. | [Sordan](https://sordan.ie/product/130/44-pin-25-inch-ide-hard-drive-tape-cable-female-to-female/) |
| FDD and Molex power cable | Spare | Three female floppy power connectors and one female Molex connector. | [Sordan](https://sordan.ie/product/595/power-cable-3x-female-fdd--1x-female-molex-amiga-600-1200/) |
| Fan power adaptors | Spare, unused | 2 × Alinea fan power adaptors with a 5 V or 12 V jumper setting. I ordered them without the optional splitter leads. | [Amiga-Shop.net](https://www.amiga-shop.net/en/Amiga-Hardware/Amiga-cables-adapters/Fan-power-adapter::1315.html) |
| A1200 gel badges | Spare | Two black and silver case badges. Unused. | [AmigaKit A12GELBLK](https://www.amigakit.com/a1200-logo-filled-case-badge-blacksilver-p-91272.html) |
| Black Boing Ball badge | Spare | Self-adhesive case badge with a black background. Unused. | [AmigaKit STKBDGBBB](https://www.amigakit.com/boing-ball-sticker-badge-black-p-1084.html) |
| White Boing Ball badge | Spare | Self-adhesive case badge with a white background. Unused. | [AmigaKit STKBDGBBW](https://www.amigakit.com/boing-ball-sticker-badge-white-p-1083.html) |
| CompactFlash-to-IDE adaptor | Spare | 40-pin male IDE connector with a PCI slot bracket. | [eBay listing](https://www.ebay.co.uk/itm/364016036247) |
| CompactFlash-to-IDE adaptor | Spare | One 40-pin adaptor, large PCB with chip. | [AliExpress](https://www.aliexpress.com/item/1005010803352201.html) |
| CompactFlash-to-IDE adaptors | Spare | 2 × 3½-inch adaptors with 39/40-pin connectors. | [AliExpress](https://www.aliexpress.com/item/1005005805447910.html) |
| MicroSD-to-IDE adaptor | Spare | One 3½-inch adaptor with a 40-pin male connector. | [AliExpress](https://www.aliexpress.com/item/1005009009962199.html) |
| SCSI ribbon cables | Spare | 2 × 30 cm, 50-pin (2 × 25) IDC cables. | [AliExpress](https://www.aliexpress.com/item/1005006442097525.html) |
| Slimline SATA lead | Spare | One 50 cm 13-pin (7+6) lead with SATA data and Molex power. Ordered as a spare. | [AliExpress](https://www.aliexpress.com/item/1005006577742973.html) |
| Four-pin floppy power connectors | Spare | 10 high-profile right-angle connectors. | [AliExpress](https://www.aliexpress.com/item/1005001789411803.html) |
| Ratte Monitor Switch with cables | Spare | I bought this switch on 18 November 2026 and received it on 26 November. The listing included a CIA adaptor and two ribbon cables, each about 30 cm long. | [shaman on AmiBay](https://www.amibay.com/threads/ratte-monitor-switch-with-cables.2461250/) |
| VGA cables | Spare | 2 × 30 cm, male to male. | [AliExpress](https://www.aliexpress.com/item/1005007931265977.html) |
| Right-angle USB 2.0 adaptors | Spare | One downward-facing and one left-facing adaptor. | [AliExpress](https://www.aliexpress.com/item/1005007273449529.html) |
| Xilinx XC95288XL-10TQG144C | Spare | 3 × 144-pin CPLDs. | [AliExpress](https://www.aliexpress.com/item/1005013212844422.html) |
| ICS570A clock chips | Spare | 10 × SOP-8 clock chips. | [AliExpress](https://www.aliexpress.com/item/1005010113271810.html) |
| M1.4 × 3 mm low-profile screws | Spare | 100 screws with 2.5 mm heads. | [AliExpress](https://www.aliexpress.com/item/1005009412452370.html) |

## Previous purchases and fallback parts

| Component | Status | Notes | Public link |
| --- | --- | --- | --- |
| TerribleFire TF1260 | Sold to Jon | I bought this A1200 accelerator from RetroPassion without a CPU. The [eBay TF1260](#spares-and-backups) is a separate card. | [RetroPassion](https://www.retropassion.co.uk/product/tf1260-amiga-a1200/) |
| Buffered 4xIDE interface | Given to Jon | A1200/A600 buffered interface with a 12 cm lead for 2½-inch IDE devices. The Tower uses the Elbox 4xEIDE’99 for its DVD-RW drive. | [AmigaKit 4XBUFFIDE](https://www.amigakit.com/a1200a600-4xide-buffered-interface-p-465.html) |
| FastIDE adaptor | Given to Jon | A1200 adaptor for the AmigaKit 4xIDE interface. | [AmigaKit 4XFASTIDE](https://www.amigakit.com/fastide-a1200-adapter-4xide-interface-p-12692.html) |
| Clockport extension | Discarded | I discarded this extension because the wires in every pair were crossed. The wedge has two separate 12 cm cables from Amiga-Shop.net. | [AmigaKit CABCLKEXT](https://www.amigakit.com/clockport-extension-cable-p-662.html) |

## Product and fit references

| Part | Machine | Notes | Link |
| --- | --- | --- | --- |
| Mediator PCI 1200 TX | [A1200 Tower](builds/a1200-tower.md) | Elbox’s TX family specifications. My Tower uses the 1200TX+ Black F. | [Elbox](https://www.elbox.com/products/mediator_pci_1200_tx.html) |
| Elbox 4xEIDE’99 | [A1200 Tower](builds/a1200-tower.md) | This buffered IDE interface runs the Tower’s DVD-RW drive. It replaced the FastATA MK-V. | [Elbox 4xEIDE’99](https://shop.elbox.com/index.php?controller=product&id_product=21&rewrite=4xeide-99-interface) |
| Elbox Spider II USB 2.0 PCI | [A1200 Tower](builds/a1200-tower.md) · [A4000D](builds/a4000d.md) | I use a Spider II in each Mediator build. Each card has four external USB ports and one internal port. | [Elbox specifications](https://www.elbox.com/products/spider_usb_20_pci.html) |
| Edimax EN-9130TXA | [A1200 Tower](builds/a1200-tower.md) | 10/100 Mbps PCI Ethernet card, part number 52-0000178-00. Fitted and working in the Tower’s third PCI slot. | [Tower PCI layout](builds/a1200-tower.md#mediator-pci-slot-layout) · [Elbox driver guide](https://www.elbox.com/mdg.html) |
| Custom 72-pin FPM SIMMs | [A4000D](builds/a4000d.md) | Four 4 MB modules provide 16 MB of motherboard Fast RAM. The Chip RAM socket uses 2 MB of an 8 MB module. All five use the 1M×16 design (Rev A7). | [SIMM design](https://github.com/HoodPaul/amiga-72pin-fpm-simm-1mx16) · [Memory test](builds/a4000d.md#first-memory-test) |
| Power distribution board | [A4000D](builds/a4000d.md) | I assembled and fitted the board with the 12 V fan output. | [12 V guide](https://github.com/HoodPaul/amiga-power-distribution/blob/main/12V-FAN/README.md) · [Optical drive mount](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a4000-power-distribution-mount) |
| NorComp 179-025-413R691 | [A4000D](builds/a4000d.md#rear-panel-fit) | Stacked DB25 connector for the RetroZen case. I’ll check the final fit when Jon returns the board. | [NorComp 179 series](https://www.norcomp.net/series/179-series-dual-port-900) |
| Metal RJ45 bezel | Zorro LAN IDE CP | Ethernet bezel used when sizing the printed spacers. | [eBay](https://www.ebay.co.uk/itm/397937168243) · [Spacers](https://github.com/HoodPaul/amiga-3d-prints/tree/main/zorro-lan-ide-cp/ethernet-bezel-spacers) |
| Immortal Joystick V2 | [A500](builds/a500.md) · [A1200 wedge](builds/a1200.md) · [A1200 Tower](builds/a1200-tower.md) | I share an Immortal joystick between the A500 and the wedge. I use the V2 self-build kit (JL-BK-R-1-1) with the Tower. The stick is on the left and the buttons are on the right. The buttons and ball top are translucent red against a black enclosure. | [A500 peripherals](builds/a500.md#parts-list) · [Tower peripherals](builds/a1200-tower.md#parts-list) |

[Shared projects](projects.md) · [Keyboard cases](projects.md#keyboard-cases)
