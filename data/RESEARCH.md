# Drawing catalog research

The [catalog index](research-catalog.js) adds 888 selectable terms. The 468 entries in **Rays & light** are also in **Particles**, so the total counts them once. The other 420 cover particles, quasiparticles, collective excitations, fields, theoretical objects and related models.

Search in **Create → Drawing → Particles** or **All**. Selecting an entry shows a description. Entries with a direct reference also show a **Source** link. The lists below include additional references grouped beside the terms they support.

## How to interpret the entries

- A research name can refer to a model, a whole class, a wave pattern or a historical claim. Check the category and description for context.
- Symbols are PrivChem drawing abbreviations. The editor keeps the same identifier when a spelling variant or plural is imported.
- A named signal may cover many wavelengths. Only entries with a defined preset populate the wavelength controls.
- The names were collected by screening [arXiv titles](https://huggingface.co/datasets/yusuke1997/arxiv-id-title) and [arXiv metadata](https://huggingface.co/datasets/librarian-bots/arxiv-metadata-snapshot), then checking candidates against the scientific literature and historical sources. The two searches overlap. The title scan covered 2,963,163 records and the physics-related title and abstract scan covered 1,623,154. Both included a search for terms ending in *-on* or *-ons*. Targeted searches covered other light and radiation terms.
- This search can miss names found only inside papers, older sources without searchable text, regional terminology and recent proposals. A paper using a term establishes usage. Experimental confirmation is a separate question.

## Particles and related terms

- [Classes and systems](particle-classes.js), [historical and hypothetical particles](particle-proposals.js), [additional proposals](proposed-states.js) and [fields and gravity](fields-gravity.js)
- [Electronic excitations](electronic-excitations.js), [spin excitations](spin-excitations.js), [collective states](collective-states.js) and [matter excitations](matter-states.js)
- [Quantum states](quantum-states.js), [plasma and nonlinear waves](wave-states.js) and [terms found in abstracts](abstract-states.js)

## Rays and light

- [Historical radiation](historical-radiation.js), [rare rays and proposed signals](rare-rays.js) and [atmospheric light](sky-light.js)
- [Structured light](beam-light.js), [optical quasiparticles and pulses](rare-light.js) and [nonlinear optics](wave-states.js)
- [Spectral lines](spectral-light.js), [luminescence and emission lines](line-light.js) and [astronomical and natural radio signals](space-radiation.js)

The [catalog checks](../tests/rays.mjs) test names, symbols, aliases, categories and existing drawings. The [name import checks](../tests/naming-worker.mjs) parse all 888 additions.
