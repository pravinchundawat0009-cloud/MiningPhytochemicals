# Global Literature Dossier (Web-Available Sources)
## Mangiferin extraction from *Mangifera indica* / mango materials using DES-NADES, plus mangiferin/TPC/DPPH/TLC-HPTLC methods relevant to your project

> **Scope / honesty note (important):** I searched and synthesized accessible web sources (journal pages, PMC/PubMed, RSC, MDPI, Malaysian Applied Biology, university repositories, ResearchGate abstracts/snippets). I **cannot** literally access “every book, every offline source, every paper behind every paywall in the world.” This dossier is therefore a **maximal web-sourced evidence pack**, with citations/links. Where only an abstract/snippet was accessible, I state that. Do not treat any single result as a universal optimum for your exact system.

---

## Your project (reference point)
- Target: **mangiferin** from ***Mangifera indica* leaves**.
- Solvent: **β-alanine : citric acid monohydrate : water = 1:1 (molar) with 20/30/40 wt% total water** (your experimental levels; total water includes citric acid monohydrate crystallization water).
- Extraction mode: **proposed magnetic stirring; availability, method and setting require supervisor confirmation before physical runs**.
- DoE: **Box–Behnken (Design-Expert)**, A=Temperature 30/45/60 °C, B=Time 1/3/5 h, C=Total water 20/30/40 wt%.
- Responses: **mangiferin yield**, **TPC**, and proposed **DPPH IC50**. The extract-concentration basis and a validated matrix-correction rule are still pending; no R3 value exists.
- Analytics: **TLC → HPTLC**, TPC (Folin–Ciocalteu), DPPH (517 nm).

---

## A. Fast map — who did the closest work

| Study (who) | Material | Solvent system | Method / DoE | What they measured | Key result (as reported) | Relevance to you |
|---|---|---|---|---|---|---|
| **Ojeda, Vallejos, Sgroppo, Sánchez-Moreno, de Ancos (2023, Heliyon; Argentina/Spain)** https://doi.org/10.1016/j.heliyon.2023.e16912 (PMC: https://pmc.ncbi.nlm.nih.gov/articles/PMC10360955/) | Mango ‘criollo’ **peel & seed** (not leaves) | **β-Ala:DL-malic acid:H2O 1:1:3** (DES-1), **β-Ala:citric acid:H2O 1:1:3** (DES-2), ChCl:EG 1:2, ChCl:Gly 1:2 | DES prep at 70±2°C; agitation (800 rpm, 30 min, 25°C) and UAE; 1:60 g/mL | TPC, TFC, DPPH, ABTS, HPLC-DAD (gallic acid, catechin, mangiferin, quercetin-3-O-galactoside, ellagic acid) | DES-2 gave highest viscosity (2350±25 cP). DESs increased TPC up to 3× peel, 5× seed. **Mangiferin in peel increased strongly with β-alanine DES (676.08±20.34 µg/g DW reported)**. DES+agitation often better than DES+US for seed; solvent/matrix dependent. | **Closest DES system to yours (same β-Ala + CA + H2O 1:1:3).** Different matrix (peel/seed), not leaves; not BBD optimization. |
| **Rizki et al. / UI & Biomass & Bioenergy listing (Harumanis young leaves NADES, 2025/2026 listing; UI Scholar)** https://scholar.ui.ac.id/en/publications/green-extraction-of-mangiferin-from-mangifera-indica-l-cv-haruman/ (ScienceDirect record also found) | *M. indica* cv. **Harumanis young leaves** | NADES: ChCl or betaine (HBA) + citric acid/lactic acid/glycerol (HBD) | UAE; compared NADES vs 50%/70% ethanol | Mangiferin content, TPC, TFC, antioxidant, antibacterial (MRSA/MRPA) | **NADES-4 (ChCl:glycerol 1:1.6) and NADES-8 (betaine:glycerol 1:1.6)** gave highest TFC comparable to ethanol. **All NADES except NADES-7 gave mangiferin comparable to 50%/70% ethanol (~47.8, 46.27, 50.87 mg/g DW reported in snippet).** NADES-1 inhibited MRPA (MIC 2000 µg/mL); NADES-6 active vs MRSA (4000 µg/mL). ChCl-based NADES gave highest TPC. | **Very close (mango leaves + mangiferin + NADES + TPC/TFC + antioxidant).** Different DES components than yours; UAE not stirring. (Abstract-level access.) |
| **Razali et al. (2026, J Sci Food Agric / PubMed 42963891; citation metadata to verify)** https://pubmed.ncbi.nlm.nih.gov/42963891/ | ‘Harumanis’ mango (*M. indica*) **leaves** | NaDES: **choline chloride:glycerol (CCG), choline chloride:1,2-propanediol (CCP), urea:glycerol (UG)** | **UAE + single-factor then RSM** | TPC, TFC, DPPH IC50 | Optimized: UG 29 min, 70°C, 1:60 w/v, 40% water, 1:3 molar; CCG 40 min, 43°C, 1:60, 50% water, 1:5; CCP 50 min, 70°C, 1:60, 50% water, 1:4. **Best CCP:** TPC 13.49±0.54 µg GAE/g DW, TFC 37.50±0.98 µg QE/g DW, DPPH IC50 527.01±18.45 µg/mL. RSM improved TPC and DPPH significantly. | **Very close (leaves, NaDES, RSM, TPC/TFC/DPPH, water % and ratio optimized).** UAE; no mangiferin quant reported in abstract. |
| **Abdul Rahman et al. (2024, Malaysian Applied Biology)** https://doi.org/10.55230/mabjournal.v53i5.3129 | Harumanis mango (*M. indica*) **leaves** | NADES: Na acetate:glycerol 1:3, Na acetate:lactic acid 1:3, **lactic acid:glycerol 1:3 (best)**, betaine:glycerol 1:2, betaine:lactic acid 1:2 (20% water added) | Heating-stirring screening (500 rpm, 60°C, 90 min, 1:50 mL/g); then UAE for selected NADES (60°C, 37 kHz, 60 min, 1:50) | TPC (Folin–Ciocalteu), phytochemical screening (FTIR etc.), antimicrobial disc diffusion | Best NADES = lactic acid:glycerol (135.74±2.1 mg GAE/g dw, screening). UAE+NADES-3 gave 142.87 mg GAE/g dw. Conventional best 50% ethanol 133.09 mg GAE/g dw. | **Leaves + NADES + stirring/UAE + TPC.** No mangiferin quant, no DPPH, no BBD. Useful for NADES prep logic and controls. |
| **Mohd Rosdan et al. (2026, RSC Sustainable Food Technology)** https://doi.org/10.1039/d5fb00655d | *Mangifera pajang* **fruit** (pretreated by UAOD) | **ChCl:lactic acid 1:2 (NADES)** + deionized water during prep; heated 70°C with stirring ~30 min | OFAT screening then **RSM-CCD** (Design-Expert 13); UAE probe sonicator | TPC, TFC, **mangiferin content** (mg/g), DPPH IC50, α-glucosidase, docking/ADMET | Optimized: 11.33 min, 1:28.52 g/mL, 51.41% amplitude → TPC 53.02±1.57 mg GAE/g, TFC 17.26±1.13 mg RE/g, mangiferin 0.66±0.01 mg/g. DPPH IC50 117.58±2.19 µg/mL. | **Closest workflow to yours (mangiferin + TPC + DPPH + RSM optimization).** Different species/material (M. pajang fruit), different NADES, UAE not stirring. |
| **Zou et al. (2014, Molecules)** https://doi.org/10.3390/molecules19021411 | *M. indica* **leaves** | 44% ethanol (aqueous) | UAE (200 W, 40 kHz) + **Box–Behnken RSM** (3 factors: ethanol %, liquid:solid, time); fixed 60°C | Mangiferin yield (HPLC-UV, 258 nm) | Optimal: 44% ethanol, 38:1 mL/g, 19.2 min, 60°C → **58.46±1.27 mg/g mangiferin**. | **Classic BBD for mangiferin from mango leaves.** Not DES; no TPC/DPPH. Good model for DoE logic and validation. |
| **Adin et al. (2022/2023, Pharmacognosy Research)** (abstract/snippet) | *M. indica* **leaves** | Ethanol (reflux best among tested) | **BBD RSM** (time, temperature, drug:solvent ratio) | Mangiferin (HPLC), DPPH antioxidant | Optimal: 63.65 min, 63.56°C, 1:22.63 g/mL → 90.31 mg/g mangiferin (pred 91.10). Ethanolic extract DPPH inhibition 59.76%. | **Leaves + BBD + mangiferin + DPPH.** Conventional solvent/reflux. |
| **Corrales et al. (2026, J Sep Sci, Wiley)** (abstract/snippet) | *M. indica* **leaves** (biomass) | Aqueous ethanol (maceration) | **Taguchi screening + Box–Behnken RSM** | Mangiferin (UV-Vis/HPLC used in study), TP, reducing sugars, protein, DPPH | Optimal: 39.9°C, 8 h, 80% v/v ethanol, 1:40 → 41.60 mg/g DW mangiferin. DPPH 87.74% inhibition at 400 µg/mL, IC50 225 µg/mL. | **Leaves + BBD + mangiferin + DPPH.** Conventional solvent. |
| **Loan et al. (2021, Processes/MDPI)** (snippet) | *M. indica* **leaves** (old leaves) | Ethanol UAE then dichloromethane/ethyl acetate fractionation + HPLC purification | Single-factor UAE optimization (solvent %, L/S, temp, time) | Mangiferin content/purity, DPPH, antimicrobial | UAE optimal: 60% ethanol, 1:10, 60°C, 4 min → 0.87 Abs in crude; purified mangiferin 1.97 g, 94.2% purity; DPPH IC50 13.841 µg/mL (purified better than crude). | **Leaves, mangiferin purification, DPPH.** Not DES, not RSM. Useful for purification caution. |
| **Lim et al. (2019/2020, SN Applied Sciences)** (snippet) | *Mangifera pajang* **peel wastes** | DES (ChCl:glycerol etc.) vs aqueous ethanol | DES screening + molar ratio/water optimization | Antioxidant activity (DPPH/AEAC) | ChCl:glycerol (1:2) with 20% water gave highest antioxidant (11.48±0.09 mg AEAC/g), slightly above aqueous ethanol. | **DES for mango by-product antioxidant.** Not mangiferin-specific; not leaves. |
| **Vo et al. (2023, RSC Sust Food Tech) / mango peel DES-UAE** (search snippet) | Mango peel | Lactic acid-based DES + UAE | Optimization (RSM) | Phenolics/antioxidant | Lactic acid-based DES effective for mango peel phenolics. | Shows DES-UAE optimization pattern. |

---

## B. Detailed study profiles (closest/relevant)

### B1. Ojeda et al., 2023 (Heliyon) — **MOST DIRECT for your DES**
**Citation:** Ojeda GA, Vallejos MM, Sgroppo SC, Sánchez-Moreno C, de Ancos B. Enhanced extraction of phenolic compounds from mango by-products using deep eutectic solvents. *Heliyon*. 2023;9(6):e16912. DOI: 10.1016/j.heliyon.2023.e16912. (Open access PMC: PMC10360955)

**What they were trying to solve / mindset:** Replace conventional organic solvents (MeOH/EtOH) with greener DES for mango by-products (peel/seed) while understanding *why* a DES works (viscosity, H-bonding, solute-solvent interactions). They combined experiments with DFT/QTAIM theory.

**Materials:**
- Mango ‘criollo’ (Corrientes, Argentina), fully ripe, 20 fruit.
- Peel (MCP) and seed (MCS) separated, freeze-dried 72 h (−58°C, 0.035 mBar), ground to fine powder (<0.025 mm), stored −20°C.
- Standards: gallic acid, catechin, ellagic acid, quercetin-3-O-galactoside, mangiferin (≥98%).

**Water-ratio caution:** The source’s DES-2 is described as β-Ala:citric acid:H₂O 1:1:3. The paper’s acid form and the interpretation of its water ratio must be checked in the primary article before adapting it. In particular, using citric acid monohydrate while adding three external moles of water adds one more mole of crystallization water; that is 1:1:4 total water, not 1:1:3 total water. Neither interpretation is the current W20/W30/W40 recipe. The reported 2350 cP viscosity belongs to the paper’s own material and must not be assigned to the current mixtures without measurement.

**DES prepared (this is the key table for your project):**
| Code | HBA | HBD | Other | Molar ratio | Synthesis time (min) | Aspect | Viscosity (cP, 25°C) |
|---|---|---|---|---:|---:|---|---:|
| DES-1 | β-Ala | DL-malic acid | H2O | 1:1:3 | 85 | Clear light brown | 750±30 |
| **DES-2** | **β-Ala** | **Citric acid** | **H2O** | **1:1:3** | **120** | **Clear light brown** | **2350±25** |
| DES-3 | ChCl | Ethylene glycol | – | 1:2 | 20 | Clear colorless | 150±15 |
| DES-4 | ChCl | Glycerol | – | 1:2 | 25 | Clear colorless | 450±20 |

**DES prep details they took care of:** gravimetric preparation (±10^-4 g), closed glass vials, 70±2°C, stirred until homogeneous; stability checked by absence of macroscopic crystallization after 7 days at 25±2°C. Viscosity measured in thermostatic block (25±1°C), Brookfield LVDVII+, spindle LV4, 6 and 12 rpm, triplicate per speed.

**Extraction conditions:**
- Conventional: 80% EtOH or 80% MeOH, solid:solvent 1:60 g/mL (selected from preliminary experiments), magnetic stirring 800 rpm, 30 min, 25°C. Centrifuged 20,000 g, 30 min; supernatant concentrated at 40°C (rotavap).
- DES + agitation: same 1:60, 800 rpm, 30 min, 25°C; centrifuged 20,000 g, 30 min.
- UAE: 5 min, 19 mm solid tip, 60% amplitude (Fisherbrand 505, 500 W, 20 kHz). DES-UAE extracts centrifuged 20,000 g, 30 min.
- All extractions triplicate (n=3).

**Analysis (important for your project):**
- Before quantification: extracts diluted 1:4 with distilled water, loaded onto 1 g C18 SPE cartridges (conditioned), washed with 4 mL distilled water, eluted with 3 mL methanol acidified with 0.1% formic acid.
- TPC: Folin–Ciocalteu + Na2CO3, 760 nm, microplate reader; mg GAE/g DW.
- TFC: NaNO2/AlCl3/NaOH, 510 nm; mg CE/g DW.
- Antioxidant: DPPH (517 nm) and ABTS (734 nm), 30 min reaction; µmol TEAC/g DW.
- HPLC-DAD: Agilent 1200, Poroshell C18 (4.6×250 mm, 4 µm), gradient 0.1% formic acid in water (A) / 0.1% formic acid in acetonitrile (B), 0.7 mL/min, 20 µL injection, monitored 255/280/320/360 nm. Standards: gallic acid, catechin, mangiferin, quercetin-3-O-galactoside, ellagic acid (0.05–50 µg/mL).

**Key results:**
- TPC (peel): DES-1-AG and DES-4-US highest; extraction improved by factor ~3 (40% higher than conventional). DES-2-AG also high (β-alanine DESs effective). US did not always improve over agitation for viscous DES.
- TPC (seed): DES-3-AG highest 60.01±1.40 mg GAE/g DW; DES-1-AG 50.61±2.51 mg GAE/g DW (3–5× conventional). DES+US generally less efficient than DES+agitation for seed.
- **Mangiferin (peel): significantly increased with β-alanine based DES (reported 676.08±20.34 µg/g DW).** (Main paper highlight.)
- Viscosity mattered: DES-2 most viscous (2350 cP), which can hinder mass transfer; water in DES and/or agitation/US choices affected outcome.
- Theoretical finding: H-bond strength and solute-solvent solvation energy explained DES performance.

**What they took care of / lessons for you:**
- They used **preliminary experiments** to select 1:60 solid:solvent.
- They controlled DES water content (fixed molar ratio including water).
- They checked DES stability (no crystallization after 7 days).
- They noted **high viscosity of DES-2** as a practical limitation; water and temperature/process choice matter.
- They cleaned up extracts by SPE before HPLC/TPC/DPPH quantification.
- They compared DES against 80% EtOH/MeOH controls.
- They treated peel and seed separately (matrix matters).
- They used both DPPH and ABTS (not only one antioxidant assay).

**Limitations relative to your project:** mango peel/seed, not leaves; no BBD/DoE optimization of extraction factors; citric acid form reported as CA (not explicitly monohydrate) but molar ratio is the key; UAE was only 5 min at 60% amplitude (specific setting).

---

### B2. Abdul Rahman et al., 2024 (Malaysian Applied Biology) — Harumanis leaves NADES + UAE
**Citation:** Abdul Rahman AM, Peron RV, Abu Bakar AR, Jaafar MSS, Ang QY, Mohd Zainudin MA, Nik Daud NMA, Gunny AAN, Khairuddin NH. Ultrasonic-Assisted Extraction of Phenolic Compound From Harumanis Mango Leaves (Mangifera indica) Using Green Natural Deep Eutectic Solvents (NADESs). *Malaysian Applied Biology*. 2024;53(5):99-111. DOI: 10.55230/mabjournal.v53i5.3129.

**Mindset:** Green extraction of phenolics from Harumanis mango leaves (Perlis, Malaysia symbol/crop by-product) using NADES; compare with conventional solvents; then apply UAE to best NADES.

**NADES screened (20% water added to each):**
| NADES | HBA | HBD | Molar ratio | Water |
|---|---|---|---:|---:|
| NADES-1 | Sodium acetate | Glycerol | 1:3 | 20% |
| NADES-2 | Sodium acetate | Lactic acid | 1:3 | 20% |
| NADES-3 | Lactic acid | Glycerol | 1:3 | 20% |
| NADES-4 | Betaine | Glycerol | 1:2 | 20% |
| NADES-5 | Betaine | Lactic acid | 1:2 | 20% |

**Preparation:** heated at 70°C while stirring 500 rpm until transparent liquid (60–120 min); stored sealed in dark at room temp.

**Extraction (screening):** dried Harumanis mango leaves + DES, magnetic stirrer 500 rpm, 60°C, 90 min, liquid:solid 50:1 mL/g. Filtered (Whatman No.1). TPC by Folin–Ciocalteu.
**UAE (selected NADES):** NADES-3 at 1:50, 60°C, ultrasonic frequency 37 kHz, 60 min. Filtered.

**Results:** Highest TPC NADES-3 (lactic acid:glycerol) 135.74±2.1 mg GAE/g dw (screening); UAE+NADES-3 142.87 mg GAE/g dw. Conventional best 50% ethanol 133.09 mg GAE/g dw; 100% ethanol 67.18 mg GAE/g dw. Lowest NADES-1 32.76±1.02 mg GAE/g dw. Phytochemical screening of NADES-3 extract showed saponins, phenols, glycosides, tannins; antimicrobial activity on Gram-positive and Gram-negative bacteria.

**What they took care of:** screened multiple NADES; used same ratio/conditions for fair comparison; compared to conventional solvents; then intensified with UAE; measured TPC and did phytochemical/antimicrobial follow-up.

**Limitations for your project:** no mangiferin quantification, no DPPH, no RSM/DoE optimization, different NADES (no beta-alanine/citric acid).

---

### B3. Mohd Rosdan et al., 2026 (RSC Sustainable Food Technology) — mangiferin + TPC + DPPH + RSM (closest workflow)
**Citation:** Mohd Rosdan MDE, Awang MA, Benjamin MAZ, Saini A, Rushdy MNQ, Mudin H. Ultrasound-assisted extraction of mangiferin from *Mangifera pajang* Kosterm. fruit using a choline chloride-based natural deep eutectic solvent: optimisation and antidiabetic activity. *Sustainable Food Technol.* 2026;4:4436-4459. DOI: 10.1039/d5fb00655d.

**Mindset:** Underutilized Borneo fruit (*M. pajang*, bambangan) as sustainable source of mangiferin; green UAE + NADES; optimize by RSM; validate bioactivity (DPPH/antidiabetic) and in silico.

**Materials/prep:** *M. pajang* fruit pulp pretreated by ultrasound-assisted osmotic dehydration (UAOD: 30% sugar solution, ultrasonic bath 40 kHz 320 W, 50°C, 60 min), then dried 50°C 6 h, ground to 60 mesh (0.30 mm), stored amber airtight at room temp dark.

**NADES:** choline chloride:lactic acid 1:2 (87 g ChCl + 113 g lactic acid for 200 g), deionized water added, heated 70°C with magnetic stirring ~30 min until uniform/transparent; stored at room temp.

**Extraction:** probe sonicator (Q500, 13 mm probe) in NADES. OFAT screening: extraction time 5–25 min, solid-to-solvent 1:10–1:50 g/mL, ultrasonic amplitude 30–70%, duty cycle 74.07–86.96% (20 s on, 3–7 s off). Then RSM-CCD (Design-Expert 13), 3 factors, 3 levels, 17 runs:
- A extraction time (min): 5 / 10 / 15
- B solid-to-solvent ratio (g/mL): 1:20 / 1:30 / 1:40
- C ultrasonic amplitude (%): 40 / 50 / 60
Responses: TPC (mg GAE/g), TFC (mg RE/g), mangiferin content (mg/g).

**Analytics:**
- TPC: Folin–Ciocalteu (100 µL extract + 500 µL FC + 1.5 mL 20% Na2CO3, volume to 10 mL), dark RT 2 h, 765 nm; gallic acid standard.
- TFC: 1 mL extract + 1 mL 2% AlCl3, dark RT 15 min, 430 nm; rutin standard.
- Mangiferin content: determined (HPLC/assay per paper method; mangiferin reported as mg/g).
- DPPH: 1 mL sample + 1 mL 0.1 mM DPPH, dark 30 min, 517 nm (positive controls mangiferin/ascorbic acid). IC50 calculated.
- Also α-glucosidase assay, molecular docking, ADMET.

**Results:** OFAT found 10 min best among tested times etc. RSM-CCD optimized: **11.33 min, 1:28.52 g/mL, 51.41% amplitude** → TPC 53.02±1.57 mg GAE/g, TFC 17.26±1.13 mg RE/g, mangiferin 0.66±0.01 mg/g. DPPH IC50 117.58±2.19 µg/mL; antidiabetic IC50 90.54±1.60 µg/mL.

**What they took care of:** pretreated raw material (UAOD) and documented it; used OFAT before RSM to narrow ranges; used CCD with center points; validated model (ANOVA, R² etc.); measured 3 responses including mangiferin; used DW basis; stored extracts at 4°C; did bioactivity and in silico follow-up.

**Limitations for your project:** *M. pajang* fruit (not *M. indica* leaves); ChCl:lactic acid NADES (not beta-alanine/citric acid); UAE probe (not stirring); duty cycle/amplitude specific.

---

### B4. Zou et al., 2014 (Molecules) — classic mango-leaf mangiferin BBD
**Citation:** Zou TB, Xia EQ, He TP, Huang MY, Jia Q, Li HW. Ultrasound-Assisted Extraction of Mangiferin from Mango (Mangifera indica L.) Leaves Using Response Surface Methodology. *Molecules*. 2014;19:1411-1421. DOI: 10.3390/molecules19021411.

**Mindset:** Efficient UAE for mangiferin from mango leaves; optimize by single-factor then BBD RSM; quantify by HPLC-UV.

**Conditions:** UAE device 200 W, 40 kHz, temperature-controlled. 1.0 g leaf powder. Single-factor: ethanol 0–80%, L/S 10:1–50:1, temp 30–80°C, time 5–40 min. Fixed extraction temp 60°C for RSM.
**BBD (3 factors):** X1 ethanol concentration (20/40/60%), X2 liquid-to-solid (20:1/30:1/40:1), X3 time (15/20/25 min), 17 runs (12 factorial + 5 center points). Response = mangiferin yield (mg/g) by HPLC-UV.

**HPLC:** Agilent 1200, C18 250×4.6 mm 5 µm, methanol:0.1% phosphoric acid (30:70, v/v), 1.0 mL/min, 258 nm, 25°C, 20 µL.

**Results:** Single-factor best around 40% ethanol, 30:1, 60°C, 20 min. RSM optimal: **44% ethanol, 38:1, 19.2 min, 60°C**. Predicted 58.49 mg/g; experimental **58.46±1.27 mg/g**. Higher than microwave-assisted extraction (36.10 mg/g) cited.

**Care taken:** single-factor before RSM; triplicate confirmation at optimum; randomized runs; ANOVA/lack-of-fit checked; HPLC quantification.

**Limit for your project:** conventional ethanol solvent, no DES, no TPC/DPPH.

---

### B5. Corrales et al., 2026 (J Separation Science) — mango leaves, Taguchi+BBD, mangiferin + DPPH
**Citation:** Corrales et al. Sustainable Extraction of Mangiferin From Mango Leaves Using Taguchi and Box‐Behnken Optimization... *J Sep Sci*. 2026. DOI: 10.1002/jssc.70500 (Wiley). (Abstract/snippet accessed.)

**Mindset:** optimize aqueous-ethanolic maceration for mangiferin from mango leaves; screen by Taguchi, optimize by BBD; characterize biochemistry and antioxidant.

**Design:** maceration 1:40 solid:liquid (5 g dried leaves + 200 mL aqueous ethanol). Taguchi screened temperature (30/40/50°C), time (3/7.5/12 h), agitation speed (100/125/150 rpm), ethanol (20/50/80% v/v). BBD (Design-Expert 12.0, 15 runs, 3 center points) optimized temperature, time, ethanol %.

**Results:** Taguchi best run: 50°C, 7.5 h, 100 rpm, 80% ethanol → 39.87±0.35 mg/g DW mangiferin. BBD optimum: **39.9°C, 8 h, 80% v/v ethanol** → **41.60 mg/g DW mangiferin**. TP 4.36 mg GAE/g DW, reducing sugars 73.12 mg/g, low protein. DPPH: 87.74% inhibition at 400 µg/mL, IC50 225 µg/mL.

**Care taken:** two-stage design (screening then optimization), center points, confirmation of model, biochemical profiling, DPPH IC50.

---

### B6. Razali et al., 2026 (J Sci Food Agric; metadata to verify) — Harumanis leaves, NaDES, RSM, TPC/TFC/DPPH
**Citation:** Razali S, Ismail NA, Danish M, Che Zain MS. Optimization of ultrasound-assisted extraction using natural deep eutectic solvents for the green production of a polyphenol-enriched antioxidant extract from 'Harumanis' mango (Mangifera indica L.) leaves. *J Sci Food Agric*. 2026 (online ahead of print). DOI: 10.1002/jsfa.71191. PMID: 42963891.

> **Citation status:** Author list, journal metadata, DOI/title match and abstract-derived units/results remain provisional in this dossier and must be checked against the publisher’s primary record/full text before formal citation or quantitative comparison.

**Mindset:** green NaDES-UAE for Harumanis leaves; screen factors then RSM.

**Factors studied:** extraction time (20–60 min), temperature (30–70°C), solid-to-liquid ratio (1:20–1:60 w/v), water content (20–60%), HBA:HBD molar ratio (1:1–1:5). NaDES: CCG (choline chloride:glycerol), CCP (choline chloride:1,2-propanediol), UG (urea:glycerol).
**Optimized:** UG 29 min, 70°C, 1:60 w/v, 40% water, 1:3; CCG 40 min, 43°C, 1:60 w/v, 50% water, 1:5; CCP 50 min, 70°C, 1:60 w/v, 50% water, 1:4.
**Best (CCP):** TPC 13.49±0.54 µg GAE/g DW, TFC 37.50±0.98 µg QE/g DW, DPPH IC50 527.01±18.45 µg/mL. RSM significantly improved TPC and DPPH (not TFC).

**Care taken:** compared 3 NaDES systems; included water content and molar ratio as factors (very relevant to your water question); single-factor then RSM; used DPPH IC50.

**Note:** TPC units reported as µg GAE/g DW in abstract (unusually low compared to other studies reporting mg GAE/g) — verify in full text before comparing.

---

### B7. Lim et al., 2020 (SN Applied Sciences) — *M. pajang* peel, DES antioxidant
**Citation:** Ling JKU, Chan YS, Nandong J. Extraction of antioxidant compounds from the wastes of Mangifera pajang fruit: a comparative study using aqueous ethanol and deep eutectic solvent. *SN Appl Sci*. 2020;2:1365. DOI: 10.1007/s42452-020-3153-x.

**Mindset:** compare DES vs aqueous ethanol for antioxidant extraction from *M. pajang* peel/fruit wastes.
**Key result:** ChCl:glycerol best among DES; CHCL-GLY 1:2 with 20% water gave 11.48±0.09 mg AEAC/g, slightly better than aqueous ethanol (10.46±0.13). Water addition (10–50%) and molar ratio tuned.

**Care taken:** screened HBDs, then optimized molar ratio and water; compared to aqueous ethanol control.

---

### B8. HPTLC/TLC for mangiferin (mango leaves) — reported methods

| Source | Matrix | Plate/mobile phase | Detection / notes |
|---|---|---|---|
| **Settharaksa et al. (CMU/Naresuan context, HPTLC mangiferin in young mango leaves)** https://cmuj.cmu.ac.th/nlsc/journal/article/697 | Young *M. indica* leaf extracts (50% ethanol maceration) | Silica gel 60 F254; **ethyl acetate : acetic acid : formic acid : water = 10 : 0.5 : 0.5 : 1.5 (v/v/v/v)**; saturation 30 min; develop 80 mm | Scanned 254 nm (TLC scanner 3). Slit 6.00×0.45 mm. Mangiferin standard 0.25–1.25 µg/band. Rf reported as **0.32** corresponding to mangiferin standard. Also measured TPC (Folin–Ciocalteu, 765 nm), TFC, DPPH ABTS FRAP. Mangiferin content range 105.18–197.32 mg/g extract depending on cultivar. |
| **Your project’s TLC note (SSRU method reference you provided)** http://journalgrad.ssru.ac.th/index.php/5-05/article/download/123/96 | Mangiferin from mango leaves | **Ethyl acetate : acetone : formic acid : water = 8 : 2 : 1 : 1** (as used by you) | You reported Rf 0.46 in one trial. Use co-spot, blank, dilution for confirmation. |
| **Common HPTLC mangiferin systems (literature practice, use with verification)** | Mangiferin/xanthones | Ethyl acetate : glacial acetic acid : formic acid : water (e.g. 10:1.1:1.1:2.7 or 100:11:11:26 variants) | 254/258 nm densitometry; validate with standard spectrum overlay. |

**Practical TLC/HPTLC care (from methods above):** same-plate standard; co-spot; process blank; narrow bands; dry between passes; chamber saturation; record Rf = spot distance/solvent front distance; scan at mangiferin λmax (~254–258 nm) for HPTLC; use calibration curve for quantification.

---

## C. What researchers had in mind, and what they took care of (synthesis)

### C1. What they were trying to achieve
- **Green-solvent replacement:** replace MeOH/EtOH/organic solvents with DES/NADES (Ojeda, Abdul Rahman, Lim, Mohd Rosdan, Razali).
- **Maximize mangiferin/phenolics:** optimize conditions (solvent composition, ratio, temperature, time, amplitude) using single-factor + RSM/BBD/CCD/Taguchi (Zou, Adin, Corrales, Mohd Rosdan, Razali).
- **Prove function, not just yield:** pair extraction with antioxidant (DPPH/ABTS/FRAP), TPC/TFC, and sometimes antimicrobial/antidiabetic/in silico endpoints (Ojeda, Mohd Rosdan, Corrales).
- **Understand mechanism:** Ojeda used DFT/QTAIM to explain H-bond/viscosity/solvation effects.

### C2. What they took care of (critical practices)
1. **DES preparation & stability:** weigh accurately, heat/stir until homogeneous, record synthesis time/temperature, check crystallization after storage (Ojeda 7 days; Abdul Rahman stored sealed dark).
2. **Water control:** water was explicitly controlled/reported (Ojeda molar water 1:1:3; Abdul Rahman 20% added water; Razali 20–60% water factor; Lim 20% water best). *This is central to your project.*
3. **Viscosity/mass transfer:** high viscosity reduces extraction (Ojeda DES-2 2350 cP); temperature, water, agitation/US used to manage it.
4. **Matrix-specificity:** peel vs seed gave different best DES (Ojeda); leaves differ from peel/fruit (multiple studies). Do not transfer optima blindly.
5. **Controls/comparators:** conventional solvent controls (80% EtOH/MeOH, aqueous ethanol) used by Ojeda, Abdul Rahman, Lim, Zou.
6. **DoE discipline:** OFAT screening before RSM (Mohd Rosdan, Razali); BBD/CCD with center points; ANOVA/lack-of-fit/residuals; confirmation run at predicted optimum (Zou confirmed 58.46 vs 58.49 mg/g).
7. **Consistent basis:** report DW basis; record solid:liquid ratio, temperature, time, particle size, storage.
8. **Sample cleanup before analysis:** Ojeda used C18 SPE cleanup before HPLC/TPC/DPPH.
9. **Analytical specificity:** HPLC-UV/HPLC-DAD for mangiferin quantification (Zou 258 nm; Ojeda HPLC-DAD); HPTLC with standard co-migration (Settharaksa). TLC Rf alone is not proof of purity/yield.
10. **Antioxidant assay controls:** DPPH blank/control, dark incubation (30 min common), wavelength 517 nm; IC50 or TEAC/% inhibition clearly defined.
11. **TPC interpretation:** Folin–Ciocalteu is a reducing-capacity assay (gallic acid equivalents), not mangiferin-specific.
12. **Replicates:** triplicate extractions/measurements common.

### C3. Common pitfalls (relevant to your notes)
- Treating paste/evaporated mass as pure mangiferin (wrong; DES components remain).
- Assuming 10 g DES = 10 mL (wrong without density).
- Using TLC Rf match as purity/yield proof (insufficient).
- Ignoring DES matrix effect in DPPH/TPC.
- Changing water without accounting for citric acid monohydrate crystallization water.
- Comparing paste-based IC50 across runs with changing DES/water.
- Running center points as re-injections instead of independent extractions.
- Not documenting temperature, light/heat history, or evaporation losses.

---

## D. What this means specifically for YOUR project

### What is novel/defensible in your setup
- **Related solvent family to Ojeda DES-2** (β-Ala + citric acid + water 1:1:3), but the current project uses ***M. indica* leaves** (not peel/seed) and new **20/30/40 wt% total-water** formulations. The current formulation’s phase behaviour, viscosity and agitation method must be characterized/approved; do not transfer literature properties as if measured for this mixture.
- The project proposes assessing **mangiferin + TPC + DPPH** together (like Mohd Rosdan’s response set); confirm the exact DPPH response definition/units against the approved Design-Expert export before describing it as the selected endpoint.

### What to be careful about (highest risk)
1. **DES-2 is viscous** (2350 cP at 25°C, Ojeda). Your 30–60°C range is sensible; document handling.
2. **Water definition:** keep total-water accounting explicit (citric acid monohydrate). This is a strength if documented well.
3. **Mangiferin quantification:** use validated HPTLC densitometry or HPLC (not TLC alone). Include recovery/matrix checks.
4. **Matrix effects in DPPH/TPC:** DES blanks and colour blanks are mandatory.
5. **No fake “best” claim:** 20/30/40 wt% are your experimental levels, not literature-proven optima.
6. **Confirmation:** after BBD optimum, run independent confirmations (and preferably an ethanol comparator).

### Suggested comparators from literature (for discussion/confirmation)
- 80% ethanol or 50% ethanol (common mango-leaf comparators; Zou/Adin/Corrales/Abdul Rahman contexts).
- Optional: ChCl:glycerol NADES (widely used benchmark in mango DES studies).

---

## E. Source list (web sources used)
1. Ojeda GA et al., 2023, *Heliyon* (PMC). https://pmc.ncbi.nlm.nih.gov/articles/PMC10360955/
2. Abdul Rahman AM et al., 2024, *Malaysian Applied Biology*. https://jms.mabjournal.com/index.php/mab/article/view/3129
3. Mohd Rosdan MDE et al., 2026, *RSC Sustainable Food Technology*. https://pubs.rsc.org/en/content/articlehtml/2026/fb/d5fb00655d
4. Zou TB et al., 2014, *Molecules*. https://doi.org/10.3390/molecules19021411 / https://pmc.ncbi.nlm.nih.gov/articles/PMC6271060/
5. Razali S et al., 2026, *J Sci Food Agric* (PubMed). https://pubmed.ncbi.nlm.nih.gov/42963891/
6. Rizki et al., Harumanis young leaves NADES mangiferin (UI Scholar record). https://scholar.ui.ac.id/en/publications/green-extraction-of-mangiferin-from-mangifera-indica-l-cv-haruman/
7. Corrales et al., 2026, *J Sep Sci* (Wiley). https://analyticalsciencejournals.onlinelibrary.wiley.com/doi/10.1002/jssc.70500
8. Adin SN et al., *Pharmacognosy Research* BBD mangiferin (abstract). https://www.phcogres.com/article/15/1/84
9. Loan NTT et al., 2021, *Processes* (MDPI). https://doi.org/10.3390/pr9050852
10. Lim JKU et al., 2020, *SN Applied Sciences*. https://link.springer.com/article/10.1007/s42452-020-3153-x
11. Settharaksa et al., young mango leaf HPTLC/TPC/antioxidant (CMU/Naresuan). https://cmuj.cmu.ac.th/nlsc/journal/article/697
12. Vo TP et al., mango peel DES-UAE (RSC, referenced in search). https://pubs.rsc.org/en/content/articlehtml/2023/fb/d3fb00020f
13. Cabezudo et al., 2026, *Sustainable Food Technology* (mango criollo DES-UAE). https://pubs.rsc.org/fb/article/4/1/470/1248879/Green-extraction-of-phenolic-compounds-and

*Search-limit note:* Results above are based on web sources retrieved on 2026-12-12. Some recent papers were abstract-only accessible. For full methods/figures/tables, open the DOI/PMC links.
