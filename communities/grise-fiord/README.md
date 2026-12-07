# Grise Fiord (Nunavut)

Third community site (started 2026-12-07), built from the template. The workshop is
tentatively planned for Grise Fiord. Names will be built from Inuktitut words in the North
Baffin dialect (North Qikiqtaaluk, Qikiqtaaluk uannangani).

Samples: sea water from the 2025 Queen Elizabeth Islands (QEI) expedition (Amundsen, leg 4,
September 2025): straits, sounds and fjords around Ellesmere, Axel Heiberg and Bathurst Islands.
The sequencing sheet lists 91 barcodes under experiment `QEI2025` on 13 flowcells. 81 of them
are in the marine co-assembly (`input_marine`). The other 10 (FAZ09920 barcode04, FAZ81064
barcode20, FAZ82285 barcode24, FAZ82374 barcodes 19, 20 and 23, FAZ82915 barcodes 19, 20 and
23, FBB06812 barcode20) are not. Candidates come from the marine co-assembly (`mag_marine`),
where the QEI samples are 81 of 276. There is no QEI-only assembly: genomes that need
upgrading will be reassembled from a few targeted samples. On Grex, `input_qei` holds symlinks
to the 81 barcodes.

Open questions:
- Barcode → sample: the sheet's `sample_name` is `#N/A` for every QEI2025 barcode. Station,
  depth, date and coordinates are in sampletown (project `AMD_2025`, 130 samples at Queen
  Elizabeth Islands sites) and in the Genohub table, but nothing links them to the nanopore
  barcodes yet. Until then every QEI2025 barcode counts as one local station, `QEI`.
- Place name, spellings, the dictionary and its licence: not decided yet.

Live site: <https://cryomics.org/naming/grise-fiord/> (placeholder: no microbes yet). `env_slug`:
`grise-fiord`; the API key file `~/.grise-fiord.env` on the host is not set up yet.

## Withheld from the repo

| What | Where |
|---|---|
| Local sample metadata (provisional: flowcell, barcode, `QEI`) | `~/grise-fiord_inputs/local_metadata_qei.tsv`; on Grex `~/scratch/tmp_claude/qei/` |
| Sequencing sheet | `~/Downloads/Nanopore_Record_Master(3).xlsx` |
| Sample register (stations, depths, coordinates) | sampletown on arbutus, project `AMD_2025` |
| Analysis outputs (`inputs_dir`) | `~/grise-fiord_inputs` |
| Inuktitut dictionary | not chosen yet |
