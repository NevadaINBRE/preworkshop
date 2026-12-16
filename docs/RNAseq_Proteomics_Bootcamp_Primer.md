# Pre-Bootcamp Primer: Integrating RNA-seq and Proteomics

Background reading for the data challenge. No prior experience with RNA-seq or proteomics is assumed.


---

## Table of Contents

1. [The Biology: DNA, RNA and Proteins](#1-the-biology-dna-rna-and-proteins)
2. [How We Measure RNA: Sequencing](#2-how-we-measure-rna-sequencing)
3. [How We Measure Proteins: Mass Spectrometry](#3-how-we-measure-proteins-mass-spectrometry)
4. [From Instrument to Data Table](#4-from-instrument-to-data-table)
5. [Why RNA ≠ Protein (and Why We Integrate)](#5-why-rna--protein-and-why-we-integrate)
6. [Glossary of Analysis Terms](#6-glossary-of-analysis-terms)
7. [Key Numbers](#7-key-numbers)

---

## 1. The Biology: DNA, RNA and Proteins

### The Central Dogma

```
   DNA  ──(transcription)──▶  RNA  ──(translation)──▶  PROTEIN
 (archive)                 (working copy)           (the machine)
```

DNA stays in the nucleus and holds the instructions for every gene. When a gene is turned on, it is copied into **mRNA** (transcription). The mRNA moves to the **ribosome** in the cytoplasm, where its sequence is used to build a **protein** (translation).

🎥 **Watch:** [From DNA to protein – 3D (yourgenome, ~2.5 min)](https://www.youtube.com/watch?v=gG7uCskUOrA)

### Epigenetics

Every cell in your body carries the same DNA, yet a neuron and a liver cell behave completely differently. **Epigenetics** explains how: reversible chemical marks on DNA or its packaging proteins turn genes up or down *without* changing the underlying DNA sequence.

- **5mC (5-methylcytosine):** The main DNA methylation mark in mammals, typically found at **CpG** sites in gene promoters. Adding methyl groups to promoters usually **silences** transcription.
- **6mA (N6-methyladenine):** A major DNA methylation mark in bacteria (used for DNA repair and telling self from foreign DNA). It is much rarer in eukaryotes, and is also used experimentally to map accessible chromatin. *(Not to be confused with **m6A** on RNA, an internal mRNA mark that affects mRNA stability and translation.)*
- **Histone modifications:** DNA wraps around **histone** proteins to form chromatin. Chemical marks on histones (such as acetylation or methylation) loosen or tighten that packaging, making genes easier or harder to transcribe.
- **Measuring DNA marks:** Long-read platforms like **PacBio HiFi** can detect native DNA marks such as 5mC and 6mA directly during sequencing.

### What is RNA?

- A **single-stranded** chain of nucleotides with four bases: **A, U, G, C**. In RNA, uracil (U) takes the place of thymine (T).
- **Main types:**
  - **mRNA (messenger):** carries the protein-coding instructions. This is mostly what RNA-seq measures.
  - **rRNA (ribosomal):** a structural part of the ribosome. It makes up most of the RNA in a cell, so it is usually removed before sequencing.
  - **tRNA (transfer):** brings amino acids to the ribosome.
  - **Non-coding RNAs** (lncRNA, miRNA and others) regulate other genes.
- mRNA is **short-lived**, lasting minutes to hours, which makes it a good snapshot of what a cell is doing *right now*.

### What is a Protein?

- A chain of **amino acids**. There are 20 standard amino acids, and every 3 RNA bases (a **codon**) specify one of them.
- The chain **folds** into a 3D shape, and that shape determines its function.
- **What proteins do:** enzymes (catalyze reactions), signaling (receptors, hormones), structure (collagen, actin), transport (hemoglobin), and defense (antibodies).
- Proteins are often **long-lived**, lasting hours to days or longer.

### Genes, Transcripts and Isoforms

- A **gene** is a region of DNA that encodes a product, usually a protein. DNA and RNA strands are read in a **5′ → 3′** direction, and the first RNA copy of a gene is called **pre-mRNA**.
- Genes contain **exons** (kept) and **introns** (spliced out). **Splicing** removes the introns and joins the exons together.
- Before the mRNA leaves the nucleus, a **5′ cap** is added to the front and a **poly-A tail** (a string of about 100–250 A bases) is added to the back. Both protect the mRNA from degradation and help with translation.
- Mature mRNA consists of a protein-coding region (**CDS**, coding sequence) flanked by **5′ and 3′ untranslated regions (UTRs)** that help regulate stability and translation.
- **Alternative splicing** means one gene can produce several **transcripts (isoforms)**, and so several protein versions.

```
Gene:        [Exon1]──intron──[Exon2]──intron──[Exon3]──intron──[Exon4]
Isoform A:   Cap─[Exon1][Exon2][Exon3][Exon4]─AAAAA
Isoform B:   Cap─[Exon1][Exon3][Exon4]─AAAAA            ← Exon2 skipped
```

- In RNA-seq, **poly-A selection** uses the poly-A tail to capture mRNA, so RNAs without a tail (such as rRNA and many non-coding RNAs) are left out. Reads that span two exons (**splice junction reads**) are used to tell isoforms apart.

### Post-Translational Modifications (PTMs)

After a protein is made, chemical groups can be added that change its activity, location or lifespan:

| PTM | What it does (simplified) |
|---|---|
| **Phosphorylation** | On/off switch for signaling |
| **Glycosylation** | Adds sugars; affects folding and cell-surface recognition |
| **Ubiquitination** | Often tags a protein for degradation |
| **Acetylation** | Regulates gene expression (for example, on histones) |

### Peptides

- A **peptide** is a short chain of amino acids joined by peptide bonds. A protein is a long chain, usually hundreds of amino acids. There is no strict cutoff between the two.
- Proteomics measures peptides, not whole proteins. Proteins are cut into peptides with an enzyme, most often **trypsin**, because peptides are much easier to separate and measure.
- Trypsin cuts after lysine (K) and arginine (R), so the peptides a protein will produce can be predicted from its sequence:

```
Protein:    AGLSTEKVWPDNRLLMEQYGFK...
                  ↓ trypsin cuts after K and R
Peptides:   AGLSTEK | VWPDNR | LLMEQYGFK | ...
```

- Different proteins can contain the same peptide. Isoforms from the same gene share the exons they have in common, and related genes can have very similar sequences. A shared peptide alone can't tell you which of those proteins it came from. Section 3 covers how this is handled in the data.
- A modified amino acid (a PTM) changes the mass of the peptide that contains it, so a modified peptide is measured separately from its unmodified form.

> **Summary:** RNA shows which genes the cell is expressing. Protein shows what was actually made, and in what form.

---

## 2. How We Measure RNA: Sequencing

### The RNA-seq Workflow

```
Tissue/cells → Extract RNA → Enrich mRNA → Fragment → Convert to cDNA
→ Add adapters + barcodes (library prep) → Sequence → Reads (FASTQ)
```

1. **RNA extraction:** isolate total RNA. Quality is checked with a **RIN** score from 1 to 10; higher is better.
2. **mRNA enrichment:**
   - **Poly-A selection** captures intact mRNAs by their poly-A tails.
   - **rRNA depletion** removes ribosomal RNA and keeps everything else (including non-coding RNA); it is also preferred when RNA is degraded (low RIN).
3. **Reverse transcription:** RNA is converted into more stable **cDNA**.
4. **Library prep:** adds **adapters**, which let fragments attach to the sequencer, and **barcodes (indexes)**, which let many samples share one run (**multiplexing**), followed by **PCR amplification** to make enough copies to detect. Most modern kits are **stranded**, preserving which DNA strand a transcript came from.
5. **Sequencing:** the machine reads the bases of millions of fragments in parallel.

> Note: This workshop focuses on **bulk RNA-seq**, which averages expression across all cells in a sample (unlike single-cell RNA-seq).

### Sequencing Technologies

#### Illumina (short reads), the most common for RNA-seq

- **Sequencing by synthesis (SBS):** DNA fragments are amplified into **clusters** inside tiny nanowells on a patterned glass **flow cell**. Fluorescently labeled bases are added one cycle at a time, and a camera records the signal to read the sequence.
- Reads are typically **50–150 bases** long.
- Very accurate and high throughput, which makes it ideal for counting transcripts.
- Instruments include the MiSeq, NextSeq, NovaSeq, and NovaSeq X.
- **Single-end vs. paired-end:** In **single-end** sequencing, each fragment is read from one end only. In **paired-end** sequencing, each fragment is read from both ends, giving two reads (often saved as two FASTQ files, R1 and R2) from the same fragment.
  - Because the two reads come from the same fragment and are a known distance apart, paired-end reads map to the genome more accurately. A read that can't be placed on its own, for example in a repeated region, can often be placed using its partner. This means **more reads can be mapped and used**, so you capture more data from the same sample.
  - Paired-end reads also make it easier to detect splice junctions and tell isoforms apart.
  - Single-end is cheaper and is often enough for counting genes in differential expression.

```
Fragment:     ==============================
Single-end:   R1 ──▶
Paired-end:   R1 ──▶                  ◀── R2
```

🎥 **Watch:** [Overview of Illumina Sequencing by Synthesis Workflow – XLEAP SBS (Illumina)](https://www.youtube.com/watch?v=EDVKxSNdSic)

#### Long-read platforms

- **PacBio (HiFi):** Circularizes DNA/cDNA fragments (**SMRTbell** libraries) and reads single molecules repeatedly in real time to produce long, highly accurate **HiFi** consensus reads. It captures full-length transcripts (**Iso-Seq**) and can natively detect DNA methylation (such as 5mC and 6mA).
- **Oxford Nanopore:** DNA or RNA passes through a tiny protein pore, and changes in electrical current are decoded into bases (and can sequence native RNA directly).
- **Why use them:** they span **full-length transcripts**, making it much easier to resolve isoforms without reassembling short reads.

🎥 **Watch:** [PacBio sequencing: how it works (PacBio)](https://www.youtube.com/watch?v=7yYPHatccgw)

🎥 **Optional:** [Introduction to nanopore sequencing (Oxford Nanopore)](https://www.youtube.com/watch?v=E9-Rm5AoZGw)

### Key Sequencing Concepts

| Term | Meaning |
|---|---|
| **Read** | One sequenced fragment of DNA/cDNA |
| **Read length** | Number of bases per read (e.g., 100 bp) |
| **Single-end vs. paired-end** | Reading one end vs. both ends of each fragment (see above) |
| **Sequencing depth** | Number of reads per sample (e.g., 30 million) |
| **Multiplexing** | Pooling many barcoded samples in one run |
| **Phred score (Q-score)** | Base-call accuracy in FASTQ files (Q30 = 99.9% accurate) |


> **Summary:** RNA-seq works by **counting**. For the same gene across samples, more reads (after normalizing for library size) means more RNA—though longer genes naturally generate more fragments than shorter ones, so comparing *different* genes requires length normalization (such as TPM).

---

## 3. How We Measure Proteins: Mass Spectrometry

### Why Proteomics Is Harder

- **No amplification:** there is no PCR for proteins, so you only detect what's already there.
- **Huge dynamic range:** in blood plasma, the most abundant proteins outnumber the rarest by about 10 orders of magnitude.
- **Chemical diversity:** proteins vary widely in size, charge and solubility.

### Bottom-Up ("Shotgun") Proteomics Workflow

```
Tissue/cells → Extract proteins → Digest with trypsin → Peptides
→ Liquid chromatography (separate) → Mass spectrometer (weigh + fragment)
→ Spectra → Database search → Peptides → Inferred proteins
```

1. **Protein extraction:** lyse the cells and solubilize the proteins.
2. **Digestion:** proteins are unfolded and disulfide bonds are reduced/alkylated, then the enzyme **trypsin** cuts them into **peptides** after lysine (K) and arginine (R).
3. **Liquid chromatography (LC):** peptides are separated over **retention time (RT)**, usually by how hydrophobic they are, so they don't all enter the instrument at once.
4. **Ionization (ESI):** **electrospray ionization** turns the peptides into charged ions in the gas phase.
5. **Mass spectrometry:**
   - **MS1** measures the **mass-to-charge ratio (m/z)** of intact peptides.
   - **MS2 (MS/MS)** selects a peptide, breaks it into fragments and measures the fragments.
6. **Identification:** software matches fragment spectra against predicted spectra from a protein database (such as UniProt) to produce **Peptide-Spectrum Matches (PSMs)**. Error rates are controlled with a target–decoy search (typically **1% FDR**), and **common contaminants** (such as keratin and trypsin) are flagged for removal.
7. **Protein inference:** peptides are assembled back into the proteins they likely came from.

> Note: Standard bottom-up proteomics measures total protein abundance; measuring low-abundance PTMs (like phosphorylation) usually requires an extra enrichment step before MS.

### How Peptides Are Assigned to Proteins

- Peptides measured after trypsin digestion are usually about 7–30 amino acids long.
- Each protein produces many peptides, but only some of them are detected. Peptides that are too short, too long, or too low in abundance are often missed.
- A **unique peptide** matches only one protein in the database. A **shared peptide** matches more than one protein, for example two isoforms of the same gene or two closely related genes.
- When the detected peptides can't tell two or more proteins apart, the software reports them together as one **protein group**. The row lists all of their IDs, separated by semicolons (for example `P04637;P04637-2`). A suffix like `-2` marks an isoform.
- The first ID in the group is usually the **leading protein**, the one with the most peptide evidence. **Razor peptides** are shared peptides that are assigned to that leading protein.
- Proteins identified by several peptides are more reliable than proteins identified by a single peptide.

```
Protein A:  [pep1][pep2][pep3][pep4]
Protein B:  [pep1][pep2][pep3][pep5]       (isoform of A)

Detected pep1, pep2, pep3 only  →  A and B can't be told apart  →  protein group "A;B"
Detected pep4 as well           →  pep4 is unique to A          →  A is identified on its own
```

🎥 **Watch:** [Proteomics 101](https://www.youtube.com/watch?v=loqUmQzTt8g) 

### Instruments (High Level)

- **Orbitrap** (Thermo Fisher): traps ions in orbit around an electrode and gives very high mass resolution.
- **timsTOF** (Bruker): adds **ion mobility** separation, measuring the shape and size of ions, combined with time-of-flight. It is very fast.

### Acquisition Modes

| | **DDA** (Data-Dependent Acquisition) | **DIA** (Data-Independent Acquisition) |
|---|---|---|
| How it works | Picks the top N most intense peptides to fragment | Fragments *everything* in wide m/z windows |
| Pro | Simpler, cleaner spectra | More consistent, fewer missing values |
| Con | Stochastic, so many missing values | Complex spectra that need advanced software |

### Quantification Strategies

| Method | How it works | Notes |
|---|---|---|
| **Label-free (LFQ)** | Compare peptide signal intensities across separate runs | Flexible and cheap; more missing values |
| **TMT / iTRAQ** | Chemical tags let up to 18+ samples run together in one "plex" | Fewer missing values; watch for batch effects between plexes and "ratio compression" (co-isolated background peptides pull fold changes toward 1) |
| **SILAC** | Cells grown with heavy-isotope amino acids | Very accurate; limited to cell culture |

### Missing Values

- **MNAR (Missing Not At Random):** the protein was too low in abundance to be detected (below the instrument's limit).
- **MCAR (Missing Completely At Random):** a peptide was missed stochastically (much more common in DDA than DIA).
- **Handling them:** pipelines filter out proteins with too many missing values and often **impute** (estimate) remaining gaps before statistical testing—remember that imputed numbers are estimates, not measurements.

> **Summary:** Proteomics **doesn't measure proteins directly**. It measures peptides and *infers* proteins. Expect **missing values**, especially for low-abundance proteins.

---

## 4. From Instrument to Data Table

Both data types end up as a **matrix**: features (genes or proteins) × samples.

### RNA-seq Data Flow

```
FASTQ (raw reads + quality scores)
   │  QC: FastQC / MultiQC
   │  Trim adapters (optional)
   ▼
   ├──▶ Alignment (STAR, HISAT2) ──▶ BAM ──▶ featureCounts (+ GTF) ──┐
   │                                                                 ▼
   └──▶ Pseudo-alignment (Salmon, kallisto) ───────────────────────▶ Count matrix
                                                                    genes × samples
```

### Proteomics Data Flow

```
RAW files (vendor format: .raw, .d)
   ▼
Search engine (MaxQuant, FragPipe, DIA-NN, Spectronaut, Proteome Discoverer)
   ▼
PSMs → Peptide table → Protein group table
   proteins × samples (intensities)
```

### What the Final Tables Look Like

**RNA-seq count matrix (integers):**

| gene_id | Sample_1 | Sample_2 | Sample_3 |
|---|---|---|---|
| ENSG00000141510 (TP53) | 1523 | 1804 | 990 |
| ENSG00000146648 (EGFR) | 302 | 4521 | 288 |

**Proteomics intensity matrix (continuous, with missing values):**

| protein_id | Sample_1 | Sample_2 | Sample_3 |
|---|---|---|---|
| P04637 (TP53) | 2.1e6 | NA | 1.4e6 |
| P00533 (EGFR) | 8.7e5 | 9.9e6 | 7.2e5 |

> Notice the **different IDs**: RNA uses **Ensembl gene IDs**, while proteins use **UniProt accessions**. Mapping between them is not always 1-to-1—proteins can appear as semicolon-separated protein groups, one gene can have multiple isoforms, non-coding RNAs lack proteins, and UniProt mixes reviewed (**Swiss-Prot**) and unreviewed (**TrEMBL**) entries.

### From Data Tables to Biological Insight

- **QC & experimental design:** Use **PCA** and clustering to check for outliers and batch effects. Reliable statistics require **biological replicates** (typically $\ge 3$ per group) that are not **confounded** with batch (for example, all controls in Batch 1 and all treated samples in Batch 2).
- **Normalization & modeling:** RNA-seq differential tools (DESeq2, edgeR) model **raw counts** (with VST/log values used for visualization), while proteomics typically uses log2-transformed, normalized intensities (for example in limma).
- **Differential testing & plots:** Results are summarized by effect size (**log2FC**) and adjusted significance (**FDR**), commonly explored with **volcano plots** and **heatmaps**.
- **Pathway enrichment:** Long lists of changed genes or proteins are mapped onto **GO**, **KEGG**, or **Reactome** (via over-representation analysis or GSEA) to identify perturbed biological pathways.

---

## 5. Why RNA ≠ Protein (and Why We Integrate)

More mRNA does not always mean more protein. mRNA and protein levels are **only moderately correlated** (typically $r \approx 0.4\text{–}0.6$). Reasons include:

- **Translation efficiency:** some mRNAs are translated much more efficiently than others.
- **Protein half-life:** stable proteins accumulate, while unstable ones are degraded quickly.
- **Timing:** mRNA changes first, and protein follows hours later.
- **PTMs and localization:** a protein can be present but inactive, or secreted out of the cell.
- **Technical factors:** the two platforms differ in coverage, sensitivity and missing values.

**Why integrate?**

- **Agreement** between RNA and protein gives stronger evidence for a finding.
- **Disagreement** can reveal biology such as post-transcriptional regulation or protein degradation.

RNA and protein can only be compared sample by sample if both were measured on the same biological samples, and the sample labels match between the two tables.

```
                  Protein Up (log2FC > 0)
                            │
  RNA Down / Protein Up     │     RNA Up / Protein Up
  (protein stabilization,   │     (concordant activation)
   high translation)        │
────────────────────────────┼────────────────────────────▶ RNA log2FC
  RNA Down / Protein Down   │     RNA Up / Protein Down
  (concordant repression)   │     (buffered translation,
                            │      protein degradation)
                  Protein Down (log2FC < 0)
```

> **Summary:** RNA and protein levels often disagree. These differences can point to regulation that happens after transcription.

---

## 6. Glossary of Analysis Terms

### General Data Terms

| Term | Definition |
|---|---|
| **Feature** | A measured variable (a gene, transcript, peptide or protein) |
| **Sample** | One biological specimen measured |
| **Matrix** | Table of features × samples |
| **Metadata** | Information about samples (condition, batch, sex, age, etc.) |
| **Biological replicate** | Independent samples (different mice/patients/cultures) |
| **Technical replicate** | Same sample measured more than once |
| **Batch effect** | Unwanted variation from processing date, instrument, plex, etc. |
| **Confounding** | When biological groups are tied to different batches, making true signal inseparable from batch |
| **Outlier** | A sample that behaves very differently from the others, possibly from technical failure |
| **Normalization** | Adjusting for technical differences between samples (such as total reads in RNA-seq, or total protein loaded in proteomics) so differences reflect biology |

### RNA-seq Terms

| Term | Definition |
|---|---|
| **Read** | One sequenced fragment |
| **FASTQ** | Raw sequencing file storing read sequences and per-base quality scores |
| **BAM** | Binary file storing reads aligned to a reference genome |
| **GTF / GFF** | Annotation file defining where genes and exons sit on the reference genome |
| **Alignment / mapping** | Finding where each read came from in the genome or transcriptome |
| **Reference genome** | The standard genome sequence reads are aligned to (e.g., GRCh38) |
| **RIN** | RNA Integrity Number (1–10), measuring how intact extracted RNA is |
| **cDNA** | Complementary DNA synthesized from RNA for sequencing |
| **Counts** | Number of reads assigned to each gene |
| **TPM** | Transcripts Per Million: expression normalized for both gene length and sequencing depth |
| **Library size** | Total reads in a sample |
| **VST** | Log-like transformation of counts (in DESeq2) used for plots such as PCA and heatmaps |

### Proteomics Terms

| Term | Definition |
|---|---|
| **Peptide** | Short piece of a protein produced by digestion |
| **PSM** | Peptide-Spectrum Match: an MS2 spectrum matched to a candidate peptide sequence |
| **Protein group** | Set of proteins that can't be told apart from the identified peptides |
| **Contaminants / Decoys** | Known lab contaminants (keratin, trypsin) and reversed/random decoy sequences used to control FDR |
| **Intensity** | Signal strength, used as a proxy for abundance |
| **Missing value (NA)** | Protein not detected in a sample |
| **MNAR** | Missing not at random: usually missing *because* the protein is low-abundance |
| **MCAR** | Missing completely at random: missed stochastically during acquisition |
| **Imputation** | Filling in missing values with estimates |
| **m/z** | Mass-to-charge ratio, what a mass spectrometer measures |

### Statistics Terms

| Term | Definition |
|---|---|
| **Log transformation** | Usually log2; compresses large ranges and makes data more symmetric |
| **Fold change (FC)** | Ratio between groups; **log2FC = 1** means 2× higher, **log2FC = -1** means 2× lower |
| **p-value** | Probability of seeing a result at least this extreme if there were no real effect |
| **Multiple testing** | Testing thousands of genes inflates false positives (e.g., at $p < 0.05$ across 20,000 genes, ~1,000 false positives occur by chance) |
| **FDR / adjusted p-value** | Corrects for multiple testing (e.g., Benjamini–Hochberg) |
| **Differential expression (DE)** | Statistically significant difference between conditions |
| **Volcano plot** | Scatter plot of effect size (log2FC) vs. statistical significance ($-\log_{10}\text{FDR}$) |
| **Enrichment analysis** | Testing whether changed genes/proteins cluster in specific pathways (ORA or GSEA) |
| **PCA** | Principal component analysis: summarizes many features into a few axes of variation |
| **Clustering** | Grouping similar samples or features |
| **Correlation (Pearson/Spearman)** | How strongly two variables move together; Spearman uses ranks |

### Databases and Identifiers

| Resource | What it holds |
|---|---|
| **Ensembl** | Gene and transcript IDs (e.g., ENSG…) |
| **UniProt** | Protein sequences and accessions (e.g., P04637) |
| **Gene symbols** | Human-readable names (e.g., TP53) |
| **Gene Ontology (GO)** | Functional terms: biological process, molecular function, cellular component |
| **KEGG / Reactome** | Curated biological pathways |



---

## 7. Key Numbers

- Human protein-coding genes: about **20,000**
- Distinct proteins, counting isoforms and PTMs: many times more than the number of genes
- A typical RNA-seq sample: about **20–50 million reads**
- A good deep proteomics experiment: about **5,000–10,000 proteins** detected
- mRNA half-life: minutes to hours. Protein half-life: hours to days or longer.
- Proteomics data commonly has **10–50% missing values**, depending on the method (DIA has fewer)
- Typical expressed genes detected in bulk RNA-seq: about **12,000–16,000**
- Typical mRNA–protein correlation: **$r \approx 0.4\text{–}0.6$**
- Typical read lengths: **50–150 bp** (Illumina) vs. **1–15+ kb** (PacBio HiFi)
- Common thresholds: **$\ge 3$ biological replicates** per group; **FDR < 0.05** for differential expression and **1% FDR** for proteomics identification
