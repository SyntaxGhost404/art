# ফেলুদা · Feluda

**[Feludar Goyendagiri · Royal Bengal Rahasya](royal-bengal/)** · [Download the three-person poster in 8K](https://raw.githubusercontent.com/SyntaxGhost404/art/main/royal-bengal/output/Feludar-Goyendagiri.png)

## Feluda by lamplight

**Prodosh C. Mitter**<br>
Private Investigator<br>
21 Rajani Sen Road, Ballygunge, Kolkata

**[Download the full-resolution poster · 5,406 × 7,680 PNG · 35.5 MB](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda.png)**

On a phone, press and hold the link and choose **Download link**. If the image opens in your browser, press and hold the image and choose **Save image** or **Download image**.

<a href="https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda.png"><img src="output/Feluda-preview.jpg" width="400" alt="Feluda in an olive shawl, seated beside a reading lamp with smoke curling above his hand"></a>

The main poster keeps the detective’s steady gaze. The companion drawing takes its smile and slight head tilt from the portrait photographs. Both editions use the same room and pose.

## Original files

| Artwork | Download |
| --- | --- |
| Main poster | [5,406 × 7,680 PNG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda.png) · [Layered SVG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda.svg) |
| Smiling portrait | [3,604 × 5,120 PNG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda-smile.png) · [Layered SVG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/proofs/Feluda-smile.svg) |
| Portrait detail | [2,160 × 2,160 PNG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda-detail.png) · [SVG detail](https://raw.githubusercontent.com/SyntaxGhost404/art/main/proofs/detail.svg) |
| Print edition | [A3 PDF with vector lettering](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/pdf/Feluda-A3.pdf) |
| Preview | [1,802 × 2,560 JPEG](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda-preview.jpg) |
| Both editable editions with drawing code | [Original source package](https://raw.githubusercontent.com/SyntaxGhost404/art/main/output/Feluda-source.zip) |

The [output folder](output/) holds the original exports. The [proofs folder](proofs/) preserves the studies, alternative drafts, source snapshots and print layers. To verify the original downloads on Linux, run `sha256sum -c SHA256SUMS` from the repository root.

## Open the drawings

Open the main or smiling poster SVG in Inkscape to see the 18 named layers. Both are also in the source package’s `Editable` folder. Each file is self-contained. The Bengali wordmark, the signature and the small serif lettering are paths and need no fonts.

- Layer 13 holds the portrait. Its groups separate the hair, face, eyes, moustache, beard, nose, mouth and ears.
- Layer 14 holds the rising smoke.
- Hide layers 15 and 16 for a clean print without creases and grain.
- Layers 17 and 18 hold the title, signature and address.

The drawing uses a 901 × 1280 coordinate grid. The high-resolution PNG preserves those proportions. The A3 layout extends the outer gold border by about 0.68 mm on each side so the figure keeps the same proportions.

## How it was made

The supplied poster and four photographs served as visual references. The outdoor portrait guided the spacing of the features. The café and rooftop views helped define the hair, cheek and beard in profile. The indoor group photo helped with the smile. The portrait was drawn on a larger grid with the eyes as a horizontal guide before positioning it above the shawl.

The room, clothing, hands, face and lettering were constructed from individual paths, translucent planes of colour and gradients. Short strokes follow the direction of the hair. Crossed bands form the chair weave. The two embedded monochrome textures start as arrays of numbers in `drawing/paper.mjs`. The code uses a fixed seed to reproduce the paper grain. Neither SVG embeds any part of the supplied photographs or poster. No AI image generation was used.

## Rebuild

The source uses Node.js 24 built-ins. No package installation or network connection is needed for the SVG drawing. Run these commands from the folder containing this file.

```sh
node draw.mjs
```

This writes the main SVG under `output` and the smiling edition and portrait detail under `proofs`. The source modules in `drawing` correspond to the subjects they draw. The scene order and final colour adjustments are in `drawing/poster.mjs`.

For the complete PNG, JPEG and print exports, the environment also needs Inkscape 1.4, ImageMagick 7, and Python 3 with ReportLab and pypdf. The export uses Inkscape to render the illustration and keeps the lettering as vector outlines in the PDF.

```sh
node deliver.mjs
python3 verify.py
```

Individual working proofs can be rendered with `node proof.mjs portrait 900`, `node proof.mjs portrait 900 smile`, `node proof.mjs lamp 600`, or `node proof.mjs figure 900`.
