#!/usr/bin/env bash
# Run after node deliver.mjs to collect the editable editions and drawing sources.
set -euo pipefail
bundle=output/Feluda-source.zip
folder=proofs/pack/Feluda
mkdir -p "$folder"/{drawing,Editable}
cp README.md draw.mjs deliver.mjs proof.mjs print.py verify.py "$folder/"
cp drawing/*.mjs "$folder/drawing/"
cp output/Feluda.svg proofs/Feluda-smile.svg "$folder/Editable/"
(
 cd proofs/pack
 zip -q -X -9 -r ../../output/Feluda-source.zip Feluda
)
unzip -tqq "$bundle"
