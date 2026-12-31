# My Amiga builds

[**Browse the website**](https://hoodpaul.github.io/amiga-builds/) · [Our hardware designs](https://hoodpaul.github.io/amiga-builds/designs.html) · [Shared hardware projects](projects.md) · [UK bills of materials](https://hoodpaul.github.io/amiga-builds/boms.html) · [Parts and suppliers](parts.md) · [My GitHub profile](https://github.com/HoodPaul)

I’m Paul. I keep build notes for six Amigas and a separate Raspberry Pi 500+ emulation setup. I record where the parts came from and what I made to get everything to fit. The A2000 EATX and A4000D have the most detailed build diaries.

## The machines

| Machine | Build notes | Website |
| --- | --- | --- |
| [Amiga 2000 EATX](builds/a2000-eatx.md) | A Fractal Design Focus G with a custom three-drive caddy, an N2630 accelerator and parts from an A500+. | [View A2000](https://hoodpaul.github.io/amiga-builds/builds/a2000-eatx.html) |
| [Amiga 4000D](builds/a4000d.md) | In progress. The Rev 2B motherboard is with Jon for a change to the stacked serial and parallel ports so they fit the black RetroZen case. I tested the BFG9060 at 50 and 100 MHz. | [View A4000D](https://hoodpaul.github.io/amiga-builds/builds/a4000d.html) |
| [Amiga 500](builds/a500.md) | My Revision 6A A500 has a black A1200.NET case, 2 MB of Chip RAM from the ACE2b and 348 MiB of Fast RAM through the PiStorm. FrameThrower provides HDMI video. | [View A500](https://hoodpaul.github.io/amiga-builds/builds/a500.html) |
| [Amiga 600](builds/a600.md) | My A600 boots from a PiStorm 600 and uses a FrameThrower 600 for HDMI. The A604n brings Chip RAM to 2 MB and carries the clock. | [View A600](https://hoodpaul.github.io/amiga-builds/builds/a600.html) |
| [Amiga 1200](builds/a1200.md) | My black A1200 wedge has a Rev 1B motherboard, a PiStorm32 Lite with an 8 GB Pi 4B and an Indivision AGA MK3 for native video. A Pi Zero 2 W provides Wi-Fi through an A314-CP clockport adaptor. | [View A1200](https://hoodpaul.github.io/amiga-builds/builds/a1200.html) |
| [Amiga 1200 Tower](builds/a1200-tower.md) | A PAL A1200 Rev 2B in a black Fractal Design Focus G with a 50 MHz Blizzard 1230-IV, 256 MB of Fast RAM and an Elbox Mediator 1200TX+ Black F with Spider II USB. I boot from an external BlueSCSI v2 and use CompactFlash as needed. | [View A1200T](https://hoodpaul.github.io/amiga-builds/builds/a1200-tower.html) |

## Emulation

[Raspberry Pi 500+](builds/emulated-amiga.md) · My UK Raspberry Pi 500+ runs [Amiga Game Selector](https://www.amigagameselector.co.uk/) 3.1 beta. I paired it with a white and red 15.6-inch Raspberry Pi Monitor and a four-port USB 3 Hub. [View the setup](https://hoodpaul.github.io/amiga-builds/builds/emulated-amiga.html)

## How I record a build

Each inventory starts with the case, motherboard, PSU and accelerator. Memory, expansion cards, video, sound, networking, storage, cooling and peripherals follow. I keep component purchases separate from installation and test results.

The [project index](projects.md) connects the N2630, BFG9060, A4092, Zorro LAN IDE CP, HDDLW, keyboard cases and printed mounts to their machines. The [parts register](parts.md) groups purchases by machine and lists [spares and backups](parts.md#spares-and-backups) separately from fitted hardware.

## Credits

I work with Jon at [JMC Electronics](https://www.jmc-electronics.co.uk/) on Amiga hardware and printed parts.

Thanks to [arymanx](https://www.amibay.com/members/arymanx.15647/) on AmiBay for the A1200 Tower’s [rear panel and baseplate](builds/a1200-tower.md#rear-panel-and-baseplate) and for sending me the 3D print files for his [5¼-inch Gotek front panel](builds/a1200-tower.md#gotek-front-panel). His fan and floppy drive power board was the basis for our [Amiga Power Distribution](https://github.com/HoodPaul/amiga-power-distribution) project. Jon fitted the Gotek pin headers so I could use the case wiring.

The linked authors and maintainers deserve credit for their own designs. I used Codex to help organise these records and build the website.

These are my hobby build notes. Check the original design, revision and safety guidance before using them on your own hardware.

[Updating the inventories and adding photographs](CONTRIBUTING.md)
