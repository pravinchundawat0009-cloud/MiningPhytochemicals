# Mangiferin Extraction from *Mangifera indica* Leaves Using a Deep Eutectic Solvent (DES)
## ARCHIVED / SUPERSEDED DRAFT — NOT FOR EXECUTION

> **ARCHIVE ONLY — DO NOT EXECUTE.** This file is superseded by `Project_Completion_Package.md` and `LEGACY_DOE_NOTICE.md`. It describes a different 15-run design, an ambiguous 1:1:3 water recipe using citric acid monohydrate, and literature-derived operating values including 800 rpm. None is approved as the current project method. The current screenshot-aligned 17-run schedule itself still needs comparison with the approved Design-Expert export; agitation/equipment settings, assay acceptance criteria and supervisor approval are pending. This archived draft is retained only for provenance.

---

## 1. Objective
To extract **mangiferin** from ***Mangifera indica* leaves** using a **β-alanine : citric acid monohydrate : water** deep eutectic solvent (DES), optimize the extraction using a **Box–Behnken Design (BBD) in Design-Expert** (magnetic-stirring extraction), and evaluate extracts by **TLC → HPTLC** (mangiferin identification/quantification), **mangiferin yield**, **total phenolic content (TPC)**, and **DPPH radical scavenging activity**.

---

## 2. Reference (DES composition / water ratio source)
The DES composition and water ratio are taken from:

- **Ojeda, G. A., Vallejos, M. M., Sgroppo, S. C., Sánchez-Moreno, C., & de Ancos, B. (2023).** *Enhanced extraction of phenolic compounds from mango by-products using deep eutectic solvents.* **Heliyon, 9(6), e16912.** https://doi.org/10.1016/j.heliyon.2023.e16912

Key parameters adopted from this paper (Table 1 / Methods):
- **DES-2:** HBA = β-alanine (β-Ala), HBD = citric acid (CA), Other = H2O
- **Molar ratio (β-Ala : CA : H2O) = 1 : 1 : 3**  ← *water ratio taken from this Heliyon article*
- Preparation: mix components at the desired molar ratio under constant agitation at **70 ± 2 °C** until a homogeneous clear liquid forms (DES-2 synthesis time reported ~120 min).
- Reported DES-2 properties: clear light brown; viscosity 2350 ± 25 cP (25 °C).
- Reference extraction conditions in the paper (baseline): solid:solvent **1:60 (g:mL)**, magnetic stirring **800 rpm, 30 min, 25 °C** (and/or UAE), centrifugation **20,000 g, 30 min**.
- The paper notes water in the DES reduces viscosity and can improve mass transfer (relevant to the fixed 1:1:3 water ratio).

> **Historical water-accounting warning:** The cited paper reports citric acid (not explicitly the monohydrate used in this old draft). In the example below, 0.1 mol citric acid monohydrate contributes 0.1 mol crystallization water, in addition to the 0.3 mol externally added water. That is 0.4 mol total water per 0.1 mol of each dry component (1:1:4 when counted as total water), if the recipe means three moles added. It is not the current W20/W30/W40 formulation. Do not use this substitution as a current recipe.

---

## 3. Materials & Equipment

### 3.1 Plant material (leaves)
- Fresh, healthy *Mangifera indica* leaves (record cultivar/variety, age, collection location/date).
- Wash with potable water, drain.
- Dry (shade-dry at ambient temperature until constant weight, or freeze-dry; the Heliyon paper freeze-dried at −58 °C, 0.035 mBar for 72 h).
- Grind to a fine powder (target ≤ 0.5 mm; paper used < 0.025 mm) and sieve for uniformity.
- Store in an airtight, light-protected container at −20 °C (or desiccated at 4 °C) until use. Record moisture content.

### 3.2 Chemicals / reagents
- β-Alanine (≥99%, MW 89.09 g/mol)
- Citric acid monohydrate (≥99.5%, MW 210.14 g/mol) — *monohydrate form as specified*
- Distilled/deionized water
- Mangiferin reference standard (≥98%)
- Gallic acid standard (for TPC calibration)
- Trolox or ascorbic acid (optional DPPH positive control)
- Folin–Ciocalteu reagent
- Sodium carbonate (Na2CO3) (for 7.5% w/v solution)
- DPPH (2,2-diphenyl-1-picrylhydrazyl)
- Methanol (analytical/HPLC grade)
- TLC/HPTLC solvents (analytical grade): ethyl acetate, glacial acetic acid, formic acid, water
- Formic acid (0.1%) in methanol (for SPE elution, if used)
- HPTLC plates: silica gel 60 F254 (Merck or equivalent), 20 × 10 cm

### 3.3 Equipment
- Analytical balance (±0.0001 g)
- Magnetic hotplate stirrer + magnetic stir bars (for DES prep and extraction)
- Thermometer / temperature probe
- Closed glass vials/beakers/conical flasks
- Centrifuge (capable of ≥ 5,000 g; paper used 20,000 g for 30 min)
- Micropipettes, volumetric flasks
- UV-Vis spectrophotometer / microplate reader
- HPTLC system: applicator (e.g. CAMAG Linomat), twin-trough developing chamber, TLC scanner/densitometer (e.g. CAMAG TLC Scanner), UV cabinet (254/366 nm)
- Vortex mixer, 0.22/0.45 µm syringe filters

---

## 4. DES Preparation (fixed composition — Heliyon water ratio)

**Archived DES-2 example (historical recipe only; not current W20/W30/W40)**

1. Calculate masses for the desired batch size. Example for ~0.1 mol batch:
   - β-Alanine (1 mol part): 0.1 mol × 89.09 g/mol = **8.909 g**
   - Citric acid monohydrate (1 mol part): 0.1 mol × 210.14 g/mol = **21.014 g**
   - Water (3 mol parts): 0.3 mol × 18.015 g/mol = **5.405 g** (≈ 5.41 mL)
   - Scale as needed (keep molar ratio 1:1:3).
2. Weigh components into a closed glass vial/beaker.
3. Heat at **70 ± 2 °C** under constant magnetic stirring until a **homogeneous, clear (light brown) liquid** forms (expect ~90–120 min; paper reported 120 min for DES-2).
4. Cool to room temperature. Confirm stability (no crystallization/phase separation after 24–72 h at 25 ± 2 °C).
5. Store sealed, protected from moisture change. Label (composition, molar ratio, date, batch).

> **Viscosity note:** DES-2 is viscous (~2350 cP per paper). The fixed 1:1:3 water ratio and extraction temperatures of 30–60 °C (DoE) help reduce viscosity and improve mass transfer.

---

## 5. Extraction Procedure (Magnetic Stirring) — run per DoE matrix

**Fixed settings (held constant across all runs):**
- Plant material: *M. indica* leaf powder (same batch, same particle size)
- DES: β-Ala : citric acid monohydrate : H2O = 1:1:3 (DES-2)
- Extraction mode: **magnetic stirring**
- Historical literature reference only: **800 rpm** appears in the cited paper; it is **not an approved project setting**.
- Historical literature reference only: 20,000 ×g, 30 min is reported in the cited paper; it is **not a project instruction**. Use no centrifuge setting without rotor/tube/equipment-manual and supervisor approval.

**Per-run steps:**
1. Weigh dried *M. indica* leaf powder into an extraction vessel (e.g. 0.5 g; adjust to vessel, but keep ratio exact).
2. Add DES-2 at the run's **solid-to-liquid ratio (A)** (g:mL).
3. The old 800-rpm procedure is archived and must not be used for the current study. The approved agitation method, vessel, setting and timer rule are not specified in this superseded file.
4. Transfer to centrifuge tubes; centrifuge (20,000 g, 30 min, or consistent alternative) to separate supernatant.
5. The historical draft describes a DES-containing supernatant; it does not establish a validated separation protocol. Do not use these old centrifugation instructions for the current study.
6. For analysis, dilute an aliquot (e.g. 1:4 with water/methanol as compatible) and/or SPE-clean (C18: condition per manufacturer; load; wash with 4 mL water; elute with 3 mL methanol + 0.1% formic acid, per paper). Filter (0.22/0.45 µm) before HPTLC/quantification.
7. Store extracts at −20 °C in amber vials until analysis.

---

## 6. Design of Experiment (DoE) — Design-Expert, Box–Behnken

### 6.1 Design summary
- **Software:** Design-Expert (Stat-Ease) — Response Surface → Box–Behnken
- **Design:** Box–Behnken Design (BBD)
- **Factors:** 3 numeric
- **Levels:** 3 each (-1, 0, +1)
- **Runs:** 15 total (12 edge points + 3 center-point replicates)
- **Model:** Quadratic response surface
  `Y = β0 + β1A + β2B + β3C + β11A² + β22B² + β33C² + β12AB + β13AC + β23BC + ε`

### 6.2 Factors and levels (enter these in Design-Expert)
| Factor | Name | Units | Type | Low (-1) | Center (0) | High (+1) |
|---:|---|---|---|---:|---:|---:|
| A | Solid-to-liquid ratio | g:mL | Numeric | 1:30 | 1:50 | 1:70 |
| B | Extraction time | min | Numeric | 15 | 30 | 45 |
| C | Extraction temperature | deg C | Numeric | 30 | 45 | 60 |

**Rationale:** Paper baseline was 1:60 g:mL, 30 min, 25 °C (stirring). Ranges bracket the baseline and exploit temperature to reduce DES-2 viscosity while staying within a mild range for phenolic/mangiferin stability.

**Fixed:** DES composition (β-Ala : citric acid monohydrate : H2O = 1:1:3), leaves (same batch), particle size, stirring mode/speed (800 rpm).

### 6.3 Responses (enter in Design-Expert)
| Response | Name | Units |
|---:|---|---|
| R1 | Mangiferin yield | mg/g DW |
| R2 | Total phenolic content (TPC) | mg GAE/g DW |
| R3 | DPPH antioxidant activity | % inhibition (at fixed conc.) or IC50 (µg/mL) — use one consistently |

### 6.4 Archived DoE matrix files (not current; do not execute)
- `DoE_BBD_DesignExpert_Leaves_Stirring.csv` — **randomized run order** (use this for execution)
- `DoE_BBD_DesignExpert_Leaves_Stirring_StdOrder.csv` — standard order (reference)

Columns: `Std, Run, A:Solid-to-liquid ratio (g:mL), B:Extraction time (min), C:Extraction temperature (degC), R1/R2/R3, Space Type, Notes`.

### 6.5 Design-Expert setup (step-by-step)
1. Open Design-Expert → **File > New Design** → **Response Surface > Box-Behnken**.
2. Set **Numeric factors = 3**. Enter A/B/C names, units, and low/high levels exactly as in Section 6.2.
3. Set **Responses = 3**. Enter R1–R3 names/units as in Section 6.3.
4. Choose blocks = 1, no replicates beyond default (BBD gives 3 center points). Click Continue/Finish.
5. Design-Expert generates the design (you can use its randomized run order, or follow the provided CSV). Ensure runs are performed in randomized order to minimize bias.
6. Perform extractions per Section 5 and record R1–R3.
7. **Analysis (per response):** Fit model = Quadratic → ANOVA (model significant p < 0.05; lack-of-fit not significant p > 0.05); check R², adjusted R², predicted R² (difference < 0.2), Adeq Precision > 4; inspect residual plots (normal plot, residuals vs predicted, residuals vs run).
8. **Optimization:** Numerical optimization — maximize R1 (mangiferin yield), maximize R2 (TPC), maximize DPPH activity (or minimize IC50). Confirm with a validation experiment at the predicted optimum.

---

## 7. Sample Preparation for Analysis
- Use a consistent aliquot of each DES extract. Dilute with methanol/water to fall within calibration ranges.
- For TLC/HPTLC, a methanolic dilution/eluate (optionally after C18 SPE cleanup as in the paper) gives sharper bands.
- **Mangiferin standard stock:** e.g. 1.0 mg/mL in methanol (sonicate to dissolve). Prepare working standards (e.g. 50, 100, 200, 400, 600, 800 µg/mL for spotting, or as appropriate for HPTLC linear range).

---

## 8. TLC → HPTLC (Mangiferin)

### 8.1 TLC (qualitative screening — run first)
**Purpose:** confirm mangiferin presence and verify mobile phase before HPTLC.

- **Stationary phase:** Silica gel 60 F254 TLC plate.
- **Sample application:** 5–10 µL of extract and mangiferin standard as spots/bands.
- **Mobile phase (recommended for mangiferin):** **Ethyl acetate : glacial acetic acid : formic acid : water (10 : 1.1 : 1.1 : 2.7, v/v/v/v)**.
  - Alternative: Ethyl acetate : methanol : formic acid : water (8 : 1 : 0.5 : 0.5, v/v/v/v) — optimize if needed.
- **Development:** Saturate twin-trough chamber 15–20 min; develop to ~8 cm; air-dry.
- **Detection:** UV 254 nm and 366 nm. Mangiferin appears as a characteristic band (dark quench at 254 nm; yellowish/fluorescent under 366 nm depending on conditions). Compare **Rf** and color with mangiferin standard. Optional derivatization: NP/PEG reagent.
- **Acceptance:** extract shows a band at the same Rf and UV/visual character as the mangiferin standard.

### 8.2 HPTLC (quantitative — mangiferin yield)
**Purpose:** densitometric quantification of mangiferin.

- **Plate:** HPTLC silica gel 60 F254 (20 × 10 cm). Pre-wash with methanol and activate (100 °C, 10–15 min) if required.
- **Application:** bandwise with applicator (e.g. CAMAG Linomat 5), 6–8 mm bands. Apply mangiferin calibration levels (e.g. 100–800 ng/band, 5–6 levels, in triplicate) and sample bands.
- **Mobile phase:** Ethyl acetate : glacial acetic acid : formic acid : water (10 : 1.1 : 1.1 : 2.7, v/v/v/v). Chamber saturation ~20 min at 25 ± 2 °C.
- **Development distance:** 80 mm. Dry the plate (warm air).
- **Documentation:** image at 254 nm and 366 nm.
- **Densitometric scanning:** TLC scanner in absorbance/reflectance mode at **λ = 254 nm** (or mangiferin λmax ~257–258 nm after spectrum scan 200–400 nm). Slit dimension per instrument default (e.g. 5 × 0.2 mm).
- **Calibration:** peak area vs. amount (ng/band); linear regression (r² ≥ 0.995). Verify specificity by overlaying UV spectra of standard and sample peak.

**Mangiferin yield calculation:**
- From calibration curve, obtain mangiferin in the applied sample.
- `Mangiferin yield (mg/g DW) = (C × V × DF) / m`
  - `C` = concentration of mangiferin in extract (mg/mL)
  - `V` = total extract volume recovered (mL)
  - `DF` = dilution factor
  - `m` = dry weight of leaf powder extracted (g)

Report as **mg mangiferin / g dry leaf weight (DW)** (and optionally % w/w).

---

## 9. Total Phenolic Content (TPC) — Folin–Ciocalteu
(Based on Heliyon paper method, Section 2.6.1)

1. Gallic acid calibration standards (e.g. 0–200 µg/mL).
2. Mix sample/standard with Folin–Ciocalteu reagent and Na2CO3 (e.g. 7.5% w/v). Example microplate proportion: 20 µL sample + 100 µL FC (diluted) + 80 µL Na2CO3 (adapt to your lab SOP).
3. Incubate in dark 30 min at room temperature.
4. Read absorbance at **760 nm** against reagent blank.
5. Calculate from gallic acid curve.

**Result:** **mg GAE/g DW**. Run in triplicate (n = 3).

---

## 10. DPPH Radical Scavenging Assay
(Based on Heliyon paper method, Section 2.6.3)

1. Prepare fresh DPPH• in methanol (e.g. 0.1 mM; absorbance ~0.9–1.0 at 517 nm).
2. Mix diluted extract (or Trolox/ascorbic acid control) with DPPH• solution.
3. Incubate in dark **30 min** at room temperature.
4. Read absorbance at **517 nm**.

**% Inhibition:** `[(A_control − A_sample) / A_control] × 100`
- `A_control` = DPPH + solvent (no extract)
- `A_sample` = DPPH + extract

**Report (be consistent across all runs):** % inhibition at a fixed extract concentration **and/or** IC50 (µg/mL) from a dose–response curve **and/or** TEAC (µmol Trolox eq/g DW). Run in triplicate (n = 3) with positive control.

---

## 11. Data Recording & Analysis
- Record per run: actual A/B/C, extract volume, R1 mangiferin yield (mg/g DW), R2 TPC (mg GAE/g DW), R3 DPPH, observations (color, viscosity, phase separation).
- Use `DoE_BBD_DesignExpert_Leaves_Stirring.csv` for execution and data entry.
- Analyze in Design-Expert: quadratic model, ANOVA, diagnostics, contour/3D plots, multi-response optimization, confirmation run.

---

## 12. Safety & Practical Notes
- Work in a fume hood for organic solvents (methanol, ethyl acetate, acetic/formic acid). PPE: lab coat, gloves, goggles.
- Methanol is toxic; DPPH is harmful — avoid inhalation/skin contact.
- DES prep at 70 °C: use heat-resistant glassware; do not seal tightly under pressure.
- DES-2 is viscous — warm slightly and/or dilute before pipetting for reproducibility.
- If centrifuge cannot reach 20,000 g, use the maximum available speed but keep it identical for all 15 runs (document the deviation).
- Keep plant batch, particle size, stirring speed, and DES batch consistent across the DoE.

---

## 13. Run Sheet (summary)
Use `DoE_BBD_DesignExpert_Leaves_Stirring.csv` (randomized run order). Summary of levels:

| Factor | -1 | 0 | +1 |
|---|---:|---:|---:|
| A: Solid-to-liquid ratio (g:mL) | 1:30 | 1:50 | 1:70 |
| B: Extraction time (min) | 15 | 30 | 45 |
| C: Extraction temperature (°C) | 30 | 45 | 60 |

---

## 14. References
1. Ojeda, G. A., Vallejos, M. M., Sgroppo, S. C., Sánchez-Moreno, C., & de Ancos, B. (2023). Enhanced extraction of phenolic compounds from mango by-products using deep eutectic solvents. *Heliyon, 9*(6), e16912. https://doi.org/10.1016/j.heliyon.2023.e16912  *(source of DES-2 composition and water ratio 1:1:3)*.
2. Zou, T.-B., et al. (2014). Ultrasound-Assisted Extraction of Mangiferin from Mango (*Mangifera indica* L.) Leaves Using Response Surface Methodology. *Molecules, 19*, 1411–1421. https://doi.org/10.3390/molecules19021411  *(BBD/RSM reference for mangiferin extraction from leaves)*.
3. Sachin, S. S., et al. (2014) / standard mangiferin HPTLC/TLC practice; see also USP/validated HPTLC methods for mangiferin (ethyl acetate:formic acid:acetic acid:water systems).
