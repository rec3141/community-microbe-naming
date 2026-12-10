# CCGS Amundsen

Fourth site (started 2026-12-07): bacteria from the research icebreaker's own water during the
2025 Queen Elizabeth Islands expedition, for the ship's crew to name with English or French words
plus Latin and Greek roots. `env_slug`: `amundsen`.

Samples (see `communities/qei/README.md` for the expedition):
- underway flow-through seawater (FT stations, 7 m intake, 5–9 Sep 2025);
- ship water controls: hot water (FAZ09920 barcode04, 7 Sep) and drinking water (FAZ82374
  barcode23, 17 Sep; FAZ82915 barcode23 is probably the same library). Tap water was collected
  (15 Sep) but has no barcode.

Why a separate site: 14 of the 31 high-quality new species ranked for the QEI site are found
(site detection rule) in the flow-through samples and in no sea-water or ice sample from the
same trip, and in neither tap, so they probably live in the ship's seawater line.

Microbes: those 14, each a stand-alone genome (`extra_genomes`) cut out of `mag_marine` by
`scripts/hpc/bin_site_inputs.sh`. The five binette bins have no row in `mag_marine`'s
`module_completeness.tsv`; their `modules.json` comes from danaSeq's
`kegg_module_completeness.py` run on their annotation. Trees and taxonomy: GTDB r232
(`~/qei_inputs/r232`). Abundance so far from the QEI mapping (`remap/`); the all-sample
mapping (`am_remap_all/`) will add the regional comparison. Display order follows the
home-page circle. Nicknames are placeholders for the crew to replace; the three
Patescibacteria sit with the dumpster divers for now. Genomes from the control-water
MAG run (`mag-amundsen-controls`) can join once it finishes.

Live site: <https://cryomics.org/naming/amundsen/> (placeholder until the next deploy).

## Withheld from the repo

| What | Where |
|---|---|
| Sample metadata | `~/Downloads/qei2025-temp-metadata.csv`; `~/amundsen_inputs/` |
| Sequencing sheet | `~/Downloads/Nanopore_Record_Master(3).xlsx` |
| Analysis outputs (`inputs_dir`), metadata `local_metadata_amundsen.tsv` | `~/amundsen_inputs` |
