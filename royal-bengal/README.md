# Feludar Goyendagiri · Royal Bengal Rahasya

**[Download the full poster · 7,680 × 4,320 PNG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri.png)** · [Print PDF](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/pdf/Feludar-Goyendagiri.pdf) · [Source and all three editable drawings](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-source.zip)

<a href="https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri.png"><img src="output/Feludar-Goyendagiri-preview.jpg" alt="A Royal Bengal tiger’s amber eye behind the title and Feluda aiming his revolver. Jatayu in a green brocade waistcoat looks up through bronze glasses. Topshe, clean-shaven in a maroon shirt, looks left beside him."></a>

On a phone, press and hold the 8K link and choose **Download link**. If the browser displays the image, press and hold it and choose **Save image**. The smaller previews let you see the artwork without loading the print file.

## Poster editions

| Cast | 8K PNG | 4K PNG | Editable | Preview |
| --- | --- | --- | --- | --- |
| Feluda, Jatayu and Topshe | [7,680 × 4,320](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri.png) | [3,840 × 2,160](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-4K.png) | [SVG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri.svg) | [JPEG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-preview.jpg) |
| Feluda and Jatayu | [7,680 × 4,320](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-duo.png) | [3,840 × 2,160](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-duo-4K.png) | [SVG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-duo.svg) | [JPEG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-duo-preview.jpg) |
| Feluda | [7,680 × 4,320](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-solo.png) | [3,840 × 2,160](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-solo-4K.png) | [SVG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-solo.svg) | [JPEG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-solo-preview.jpg) |

The 2,160 × 2,160 portrait studies are separate renders of the original paths.

- [Feluda](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feluda-detail.png) wears the cobalt jacket, with the revolver raised.
- [Oli as Jatayu](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Jatayu-detail.png) turns his head up and to the left. The clear lenses follow the turn of his face.
- [Moin as Topshe](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Topshe-detail.png) glances towards the action. His short waves, eyebrows, lips and smooth jaw are drawn in separate groups.

The landscape PDF measures 24 × 13½ inches. The illustration is embedded losslessly at 320 ppi, with the hand-drawn lettering kept as vector outlines. All three SVGs are self-contained and open in Inkscape without fonts or linked files.

## How the drawing is organised

This is an unofficial fan illustration based on the 2025 *Royal Bengal Rahasya* poster. The supplied key art, photographs and short video were used as visual references. The source and exports contain none of the reference files. No AI image generator was used.

The drawing uses a 1,600 × 900 coordinate grid. The individual paths, lines, gradients and clips are written in JavaScript. The portrait studies use larger local grids to position the features before scaling them to the composition. The hairs, forest reflection, lettering and embroidered fabric all use vector strokes. The three embedded, single-colour ink screens come from the numerical paper textures in [paper.mjs](src/paper.mjs).

The light falls from the upper left across all three faces. The portraits share warm highlights, cool reflections along the jaw and small white catchlights. Each face has separate editable groups.

- Feluda’s brows draw together as he looks down the barrel. His lids and brows are in [portrait-eyes.mjs](src/portrait-eyes.mjs). His swept forelock, nose, closed mouth and beard are in [portrait.mjs](src/portrait.mjs).
- Warm reflected light reaches Oli’s cheek below the nearer lens. His [bronze frames](src/oli-frames.mjs) sit over the [portrait](src/oli.mjs) so the eyes can be edited independently.
- Moin’s [cheek and chin](src/moin.mjs) follow the turn of his head. The shadow narrows towards his ear. His [eyes and brows](src/moin-eyes.mjs) and [short waves](src/moin-hair.mjs) have their own drawing modules.

Open the Layers and Objects panel in Inkscape. The main drawing contains 18 layers.

| Layer | Contents |
| --- | --- |
| 01–09 | Shaded coat of the tiger, iris, forest reflection, eyelids, stripes and ivy |
| 10–12 | Feluda’s jacket, face, hand and revolver |
| 13–14 | Vines in front of the jacket |
| 14b | Topshe, behind Jatayu’s sleeve |
| 15 | Jatayu with glasses, brocade waistcoat, leather strap and watch |
| 16 | Print texture |
| 17 | Hand lettering with tiger stripes in the lower line |

The assembly order is in [poster.mjs](src/poster.mjs). The face drawings are in [portrait.mjs](src/portrait.mjs), [oli.mjs](src/oli.mjs) and [moin.mjs](src/moin.mjs). Hide layer 14b for the two-person version. Hide layer 15 as well for the solo portrait.

## Rebuild locally

The [source ZIP](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri-source.zip) contains the complete drawing code, all three layered SVGs and their previews. Each file is stored at its original size. Run the commands below from the folder containing this README.

Node.js 24 and its built-in modules are sufficient for the editable drawings. No network connection or package installation is needed to draw the SVGs.

```sh
node draw.mjs
```

For individual proofs, install Inkscape 1.4. Each command takes the subject, output name and pixel width. An optional four-number view box sets the crop.

```sh
node proof.mjs portrait:head feluda-face 1260 0 0 315 404
node proof.mjs oli jatayu-face 1028
node proof.mjs moin topshe-face 1116
node proof.mjs topshe figure 1080
node proof.mjs poster:trio cast 1440 1010 38 590 862
```

For all PNGs, previews, print output and the uncompressed source archive, use Inkscape 1.4, ImageMagick 7, Python 3.12 and pypdf 6.21.4 alongside Node.js 24.

```sh
node deliver.mjs
python3 verify.py
sha256sum -c SHA256SUMS
```

The build renders both PNG sizes directly from the vectors. Verification compares the shared layers and resources across editions, inspects the texture data, checks the RGB scanlines, reads the print page and compares each source archive member with its original. The checksums in the repository cover the published files. Different renderer versions can change antialiasing.

## Visual references

- [Hoichoi’s announcement](https://www.linkedin.com/posts/hoichoitv_boldlybangali-feludargoyendagiri-hoichoi-activity-7406944996882317312-Sfdq) and [video](https://www.youtube.com/watch?v=cIVbS-Ei7AQ) for the series and key art.
- [The Telegraph India](https://www.telegraphindia.com/entertainment/indu-3-royal-bengal-rawhoshyo-and-other-new-shows-dropping-on-hoichoi-this-year/cid/2122991) for the 2025 adaptation.
- [San Diego Zoo Wildlife Alliance](https://ielc.libguides.com/sdzg/factsheets/tiger/characteristics) and [The Ranthambhore Bagh](https://ranthambhore.com/wp-content/uploads/2025/04/The-Ranthambhore-Bagh-Bengal-Tiger.pdf#page=5) for tiger anatomy and eye colour.
