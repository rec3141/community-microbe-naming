# Queen Elizabeth Islands (Nunavut)

Third community site (started 2026-12-07 as `grise-fiord`, renamed `qei` the same day). The
site names no host community: the workshop may be held in Grise Fiord, Resolute or elsewhere.
Names will be built from Inuktitut words; the dialect, the word list and place names follow
the host community once it is known.

Samples: sea water, sea ice and glacier ice from the 2025 Queen Elizabeth Islands (QEI)
expedition (CCGS Amundsen, leg 4, September 2025): straits, sounds and fjords around Ellesmere,
Axel Heiberg and Bathurst Islands. The sequencing sheet lists 91 barcodes under experiment
`QEI2025` on 13 flowcells; 81 are in the marine co-assembly (`mag_marine`). There is no
QEI-only assembly. On Grex, `input_qei` holds symlinks to the 81 barcodes and
`~/scratch/tmp_claude/qei/` the analysis.

Sample metadata (`local_metadata_qei.tsv`, private): station, date, depth and sample type from
the expedition CSV, coordinates from sampletown (project `AMD_2025`). Five flowcells are re-runs
of the same libraries (confirmed by read sketches) and take their partner's row. Seven libraries
(FAZ82418/FAZ82955 barcodes 10-15, FBB06812/FAZ81064 barcode 20) have no sample record yet.
The ship's seawater line and the hot and drinking water controls are left out
(`exclude_samples`): they belong to the Amundsen site.

Microbes: 10 high-quality new species from `mag_marine` bins, each treated as a stand-alone
genome (`extra_genomes`): `scripts/hpc/bin_site_inputs.sh` cuts its files out of `mag_marine`,
`remap_genomes.sh` + `site_abund.sh` give abundance. Pictures: `img/PROMPTS.md`. Nicknames
are placeholders.

Trees and taxonomy: GTDB r232 (`~/qei_inputs/r232`; skani closest relatives in `skani.tsv`).
lorbin_115 and lorbin_083 are ANI-classified to existing r232 species codes, so GTDB-Tk gives them
no tree placement; their trees come from the r226 run. Abundance: all 709 samples mapped to the
10 genomes (`gf_remap_all/` on Grex); the QEI-only results are kept in `~/qei_inputs/site_qeionly`.

Open: the host community, its place names and spellings, the dictionary and its licence; the
seven unlabelled libraries; the sample "CDIT4 / Itivia" (14 Sep 2025, no site in the sheet),
where metabat_1213 shows a trace.

Live site: <https://cryomics.org/naming/qei/>. `env_slug`: `qei`; the API key file
`~/.qei.env` on the host is not set up yet.

## Withheld from the repo

| What | Where |
|---|---|
| Local sample metadata (station, depth, date, coordinates) | `~/qei_inputs/local_metadata_qei.tsv`; on Grex `~/scratch/tmp_claude/qei/` |
| Sequencing sheet and expedition CSV | `~/Downloads/Nanopore_Record_Master(3).xlsx`, `~/Downloads/qei2025-temp-metadata.csv` |
| Sample register (stations, depths, coordinates) | sampletown on arbutus, project `AMD_2025` |
| Analysis outputs (`inputs_dir`), profiles, all 31 cartoons | `~/qei_inputs` |
| Inuktitut dictionary | not chosen yet |
