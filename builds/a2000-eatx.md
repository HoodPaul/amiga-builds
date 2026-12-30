---
---

# Amiga 2000 EATX

I wanted an A2000 with room for full-size expansion cards, a real floppy drive and a Gotek. The Fractal Design Focus G gave me the space, but I had to make a new drive caddy and support the edge of the motherboard.

## Parts list

**UK bills of materials** · [EATX Rev 3.1](https://hoodpaul.github.io/amiga-builds/boms.html#a2000-eatx-31) · [N2630](https://hoodpaul.github.io/amiga-builds/boms.html#n2630-410b) · [Bluster Rev C](https://hoodpaul.github.io/amiga-builds/boms.html#bluster-c)

The board and expansion cards are at different stages. **Parts ready** means the parts list is covered. **Planned** specifications still need checking on the finished machine.

| Part | Specification | Status | Source |
| --- | --- | --- | --- |
| Case | Black Fractal Design Focus G (FD-CA-FOCUS-BK-W). Original 5¼-inch cage removed and one clearance cut made. | Modified | [Amazon UK](https://www.amazon.co.uk/dp/B06XQ5JSRR) · [Fractal Design](https://www.fractal-design.com/products/cases/focus/focus-g/black/) |
| Rear I/O plates | I bought two stainless steel backplates. I fitted one to the Focus G and the connector cut-outs line up. | One fitted | [Ordyne on AmiBay](https://www.amibay.com/threads/a2000-eatx-io-back-plates-metal.2462107/) |
| Motherboard | Amiga 2000 EATX, Rev 3.1 build plan. Nine mounting holes line up with the tray. | PCB ordered | [Board project](https://github.com/jasonsbeer/Amiga-2000-EATX) |
| Real-time clock | RTC62423A in an SOP-24 package. | Bought | [AliExpress](https://www.aliexpress.com/item/1005010646086840.html) |
| PSU | Corsair SF450, 450 W SFX, 80 PLUS Gold, with an SFX-to-ATX bracket. | On hand | [eBay listing](https://www.ebay.co.uk/itm/267565148163) |
| ATX extension | 50 cm, 24-pin to 20+4-pin. | Bought | [AliExpress](https://www.aliexpress.com/item/1005012037866509.html) |
| Peripheral power cable | I confirmed that this four-pin lead, listed for the Corsair CX750M, is compatible with my SF450. | Bought | [eBay listing](https://www.ebay.co.uk/itm/177307759076) |
| Accelerator | Amiga N2630, version B, with a 50 MHz 68030 and a socketed MC68882RC50A FPU in PGA68. | Planned | [N2630](https://github.com/jasonsbeer/Amiga-N2630) |
| N2630 components | Motorola MC68030RC50C and MC68882RC50A, both rated at 50 MHz, plus XC95144XL CPLDs. | Bought | [Processor](https://www.aliexpress.com/item/1005009683727541.html) · [FPU](https://www.aliexpress.com/item/1005006842008830.html) · [Board parts](../parts.md#board-parts) |
| Chip RAM | 2 MB target with an 8375 Agnus. | Agnus ordered | [eBay listing](https://www.ebay.co.uk/itm/800944263761) |
| Fast RAM | 256 MB target on the N2630. | Planned | [CPU card](https://github.com/jasonsbeer/Amiga-N2630) |
| Custom chips | A500+ donor parts and separately sourced chips including Gary, Paula and two CIAs. I’ll use the Indivision ECS V4 in place of the standard Denise. | Sourcing | Donor hardware |
| Bus controller | Bluster Rev C replacement for the A2000 Buster. | Parts ready | [Bluster](https://github.com/LIV2/Bluster) |
| Expansion | Zorro slots and ISA connectors. The ISA section is included in the parts list. | Planned | [EATX project](https://github.com/jasonsbeer/Amiga-2000-EATX) |
| Native video | Indivision ECS V4 (OCS/ECS) for native Amiga video. | Shipped | [iComp shop](https://shop.icomp.de/en/shop/product/Flickerfixer_Scandoubler.html?flifi_type=OCS_ECS) · [Manual](https://wiki.icomp.de/wiki/Indivision_ECS_V4) |
| HDMI option | Optional Rev 8 RGBtoHDMI with a Raspberry Pi Zero. It sends Paula stereo audio to AmiGUS separately from the HDMI video. | Rev 8 untested | [Video board](https://github.com/HoodPaul/amiga-2000-3000-rgb-to-hdmi) |
| Backup HDMI adaptor | RGB2HDMI DX for the A2000 in case our Rev 8 board isn’t ready in time. | Fallback | [eBay listing](https://www.ebay.co.uk/itm/167413312630) |
| RTG graphics | GBAPII++ with a Cirrus Logic CL-GD5434, black PCB, ENIG finish and mounting bracket. | Bought on AmiBay | [Project](https://gitlab.com/MHeinrichs/A500-GraKa) |
| VGA sockets | Right-angle 15-pin female sockets. | Bought | [AliExpress](https://www.aliexpress.com/item/1005005950949521.html) |
| Sound | AmiGUS sound card. | Planned | [AmiGUS](https://github.com/necronomfive/AmiGUS-pub) |
| Audio adaptor | 3.5 mm stereo to twin RCA, option C. | Bought | [AliExpress](https://www.aliexpress.com/item/1005006843496413.html) |
| Networking and IDE | Zorro LAN IDE CP with Ethernet, IDE and a clock port. | Installation planned | [Zorro LAN IDE CP](https://gitlab.com/MHeinrichs/Zorro-LAN-IDE) |
| IDE controller | The Individual Computers Buddha Zorro card is my first choice. I ordered the RIPPLE IDE from RetroZen as an alternative. | Buddha preferred | [Buddha](https://www.ebay.co.uk/itm/920070933371) · [RetroZen board](https://retrozen.pl/en_US/p/RIPPLE-IDE-GOLD-CONTROLLER/678) · [Controller notes](../projects.md#networking-storage-and-drives) |
| Optical drive | LG / HL-DT-ST GT80N, 12.7 mm slimline SATA CD/DVD drive, in the top bay. | Caddy reference | [Drive caddy](https://github.com/HoodPaul/amiga-3d-prints/tree/main/drive-caddy-2000-eatx) |
| Optical drive adaptor | Chenyang CY-SA-101 bidirectional IDE (PATA) to SATA converter for the slimline CD/DVD drive. | Bought | [Amazon UK](https://www.amazon.co.uk/dp/B07MC2TMR4) |
| Optical drive lead | 50 cm slimline SATA (7+6) to SATA data and Molex power. | Ordered | [AliExpress](https://www.aliexpress.com/item/1005006577742973.html) |
| Floppy drive | Samsung SFD-321B 3½-inch drive in the middle bay. | Planned | [Drive caddy](https://github.com/HoodPaul/amiga-3d-prints/tree/main/drive-caddy-2000-eatx) |
| Floppy emulator | Gotek with FlashFloppy, display and rotary encoder in the lower bay. | Planned | [FlashFloppy](https://github.com/keirf/flashfloppy) |
| Floppy ribbon cable | AmigaKit CABFDD260, 60 cm, for two drives. | Allocated | [AmigaKit](https://www.amigakit.com/a2000-a4000-dual-floppy-drive-cable-60cm-length-p-647.html) |
| Floppy power cable | One two-way power lead for the drive bays. | Allocated | [Power leads](../parts.md#project-components) |
| Floppy adaptor | HDDLW Rev 1 high-density adaptor. Drive compatibility still to check. | Parts ready | [HDDLW](https://github.com/schlae/amiga-hddlw) |
| Cooling and power | Retain the front fans. A printed bar carries the distribution PCB across two unused mounting points 126 mm apart. | Mount designed | [PCB](https://github.com/HoodPaul/amiga-power-distribution) · [Bar](https://github.com/HoodPaul/amiga-3d-prints/tree/main/amiga-a2000-eatx-power-distribution-mount) |
| Keyboard | Shared black 3D-printed keyboard with a Mitsumi A500/A500+ mechanism, green LED and ZonKEY 6570 controller. | Working on the A4000D | [Mitsumi keyboard](https://www.ebay.co.uk/itm/800075330488) · [Shared keyboard](#shared-keyboard) |
| Keycaps | Black UK set for the shared A2000 EATX and A4000D keyboard. | Fitted | [A1200.NET](https://www.a1200.net/shop/amiga-keycaps-black/) |
| Keyboard adaptor | 5-pin DIN male to 6-pin mini-DIN female adaptor for the A2000 EATX keyboard socket. | Bought | [DIN adaptor](https://www.ebay.co.uk/itm/178306276619) |
| Shared keyboard cable | 3 m male-to-male PS/2 lead for the A2000 EATX and A4000D keyboard. | Bought | [AliExpress](https://www.aliexpress.com/item/1005005860866697.html) · [Keyboard parts](../parts.md#keyboard-parts) |
| PS/2 keyboard adaptor | PC keyboard adaptor sold for the Amiga 1500. I plan to use the shared keyboard instead. | Likely to remain unused | [eBay listing](https://www.ebay.co.uk/itm/146384808545) |
| Keyboard controller | ZonKEY 6570 in the shared keyboard. The A500 has its own ZonKEY controller. | Fitted | [ZonKEY](https://www.ebay.co.uk/itm/235736884759) |
| Keyboard feet | Black 3M rubber feet, 12 × 4 mm, for the shared keyboard. | Bought | [Feet](https://www.ebay.co.uk/itm/394861449648?var=663426583256) |
| ROM and software | Kickstart 2.04 ordered. Installed ROM, Workbench and driver versions to follow. | ROM ordered | Build notes |

## Case and drive fit

I fitted one of Ordyne’s stainless steel I/O plates in the Focus G. The rear connector cut-outs line up.

Three points along the overhanging edge need extra support. I made printed feet for the gap and kept the standard mounting height so the rear connectors and expansion cards would still line up.

The [two-piece drive caddy](https://github.com/HoodPaul/amiga-3d-prints/tree/main/drive-caddy-2000-eatx) uses outer frame V0.10 and inner carrier V0.9d. I’ll use the middle bay for the Samsung floppy drive and the lower bay for the Gotek, with the slim optical drive above both. The removable carrier lets me change the lower drive without remaking the front of the case.

<figure class="diary-photo" style="max-width: 714px">
  <a href="../photos/diary/a2000-eatx-drive-carrier-draft.png"><img src="../photos/diary/a2000-eatx-drive-carrier-draft.png" alt="Draft 3D-printed carrier in the Focus G front panel with a slim DVD drive at the top, a floppy drive in the middle and a Gotek fascia below" width="714" height="476" loading="lazy"></a>
  <figcaption>I used this draft print to check how the DVD drive, floppy drive and Gotek fascia lined up with the Focus G front panel. <a href="../photos/diary/a2000-eatx-drive-carrier-draft.png">View full size</a></figcaption>
</figure>

## Shared keyboard

I built one [external keyboard](a4000d.md#shared-keyboard) for the A2000 EATX and A4000D. It uses a Mitsumi A500/A500+ mechanism in a printed case. I gave the case a light coat of textured black spray paint to even out the finish.

<div class="keyboard-photos">
  <figure class="diary-photo">
    <a href="../photos/diary/amiga-keyboard-textured-case.jpg"><img src="../photos/diary/amiga-keyboard-textured-case.jpg" alt="Empty black 3D-printed keyboard case with the textured finish visible across the ribbed top panel" width="1800" height="990" loading="lazy"></a>
    <figcaption>The textured black finish on the printed case. <a href="../photos/diary/amiga-keyboard-textured-case.jpg">View full size</a></figcaption>
  </figure>
  <figure class="diary-photo">
    <a href="../photos/diary/amiga-keyboard-assembled.jpg"><img src="../photos/diary/amiga-keyboard-assembled.jpg" alt="Assembled black Amiga keyboard with UK keycaps, separate cursor keys and numeric keypad" width="2000" height="1100" loading="lazy"></a>
    <figcaption>The Mitsumi mechanism fitted with black UK keycaps. <a href="../photos/diary/amiga-keyboard-assembled.jpg">View full size</a></figcaption>
  </figure>
</div>

For the [conversion](../projects.md#keyboard-cases) I used the correct cable pinout and lifted one leg of a transistor on the keyboard PCB. Jan Beta shows the [cable adaptor at 15:20](https://www.youtube.com/watch?v=57I-TQW23pg&t=920s) and the [transistor at 26:37](https://www.youtube.com/watch?v=57I-TQW23pg&t=1597s). The keyboard and cable work on my A4000D. I bought a [5-pin DIN to 6-pin mini-DIN adaptor](https://www.ebay.co.uk/itm/178306276619) for the A2000 EATX.

## Build diary

- **November 2026** · Ordered the EATX PCB and started collecting parts for the N2630 and Bluster boards.
- **17 November 2026** · I asked Ordyne for two stainless steel I/O backplates on AmiBay. I confirmed receipt on 23 November. Ordyne pointed out that alternative connectors may not line up with the cut-outs, which match the parts specified in the A2000 EATX bill of materials.
- **18 November 2026** · I bought a Ratte Monitor Switch with cables from shaman on AmiBay. The seller posted it on 19 November and it arrived on 26 November. I’m keeping it as a [spare](../parts.md#spares-and-backups).
- **December 2026** · Trial-fitted the motherboard in the Focus G and printed successive [drive carriers](#case-and-drive-fit) to check the hole positions.
- **23 December 2026** · Published the drive caddy and power distribution mount.
- **29 December 2026** · Matched the SF450 power supply to its original listing. I also recorded the Mitsumi keyboard and DIN adaptor for the [shared A4000D keyboard](a4000d.md#shared-keyboard).
  - I bought a CY-SA-101 converter for the slimline SATA optical drive in the top bay.
  - I ordered the 50 cm slimline SATA lead for the top bay and bought a 50 cm ATX extension. I’ve listed the N2630 components and the separate GBAPII++ chips under [board parts](../parts.md#board-parts).
  - I confirmed the fit of the stainless steel backplate and checked that my four-pin peripheral lead is compatible with the SF450.
  - The Buddha is my first choice for IDE. I also ordered a RIPPLE IDE from RetroZen.
  - iComp shipped the Indivision ECS V4. I’ll use it in place of the standard Denise for native video, alongside the GBAPII++ for RTG graphics. Our Rev 8 RGBtoHDMI board with a separate Paula audio feed is optional. I have the RGB2HDMI DX as a fallback.
  - I set aside a 60 cm dual-drive ribbon cable and a separate two-way floppy power lead for the Samsung floppy drive and Gotek.
- **30 December 2026** · I bought the Focus G I modified for this build from Amazon UK. I kept the one I bought on eBay as a [spare](../parts.md#spares-and-backups).

## Still to check

Check the motherboard supports with the cards installed, measure the Ethernet ribbon route and check the HDDLW adaptor with the Samsung floppy drive. Test native video and RTG graphics, plus the Rev 8 RGBtoHDMI board if I use it.

[Shared projects](../projects.md) · [Parts and suppliers](../parts.md#a2000-eatx-purchases) · [Amiga 4000D](a4000d.md)
