#!/bin/bash
# Site inputs for bins of a co-assembly, each treated as a stand-alone genome (extra_genomes):
# bin_site_inputs.py cuts them out of the mag_analysis run, then ecosystem services per bin
# (ecossdb aggregate_bins.py, in the danaSeq mag_analysis container). Abundance comes after the
# mapping: site_abund.sh per bin with MAPPING_DIR=<remap_genomes.sh out>/mapping, CONTIG_PREFIX=<label>__.
#   bin_site_inputs.sh <mag_dir> <out_root> <label>=<bin.fa> ...
# CheckM2: <mag_dir>/binning/checkm2/quality_report.tsv unless CHECKM2_TSV is set.
#SBATCH --partition=genoa,genoacpu-b,genlm
#SBATCH --cpus-per-task=4
#SBATCH --mem=32G
#SBATCH --time=4:00:00
#SBATCH --job-name=bin-site-inputs
set -euo pipefail
source "${HELPERS:?export HELPERS=<repo>/scripts/hpc}/env.sh"
M=$(readlink -f "$1"); OUT=$(readlink -m "$2"); shift 2
python3 "$HELPERS/bin_site_inputs.py" "$M" "$OUT" "${CHECKM2_TSV:-$M/binning/checkm2/quality_report.tsv}" "$@"
for kv in "$@"; do
    d="$OUT/${kv%%=*}"
    apptainer exec -B "$BIND_DIR" -B "$OUT" "$MAG_SIF" bash -c "source /opt/conda/etc/profile.d/conda.sh && conda activate /opt/conda/envs/dana-mag-classify
        python3 /pipeline/ecossdb/bin/aggregate_bins.py --catalog '$d/es_catalog.tsv' --contig2bin '$d/contig2bin.tsv' --output '$d/es_per_mag.tsv'"
done
ls -la "$OUT"/*
