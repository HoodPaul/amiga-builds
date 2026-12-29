# Maintaining the build records

## Update one machine

Edit its Markdown file in [builds](builds). Start with the case, motherboard, PSU and accelerator, then work down the table in order. Split a row when two parts have different sources or test results. Put detailed changes in a dated diary entry.

Keep an exact public item link when known. Record whether a part is planned, ordered, on hand, fitted or tested. Mark uncertain values as approximate. Keep order numbers, invoices, personal details, private repository URLs and signed links out of this public repository.

[Projects](projects.md) connects boards to builds. [Parts and suppliers](parts.md) holds original listings separately from alternative or reference links. The home page summaries live in [_data/machines.json](_data/machines.json).

## Add photographs

Upload JPG, JPEG, PNG or WebP files into [photos](photos). Use a filename from the table for the first picture, then use `-02`, `-03` and so on. The website displays the first as the cover and lists all of them on that machine’s page. A click opens the full image. The diagrams remain in use until a photograph is available.

| Machine | First file |
| --- | --- |
| Amiga 2000 EATX | `photos/a2000-eatx-01.jpg` |
| Amiga 4000D | `photos/a4000d-01.jpg` |
| Amiga 500 | `photos/a500-01.jpg` |
| Amiga 600 | `photos/a600-01.jpg` |
| Amiga 1200 | `photos/a1200-01.jpg` |
| Amiga 1200 Tower | `photos/a1200-tower-01.jpg` |
| Raspberry Pi 500+ | `photos/emulated-amiga-01.jpg` |

Use the exact lowercase prefix. The number is part of the name, so the two A1200 builds stay separate. Remove location metadata, personal labels and serial numbers from photographs before sharing.

To add a caption, put a filename and plain text in [_data/captions.json](_data/captions.json), for example `{"a4000d-01.jpg":"Rear view with the USB mount fitted"}`. Captions also provide the image descriptions. To display a photo in the GitHub Markdown view too, link to it from the relevant build file with `[Rear view](../photos/a4000d-01.jpg)`.

## Publishing

GitHub Pages builds the website from the root of `main` using Jekyll. The Markdown tables are the source for both GitHub and the website. Edit the source files and review the [Pages deployment](https://github.com/HoodPaul/amiga-builds/actions) after committing. No generated HTML needs committing. Check the affected machine and its links on the published site.

For a local build with the GitHub Pages dependencies installed, run `bundle exec jekyll serve` in a checkout after `bundle install`. The site is under `/amiga-builds/`.

## Bills of materials

Keep one UTF-8 CSV in `boms/` per board revision and configuration. Use the existing column order. Add a matching entry to `_data/boms.json` with a unique ID equal to the CSV filename without its extension. The website reads the CSV directly. The file covers one assembly and the quantity column counts pieces, including individual pins where indicated. Use zero for deliberately omitted positions.

Only use `Listed` and `Yes` together for parts with a checked manufacturer number, supplier and exact order code. A supplier file groups these rows by stock code, then multiplies by the selected board count. Keep unconfirmed substitutions, alternative footprints, donor parts, optional extras and unresolved discrepancies out of these files. Add the reason to the notes. A manufactured board or placed order does not establish successful testing.

Record the unit price in GBP excluding VAT with the date or review date and quantity break where known. Leave unpriced fields blank. Remove personal details, order references and tracking links. Check both direct CSV downloads and supplier quantities after publishing.
