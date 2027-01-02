# Maintaining the build records

## Update one machine

Edit its Markdown file in [builds](builds). Start with the case, motherboard, PSU and accelerator, then work down the table in order. Split a row when two parts have different sources or test results. Put detailed changes in a dated diary entry.

Keep an exact public item link when known. Record whether a part is planned, ordered, on hand, fitted or tested. Mark uncertain values as approximate. Keep order numbers, invoices, personal details, private repository URLs and signed links out of this public repository.

[Projects](projects.md) connects boards to builds. [Parts and suppliers](parts.md) holds original listings separately from alternative or reference links. The home page summaries live in [_data/machines.json](_data/machines.json).

## Our hardware designs

[Refresh hardware designs](https://github.com/HoodPaul/amiga-builds/actions/workflows/hardware-designs.yml) checks the public HoodPaul repositories at 00:37, 06:37, 12:37 and 18:37 UTC. It also runs on relevant pushes to `main`. GitHub can delay scheduled jobs. To refresh immediately, select **Run workflow** on `main`. A manual run also requests a fresh Pages build if the index already matches.

Use an `amiga-` name or add the `amiga` topic to a public repository. As on the profile, names such as `my-amiga-board`, topics such as `amiga-4000` and `commodore-amiga`, and public forks also qualify. The profile and build website exclude themselves. Only mark a project public when it is ready to share.

New repositories appear under **More Amiga projects** on [Our hardware designs](https://hoodpaul.github.io/amiga-builds/designs.html). A short README heading sets the title. The About description supplies the summary. Use `profile.png`, `profile.jpg` or `profile.webp` in the root or `docs/` (up to 8 MB) for a specific image. Otherwise the script looks for a local README picture, a preview file or GitHub’s repository preview. It does not infer test results or authorship.

Keep the featured cards in [designs.json](_data/designs.json). To feature a discovered project, follow an existing card and set `githubId` to the numeric repository ID (also the number in its generated `github-…` entry). The next run matches by ID, preserves your text, credits, status and images, and removes the automatic duplicate. A rename keeps the same ID. A repository that leaves public view disappears from the gallery on the next successful refresh. This does not delete existing public files or Git history.

The workflow generates `_data/github_designs.json`. Do not edit it by hand. It uses the repository’s built-in token to commit changes and [request a Pages build](https://docs.github.com/en/rest/pages/pages#request-a-github-pages-build). Failed lookups leave the previous index in place. To test locally with Node.js 22 or newer, run `node --test .github/designs/refresh.test.cjs`. If [scheduled workflows pause after 60 days of inactivity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), use **Enable workflow** in Actions.

### Individual 3D prints

The same refresh checks [amiga-3d-prints](https://github.com/HoodPaul/amiga-3d-prints). Give each project its own folder and add its model files. STL, 3MF, STEP/STP, OpenSCAD, OBJ, Fusion F3D and FreeCAD FCStd files count. A top-level project can start with just a model. Give nested projects their own `README.md`, as in `zorro-lan-ide-cp/ethernet-bezel-spacers/`. Keep variants and supporting files in that folder or subfolders such as `stl/` and `source/`. Each project gets one card. Removing its last model removes the card on the next successful refresh.

Add a short heading, one introductory paragraph and a local `Preview.png`, `Preview.jpg` or `Preview.webp` (up to 8 MB). A local illustration in the project README also works. Without a picture the card still links to the project. The main README table supplies short names, descriptions and ordering when available. Other folders follow automatically. Optional labels, fitting notes and photo links in `collection.details` in [designs.json](_data/designs.json) take priority. The site uses its local 14 mm spacer render only for the matching STL revision and only when there is no project image.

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

For BOMs with a choice of suppliers, set `supplierChoice` to `true` in the catalogue. Keep the default fitted row as `Listed` and `Yes`. Give its alternative the same reference, zero quantity, `Alternative supplier` and `No`. Use one alternative per reference and the same supplier pair across the board. The selector moves the fitted quantity between suppliers without changing the full CSV. Test both exports. Mark optional spares `Optional`, zero and `No`. These stay out of every supplier download.

Record the unit price in GBP excluding VAT with the date or review date and quantity break where known. Leave unpriced fields blank. Remove personal details, order references and tracking links. Check both direct CSV downloads and supplier quantities after publishing.
