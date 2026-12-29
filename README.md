# ফেলুদা

**Prodosh C. Mitter**<br>
Private Investigator<br>
21 Rajani Sen Road, Ballygunge, Kolkata

The main poster keeps the detective’s steady gaze. The companion drawing takes its smile and slight head tilt from the portrait photographs. Both editions use the same room and pose.

## Open the drawings

Open either SVG in the `Editable` folder in Inkscape to see the 18 named layers. Each file is self-contained. The Bengali wordmark, the signature and the small serif lettering are paths and need no fonts.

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
