#!/usr/bin/env python3
"""Site inputs for bins of a co-assembly, treated like stand-alone genomes (extra_genomes in
build_config.json): the same files genome_site_inputs.py writes, but cut out of the co-assembly's
danaSeq mag_analysis run by each bin's contigs. Each large table is read once for all bins.

    bin_site_inputs.py <mag_dir> <out_root> <checkm2 quality_report.tsv> <label>=<bin.fa> ...

Writes <out_root>/<label>/: <label>.fa <label>.tsv rrna_genes.tsv trna_genes.tsv
antismash_summary.tsv dnaA.tsv es_catalog.tsv contig2bin.tsv meta.json modules.json.
Contigs are renamed <label>_<contig>, as in genome_site_inputs.py. Then run aggregate_bins.py
(ecosystem services) and site_abund.sh per bin; bin_site_inputs.sh does both.
The bin's own row of the run's module_completeness.tsv gives modules.json.
Python 3.6 compatible (Grex login nodes).
"""
import csv, json, os, sys

M, root, cm_path = sys.argv[1], sys.argv[2], sys.argv[3]
specs = [a.split("=", 1) for a in sys.argv[4:]]
csv.field_size_limit(sys.maxsize)

owner, order, seqs = {}, {}, {}  # contig -> label; label -> contigs; contig -> sequence
for lab, fa in specs:
    order[lab] = []
    cur = None
    for line in open(fa):
        if line.startswith(">"):
            cur = line[1:].split()[0]; owner[cur] = lab; order[lab].append(cur); seqs[cur] = []
        else:
            seqs[cur].append(line.strip().upper())
seqs = {c: "".join(s) for c, s in seqs.items()}
ren = lambda c: "%s_%s" % (owner[c], c)
out = {lab: os.path.join(root, lab) for lab, _ in specs}
for d in out.values():
    os.makedirs(d, exist_ok=True)


def read_tsv(path, comment_header=False):
    """header and a row iterator; '# ' lines are comments, a '#Col' line is the header if asked"""
    f = open(path)
    for line in f:
        if line.startswith("# ") or (line.startswith("#") and not comment_header):
            continue
        hdr = line.rstrip("\n").lstrip("#").split("\t")
        break
    def it():
        for line in f:
            if line.startswith("#"):
                continue
            yield dict(zip(hdr, line.rstrip("\n").split("\t")))
    return hdr, it()


def write(path, fields, rs):
    with open(path, "w") as w:
        wr = csv.DictWriter(w, fieldnames=fields, delimiter="\t", extrasaction="ignore", lineterminator="\n")
        wr.writeheader()
        for r in rs:
            wr.writerow(r)


# genome, size, N50, GC
stats = {}
for lab, _ in specs:
    with open("%s/%s.fa" % (out[lab], lab), "w") as w:
        for c in order[lab]:
            w.write(">%s\n" % ren(c))
            for i in range(0, len(seqs[c]), 80):
                w.write(seqs[c][i:i + 80] + "\n")
    with open("%s/contig2bin.tsv" % out[lab], "w") as w:
        for c in order[lab]:
            w.write("%s\t%s\n" % (ren(c), lab))
    lens = sorted((len(seqs[c]) for c in order[lab]), reverse=True)
    total, acc, n50 = sum(lens), 0, 0
    for L in lens:
        acc += L
        if acc >= total / 2:
            n50 = L; break
    gcn = sum(seqs[c].count("G") + seqs[c].count("C") for c in order[lab])
    acgt = sum(sum(seqs[c].count(b) for b in "ACGT") for c in order[lab])
    stats[lab] = {"size": total, "n_contigs": len(order[lab]), "n50": n50, "gc": round(gcn / max(1, acgt), 2)}

# Bakta: protein -> contig, gene counts, dnaA
contig_of, n_cds, n_hypo, dnaa = {}, {}, {}, {lab: [] for lab, _ in specs}
_, rows = read_tsv("%s/annotation/bakta/basic/annotation.tsv" % M, comment_header=True)
for r in rows:
    c = r.get("Sequence Id")
    if c not in owner:
        continue
    lab = owner[c]
    if r.get("Locus Tag"):
        contig_of[r["Locus Tag"]] = c
    if r.get("Type") == "cds":
        n_cds[lab] = n_cds.get(lab, 0) + 1
        if "hypothetical" in r.get("Product", "").lower():
            n_hypo[lab] = n_hypo.get(lab, 0) + 1
        if r.get("Gene") == "dnaA":
            dnaa[lab].append([ren(c), "cds", r["Start"], r["Stop"], r["Strand"], r["Locus Tag"], r["Gene"], r["Product"]])
for lab, _ in specs:
    with open("%s/dnaA.tsv" % out[lab], "w") as w:
        for x in dnaa[lab]:
            w.write("\t".join(x) + "\n")

# per-protein annotation
fields = ["protein_id", "contig_id", "KO", "COG_category", "GOs", "EC", "KEGG_Pathway", "PFAMs", "CAZy", "description", "bin_id"]
ann = {lab: [] for lab, _ in specs}
_, rows = read_tsv("%s/metabolism/merged/merged_annotations.tsv" % M)
for r in rows:
    c = contig_of.get(r.get("protein_id"))
    if c:
        r["contig_id"] = ren(c); r["bin_id"] = owner[c]; ann[owner[c]].append(r)
for lab, _ in specs:
    write("%s/%s.tsv" % (out[lab], lab), fields, ann[lab])


def split_by_contig(path, contig_col, fix):
    hdr, rows = read_tsv(path)
    per = {lab: [] for lab, _ in specs}
    for r in rows:
        c = r.get(contig_col)
        if c in owner:
            fix(r, c); per[owner[c]].append(r)
    return hdr, per


def fix_rna(r, c):
    r["gene_id"] = r["gene_id"].replace(c, ren(c)); r["contig_id"] = ren(c)


for name in ("rrna_genes", "trna_genes"):
    hdr, per = split_by_contig("%s/taxonomy/rrna/%s.tsv" % (M, name), "contig_id", fix_rna)
    for lab, _ in specs:
        write("%s/%s.tsv" % (out[lab], name), hdr, per[lab])

# antiSMASH: regions are <contig>.regionNNN
hdr, rows = read_tsv("%s/metabolism/antismash/antismash_summary.tsv" % M)
asm = {lab: [] for lab, _ in specs}
for r in rows:
    c = r["region"].rsplit(".region", 1)[0]
    if c in owner:
        r["region"] = "%s_%s" % (owner[c], r["region"]); r["contig"] = ren(c); asm[owner[c]].append(r)
for lab, _ in specs:
    write("%s/antismash_summary.tsv" % out[lab], ["region", "contig", "start", "end", "type", "most_similar_known_cluster", "similarity"], asm[lab])

# ecosystem-service gene catalog
hdr, per = split_by_contig("%s/metabolism/ecossdb/es_gene_catalog.tsv" % M, "contig_id",
                           lambda r, c: r.__setitem__("contig_id", ren(c)))
for lab, _ in specs:
    write("%s/es_catalog.tsv" % out[lab], hdr, per[lab])

# KEGG modules: the bin's own row. A co-assembly run can hold both "x" and "dastool-x" (the
# binner's bin and DAS Tool's refinement of it), so take the exact id and fall back to the other.
def alt(lab):
    return lab[len("dastool-"):] if lab.startswith("dastool-") else "dastool-" + lab


def own_rows(path, key):
    found = {}
    _, rows = read_tsv(path)
    names = set(lab for lab, _ in specs) | set(alt(lab) for lab, _ in specs)
    for r in rows:
        if r.get(key) in names and r[key] not in found:
            found[r[key]] = r
    return {lab: found.get(lab) or found.get(alt(lab)) for lab, _ in specs}


mods = {}
for lab, r in own_rows("%s/metabolism/modules/module_completeness.tsv" % M, "mag_id").items():
    mods[lab] = {k: float(v) for k, v in (r or {}).items() if k != "mag_id" and v and float(v) > 0}
for lab, _ in specs:
    if not mods[lab]:
        # e.g. binette bins, which some runs leave out of module_completeness.tsv: run danaSeq's
        # kegg_module_completeness.py --input <dir with <label>.tsv> on the bin's annotation instead
        print("[WARN] %s: no row in module_completeness.tsv; modules.json is empty" % lab, file=sys.stderr)
    json.dump(sorted(mods[lab].items(), key=lambda x: -x[1]), open("%s/modules.json" % out[lab], "w"))

# mobile elements: geNomad viruses (incl. proviruses, <contig>|provirus_...) and plasmids
def count_mge(path):
    n = {}
    if not os.path.exists(path):
        return n
    _, rows = read_tsv(path)
    for r in rows:
        c = r.get("seq_name", "").split("|")[0]
        if c in owner:
            n[owner[c]] = n.get(owner[c], 0) + 1
    return n
nv = count_mge("%s/mge/genomad/virus_summary.tsv" % M)
npl = count_mge("%s/mge/genomad/plasmid_summary.tsv" % M)

# CheckM2 quality
cm = {lab: (float(r["Completeness"]), float(r["Contamination"])) for lab, r in own_rows(cm_path, "Name").items() if r}
for lab, _ in specs:
    comp, cont = cm.get(lab, (None, None))
    s = stats[lab]; cds = n_cds.get(lab, 0)
    meta = {"completeness": comp, "contamination": cont, "gc": s["gc"], "size": s["size"], "n_contigs": s["n_contigs"],
            "n50": s["n50"], "n_genes": cds, "hypo_pct": round(100.0 * n_hypo.get(lab, 0) / max(1, cds), 1),
            "n_virus": nv.get(lab, 0), "n_plasmid": npl.get(lab, 0), "n_defense": 0, "n_integron": 0}
    json.dump(meta, open("%s/meta.json" % out[lab], "w"))
    print("[INFO] %s: %d contigs, %.2f Mbp, %d CDS, %d annotated, %d modules, %d rRNA-file rows, CheckM2 %s/%s"
          % (lab, s["n_contigs"], s["size"] / 1e6, cds, len(ann[lab]), len(mods[lab]),
             sum(1 for _ in open("%s/rrna_genes.tsv" % out[lab])) - 1, comp, cont), file=sys.stderr)
