# Rosetta · Natural Language Readout of Vision Specialists

Zirui Zhang<sup>1,2</sup> · Chengzhi Mao<sup>1</sup> · Wen-Sheng Chu<sup>2</sup> · Yaojie Liu<sup>2</sup> · Ahmed Abdelkader<sup>2</sup>

<sup>1</sup> Rutgers University &emsp; <sup>2</sup> Google

[Project page](https://rosetta-nlr.github.io/) · [Paper (PDF)](Rosetta.pdf) · Code (coming soon) · Model on Hugging Face (coming soon)

Rosetta translates a frozen vision specialist’s activations into tokens that a frozen vision-language model can read. Explore six interactive image pairs, feature readouts on FunnyBirds and NIH ChestX-ray14, and all twelve benchmark configurations.

![Original lizard](examples/inat_rn50_0053-control.jpg)
![Edited lizard](examples/inat_rn50_0053-target.jpg)

## Maintaining the site

The page is static. Open index.html locally or serve this folder over HTTP. The GitHub Pages source is the root of main. Keep this repository free of training data, archives, and credentials.

- Edit the author block, links and citation in index.html. Update the corresponding links here.
- Replace Rosetta.pdf after recompiling the paper.
- data.js contains iNaturalist sample IDs, measured probabilities, output excerpts and Table 1 values. app.js renders the galleries and results.
- The examples folder contains only selected files from infer_candidates.zip. Filenames preserve the IDs from the dataset and specialist metadata. Each state was queried separately. Selected examples illustrate successes and should not be used to calculate performance.
