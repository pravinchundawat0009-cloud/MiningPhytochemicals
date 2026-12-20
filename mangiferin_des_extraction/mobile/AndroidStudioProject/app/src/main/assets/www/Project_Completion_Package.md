# Project Completion Package
## NADES Extraction of Mangiferin from *Mangifera indica* Leaves (β-alanine / citric acid monohydrate / water)

> **Status: planning package — not wet-lab authorization.** This version corrects the templates and aligns the app/CSV run order with the latest recorded Design-Expert screenshot. Before physical work, compare it with the approved Design-Expert export and obtain the required supervisor/equipment, safety and method approvals. The agitation method/setting, approved DPPH response definition (candidate IC50 only), concentration basis and validated matrix-correction rule remain **pending**.
>
> **Evidence boundary:** No physical extraction, analytical measurement, model fit, optimum, purification or independent confirmation is established here. Response fields are blank. Example calculations are illustrative only; literature and user-reported observations are not project measurements. Do not treat planned values as approved settings or results.

---

## 0. Scope and non-negotiable definitions (carry forward)

### 0.1 Objective
Develop a **β-alanine : citric acid monohydrate : water** solvent system for extracting compounds from **mango leaves**. Evaluate:
- **R1 — Mangiferin extraction yield** (mg mangiferin / g dry leaf)
- **R2 — Total phenolic content, TPC** (mg GAE / g dry leaf)
- **R3 — Candidate DPPH IC50** (µg/mL) is a provisional template endpoint only. Confirm the response and units against the approved Design-Expert export and supervisor decision before data entry; define and validate one concentration basis and matrix rule before any DOE. Percent inhibition is an intermediate dose-response measure. If the approved plan specifies a different R3, update the software, templates and all documents before measuring.

The best solvent is **not necessarily the thinnest**; it must give reliable extraction performance under defined conditions.

### 0.2 Fixed system (this project)
- **HBA/HBD pair:** β-alanine : citric acid monohydrate = **1:1 molar ratio** (fixed).
- **Water variable:** **total water = 20, 30, 40 wt%** (experimental levels; *not* published optima for this exact system). The current mixture’s eutectic/phase behaviour and viscosity are not established by the recipe alone.
- **Total water definition (must be used everywhere):**

  `Total water wt% = 100 × (added water + ingredient water) / (final leaf-free solvent mass)`

  Citric acid monohydrate contributes crystallization water; this must be included.
- **Plant material:** *Mangifera indica* leaves (one documented batch for the DOE; record cultivar/age/location/date/moisture definition).
- **Extraction scale (DOE):** **0.500 g leaf powder (as weighed, moisture-documented) + 10.000 g solvent** (20:1 solvent-to-leaf mass ratio), conditional on workable mixing and sufficient recovered sample.
- **DOE design:** 3-factor **Box–Behnken Design (BBD)**, 17 runs (12 edge + 5 center points), with a screenshot-aligned draft order. The approved Design-Expert export is still required to confirm run/standard IDs before execution.

### 0.3 Sample types — keep distinct (never interchange)
| Sample type | Contents | What it can tell you | What it CANNOT be used to claim |
|---|---|---|---|
| **Unspiked solvent / placebo / process blank** | β-alanine + citric acid monohydrate + water (treated like extraction, no leaves) | Formulation behaviour, viscosity, analytical background/matrix interference | Extraction yield, mangiferin content of leaves |
| **Mangiferin-spiked DES** | Solvent + known mangiferin amount | Solubility, sample prep, stability, recovery/matrix checks | Extraction yield from mango leaves |
| **Mango-leaf extract** | Solvent after extraction of mango leaves | Actual extraction performance | Purity/isolation without validated method |
| **Heat-concentrated paste** | Concentrated version of one of the above | Only interpretable with source + heating/mass history | Isolated mangiferin, dry plant-extract mass, DES removal, yield |

**Rules:**
- “A spiked DES experiment does not measure extraction yield from mango leaves.”
- “Paste ≠ isolated mangiferin.” Evaporation removes mainly water; it does **not** remove β-alanine and citric acid.
- “Do not assume 10 g DES equals 10 mL.” Use measured volumes/masses/densities as appropriate.

---

## 1. Step 1 — Identify and label every sample correctly

### 1.1 Labeling scheme (use for every container)
Use a unique Sample ID with this structure:

`<TYPE>-<WATER>-<RUN/REP>-<YYYYMMDD>`

Examples:
- `BLANK-W30-R01-20261215` (process blank, 30 wt% water, run/rep 01)
- `SPIKE-W30-MG01-20261215` (mangiferin-spiked DES, 30 wt% water)
- `EXT-W20-DOE05-20261215` (mango-leaf extract, 20 wt% water, DOE run 05)
- `PASTE-W30-DOE09-20261215` (concentrated paste; must link to source extract ID)
- `STD-MANG-100ugmL-20261215` (standard)

Minimum label fields on container: **Sample ID, type, water level, source/run, date, operator, hazard note**.

### 1.2 Required log fields (record at creation)
Use `Sample_Label_and_Prep_Log.csv` (provided). For every sample record:
- Sample ID and sample type (blank/spiked_DES/leaf_extract/heat_concentrated_paste/standard/control)
- Source batch/run (which W20/W30/W40 solvent batch; which DOE run)
- Date/time, operator
- Solvent composition (1:1 molar β-alanine:citric acid monohydrate; total water wt%)
- Leaf batch, leaf mass (g), solvent mass (g) — where applicable
- Temperature (°C), time (h), heating history (including any water-bath preheating; record actual measured temperature)
- Storage container (amber/foil/clear) and storage conditions (temp, light, duration)
- Post-cooling mass (g) and any mass-loss note
- Observations: homogeneity, crystallization, phase separation, cloudiness, color, floating solids
- Notes (deviations)

### 1.3 Immediate housekeeping actions
- [ ] Relabel all existing containers (including the “thick paste after 4–5 hours in a water bath”) with: sample type, source solvent batch, water level, whether leaves/mangiferin were present, heating temperature/time, container, and storage history.
- [ ] Quarantine any sample whose identity/source is unknown; do not use it for calibration/quantification.
- [ ] Keep the 0.5 g mangiferin-spiking record: confirm whether 0.5 g was added per batch or total, record batch mass, and calculate actual spiked concentration (mg/g solvent). Treat as spiked-solvent check only.

---

## 2. Step 2 — Finish analytical pilot checks (before the 17-run DOE)

**Goal:** confirm that mangiferin, TPC and DPPH measurements are fit for *your* DES/leaf matrix at the concentrations you will produce. Do not proceed to DOE analysis claims without these checks.

### 2.1 General pilot-check rules
- Use the same sample-prep workflow planned for DOE samples (dilution solvent, filtration, volumes, timing).
- Include **process blanks** (W20/W30/W40, no leaves) and **matrix-matched** checks.
- Record actual masses/volumes (no 10 g = 10 mL assumption).
- Protect samples from unnecessary light/UV (amber/foil); record light/heat/storage history.
- A matching TLC Rf or unchanged colour does **not** prove concentration is unchanged.

### 2.2 Mangiferin identification/quantification pilot (TLC → HPTLC/HPLC-DAD)

#### A. TLC (screening; already in progress — complete with controls)
- **Plate:** silica gel 60 F254.
- **Mobile phase (your reported system):** ethyl acetate : acetone : formic acid : water = 8:2:1:1 (reported for mangiferin isolated from mango leaves; http://journalgrad.ssru.ac.th/index.php/5-05/article/download/123/96).
- **Apply on the SAME plate:** mangiferin standard (S), leaf extract (T), process blank (B), co-spot (S+T at same origin), and a 2-fold diluted extract (T2).
- **Application:** narrow bands (not overloaded spots), dry between passes; use consistent volume.
- **Detection:** 254 nm and 366 nm; record Rf, band shape, color/fluorescence.
- **Acceptance (screening only):** S and T show same-Rf band with comparable character; B shows no interfering band at mangiferin Rf; co-spot gives a single unresolved band at mangiferin Rf. **This supports co-migration, not purity and not yield.**

**TLC pilot checklist:**
- [ ] Standard Rf recorded on same plate as sample.
- [ ] Process blank shows no mangiferin-Rf interference.
- [ ] Co-spot performed (S+T).
- [ ] 2-fold dilution tested if bands are broad/diffuse.
- [ ] Band shape acceptable (not streaking/tailing into ambiguity). If poor, reduce loading, dry better, or compare published mobile phases.
- [ ] Photo archived with plate ID, date, mobile phase, lane map.

#### B. Quantitative method (required for R1 mangiferin yield)
Use a checked **HPLC-DAD or quantitative HPTLC** method. (TLC alone is not quantitative yield.)

**Minimum validation/checks before DOE quantification:**
- [ ] Specificity/selectivity: mangiferin peak/band resolved from matrix; compare standard vs sample spectrum (HPTLC 200–400 nm overlay or HPLC DAD spectrum/peak purity as available).
- [ ] Linearity: ≥5 calibration levels covering expected sample range; r² ≥ 0.995 (or justified).
- [ ] System suitability: Rf/retention time repeatability, response repeatability.
- [ ] Accuracy/recovery: spike known mangiferin into DES/process-blank matrix and into a leaf-extract matrix (spiked recovery). Record % recovery.
- [ ] Precision: repeat injection/application (n≥3) and independent prep (n≥3) at a working level; report %RSD.
- [ ] LOD/LOQ (or at least working quantitation limit) established.
- [ ] Dilution integrity: diluted sample falls in linear range and back-calculates consistently.
- [ ] Carryover/blank: solvent blank and process blank clean at mangiferin signal.
- [ ] Sample stability: short-term (bench/autosampler) and storage stability checked for your DES/methanol-prepared samples.

**Mangiferin standard prep (example):** 1.0 mg/mL stock in methanol (sonicate to dissolve); prepare working standards to cover the expected range. Record actual masses/volumes.

### 2.3 TPC (Folin–Ciocalteu) pilot
**Principle:** reducing-capacity-based estimate; report as mg GAE/g dry leaf. Not mangiferin-specific.

**Pilot checks:**
- [ ] Gallic acid calibration curve (e.g. 0–200 µg/mL, ≥5 levels) prepared; linearity confirmed (r² acceptable).
- [ ] Process-blank response (W20/W30/W40, no leaves) measured at same dilution — check DES/matrix background.
- [ ] Matrix check: spike gallic acid into DES blank and compare slope/response to aqueous/methanolic calibration (or justify matrix-matched calibration).
- [ ] Sample dilution brings absorbance into linear range.
- [ ] Reaction timing consistent (e.g. 30 min dark, room temp — document your chosen SOP) and wavelength 760 nm.
- [ ] Reagent blank and positive/known control included.
- [ ] Triplicate readings; %RSD acceptable.

**Decision rule:** if DES blank contributes non-negligible absorbance or alters response, use matrix-matched calibration/blanks and report the correction.

### 2.4 DPPH pilot (matrix-checked)
**Pilot framework to validate:** 1 mL sample + 1 mL of 0.100 mM working DPPH, 30 min in darkness, 517 nm. The final reaction contains **0.050 mM DPPH** after 1:1 mixing. Measure the DPPH control after that same mix, reaction time and optical geometry; do not use a pre-mix absorbance target as the reaction-control target. Validate the framework and matrix handling for this solvent before DOE work.

**Your exploratory paste dilution scheme (range-finding; keep as pilot only):**
Stock: **0.100 g paste made to 10.00 mL with methanol = 10 mg paste/mL** (only if fully dissolved; record dissolution/filtration).

| Tube | Stock | Methanol | Final volume | Final paste concentration *after 1:1 DPPH mixing* |
|---|---:|---:|---:|---:|
| P1 | 200 µL | 4,800 µL | 5 mL | 0.20 mg/mL |
| P2 | 400 µL | 4,600 µL | 5 mL | 0.40 mg/mL |
| P3 | 600 µL | 4,400 µL | 5 mL | 0.60 mg/mL |
| P4 | 800 µL | 4,200 µL | 5 mL | 0.80 mg/mL |
| P5 | 1,000 µL | 4,000 µL | 5 mL | 1.00 mg/mL |

**Mandatory controls for every DPPH run:**
- [ ] **DPPH control:** 1 mL methanol (or matching sample-side solvent) + 1 mL 0.100 mM working DPPH; measure after the matched 1:1 mix (final DPPH = 0.050 mM).
- [ ] **Sample-colour blank (per concentration):** 1 mL sample dilution + 1 mL methanol (no DPPH) — corrects sample colour/turbidity absorbance.
- [ ] **DES/matrix blank:** corresponding DES (no leaves, no mangiferin) at matching dilution + DPPH; and DES colour blank (no DPPH).
- [ ] **Positive control:** Trolox or ascorbic acid (known range).
- [ ] **Solvent blank for instrument zero** as appropriate.
- [ ] **Cloudiness check:** if cloudy/precipitating, do not interpret as DPPH absorbance; centrifuge/filter consistently or revise solvent/dilution and document.

**Calculations (with colour blank):**
- `A_sample_corrected = A_(sample + DPPH) − A_(sample colour blank, no DPPH)`
- `% Inhibition = [(A_DPPH_control − A_sample_corrected) / A_DPPH_control] × 100`

**Pilot acceptance/decision checks:**
- [ ] Establish and record the acceptable DPPH-control absorbance after final mixing in the actual cuvette/plate geometry; verify stability over the run. No universal 0.9–1.0 post-mix value is assumed.
- [ ] Positive control gives expected dose response.
- [ ] Measure matched W20/W30/W40 DES blanks with and without DPPH. Predefine and validate any matrix correction; do not assume the sample-colour subtraction alone removes DES chemistry or optical effects.
- [ ] Response is linear/monotonic in the tested range (for IC50, bracket 20–80% inhibition).
- [ ] No precipitation/cloudiness affecting readings.
- [ ] Timing consistent (exactly 30 min dark, or your validated fixed time).
- [ ] %RSD of replicates acceptable.

**Cautions (do not violate):**
- Do **not** interpret cloudiness as DPPH absorbance.
- Do **not** assume blank subtraction corrects chemical matrix effects (only colour/turbidity in the simple correction).
- These concentrations describe **whole paste**, not mangiferin. **Paste-based IC50 is unsuitable for comparing DOE extraction performance unless its changing DES/water contribution is addressed.** For DOE, prefer leaf-extract-based responses on a dry-leaf basis (or a clearly defined, consistent basis).

### 2.5 Pilot-check decision gate (go/no-go for DOE)
Proceed to the 17-run DOE only when:
- [ ] Sample IDs/logs are in place.
- [ ] Mangiferin quant method shows acceptable specificity, linearity, precision, and recovery in matrix.
- [ ] TPC calibration and matrix blank behaviour are understood/controlled.
- [ ] Confirm the DPPH response type/units against the approved Design-Expert export and supervisor; DPPH controls are stable, the concentration basis is approved, and matrix interference/cloudiness is resolved.
- [ ] Fresh solvent batches (W20/W30/W40) can be prepared reproducibly (Step 3).

If any check fails: fix the method (dilution, wavelength, cleanup, mobile phase, filtration, matrix-matched standards) before running DOE samples.

---

## 3. Step 3 — Confirm fresh formulations and extraction scale

### 3.1 Fresh solvent formulations (1:1 molar β-alanine : citric acid monohydrate; total water wt%)

**Use fresh solvent — not leftover stock.** The table below is the calculated plan (pure ingredients, no unmeasured moisture).

| Ingredient | **W20** (20 wt% total water) | **W30** (30 wt% total water) | **W40** (40 wt% total water) |
|---|---:|---:|---:|
| β-alanine | 12.672 g | 22.176 g | 9.504 g |
| Citric acid monohydrate | 29.890 g | 52.308 g | 22.418 g |
| **Water to add** | **7.438 g** | **25.516 g** | **18.078 g** |
| **Final batch mass (target)** | **50.000 g** | **100.000 g** | **50.000 g** |
| Nominal total water | 20 wt% | 30 wt% | 40 wt% |

**DOE needs (extraction only):** W20 = 40 g (4 runs), W30 = 90 g (9 runs), W40 = 40 g (4 runs) = **170 g total**. Plan gives **200 g** (30 g reserve) — *not necessarily enough for extensive controls, viscosity measurements, repeats and confirmation*. Prepare extra if needed (scale proportionally, keep same ratio).

**Scale-up example (prepare enough for DOE + blanks + pilot + confirmation reserve):** make 100 g W20, 150 g W30, 100 g W40 (or larger) using the same proportions. Record actual masses.

### 3.2 Preparation SOP (per batch)
1. **Pre-label** container: `SOLVENT-WXX-BATCH-YYYYMMDD`.
2. Weigh β-alanine, citric acid monohydrate, and water to add (record actual masses to 0.001 g).
3. Combine in a heat-resistant, pressure-unrated-safe vessel (do **not** heat a tightly sealed pressure-unrated vessel). Use a controlled mixing/heating procedure (e.g. water bath or hotplate with stirring) — record set/actual temperature and time.
4. Mix until homogeneous liquid forms. Limit evaporation (loose cover/condensing setup as appropriate); do not make unrecorded water additions.
5. Cool to room temperature; **record final mass**. If mass loss > pre-defined limit (e.g. >0.5% — set your own), document and decide whether to discard/remake (do not “top up” silently).
6. Observe and record: homogeneity, clarity, crystallization, phase separation at (a) immediately after cooling, (b) overnight, (c) defined longer period (e.g. 7 days).
7. Store in amber/foil-protected sealed container; label with date/time/batch/total water wt%.
8. **Fresh-solvent rule:** use freshly prepared/qualified batches for the formal DOE; do not use leftover stock of unknown history.

### 3.3 Batch QC log (template)
| Batch ID | Target total water wt% | β-alanine (g) actual | Citric acid monohydrate (g) actual | Water added (g) actual | Target final mass (g) | Actual final mass (g) | Mass loss (%) | Prep temp/time | Homogeneous after cooling? | Overnight stable? | 7-day stable? | Notes |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|---|
| W20-B01 | 20 |  |  |  |  |  |  |  |  |  |  |  |
| W30-B01 | 30 |  |  |  |  |  |  |  |  |  |  |  |
| W40-B01 | 40 |  |  |  |  |  |  |  |  |  |  |  |

### 3.4 Extraction-scale confirmation
- **Planned:** 0.500 g leaf powder (as weighed) + 10.000 g solvent per run.
- Confirm before DOE:
  - [ ] 0.500 g leaf is fully wettable/mixable in 10.000 g solvent at 20/30/40 wt% water.
  - [ ] Mixing is adequate at 30–60 °C using a supervisor-approved, equipment-available method. The agitation method, vessel and setting (including rpm if relevant) are **not yet approved**; do not copy 800 rpm from the legacy protocol/literature as a project setting.
  - [ ] Enough supernatant/filtrate is recovered for mangiferin + TPC + DPPH + repeats.
  - [ ] Leaf moisture is documented (wet/dry basis defined) so “mg/g dry leaf” can be calculated.
  - [ ] Floating solids during centrifugation are handled consistently (record rpm/g/time; filter if needed).

---

## 4. Step 4 — Update and execute the randomized 17-run DOE

### 4.1 Design (Design-Expert)
- **Design type:** Box–Behnken (Response Surface)
- **Factors:** 3 numeric; **Blocks:** 1; **Center points:** 5 selected in the current Design-Expert setup = **17 runs**. Five is the chosen setting here, not a universal BBD default.
- **Randomize:** Yes. The root, app and Android draft schedules now match the latest recorded screenshot, but that screenshot has **not** been independently confirmed here against the approved Design-Expert export. Before execution, compare all 17 Run/Std/factor rows with the approved export, save that export as the authority, and update all copies together if anything differs.

| Factor | Name | Units | Low (-1) | Center (0) | High (+1) |
|---:|---|---|---:|---:|---:|
| A | Temperature | °C | 30 | 45 | 60 |
| B | Time | h | 1 | 3 | 5 |
| C | Total water | wt% | **20** | **30** | **40** |

> **Design record gate:** Factor C in the current project plan is **20 / 30 / 40 wt% total water**. Verify that the approved Design-Expert file uses those levels and the same 17-run order before work; this package cannot certify the screenshot or generated schedule as an approved export.

### 4.2 Responses
| Response | Name | Units | Measurement |
|---:|---|---|---|
| R1 | Mangiferin yield | mg/g dry leaf | HPLC-DAD or quantitative HPTLC (validated/checked) |
| R2 | TPC | mg GAE/g dry leaf | Folin–Ciocalteu (matrix-checked) |
| R3 (candidate) | Candidate DPPH IC50 (only if approved) | µg/mL on a defined, consistent extract-concentration basis | Provisional only: confirm response/units in approved Design-Expert export and supervisor decision; then use a validated matrix-checked dose-response that brackets 50% inhibition |

### 4.3 DOE files provided
- `DOE_17run_BBD_20-30-40pct_water_randomized.csv` — draft screenshot-aligned randomized order, explicitly marked approval pending; **do not execute until checked against the approved Design-Expert export**.
- `DOE_17run_BBD_20-30-40pct_water_StdOrder.csv` — draft standard-order crosswalk; verify Run/Std mapping against the approved export.

### 4.4 Execution protocol (per run)
1. Follow the **randomized run order**.
2. Prepare/confirm fresh solvent batches W20/W30/W40 (Step 3). Record batch IDs used.
3. For each run, weigh **0.500 g leaf powder** (record actual mass) into a labeled vessel.
4. Add **10.000 g solvent** of the run’s water level (record actual mass).
5. Apply only the **supervisor-approved and documented agitation method** after equipment feasibility is confirmed. The method, vessel, mixing setting and timing rule are pending; no rpm is specified or approved in this package. Monitor **actual sample temperature** (probe/thermometer), not setpoint alone. Do not execute this step until the method is approved and consistently applicable to all runs.
6. Limit evaporation (cover appropriately); for longer runs check mass before/after and record any loss.
7. At end of run, cool/handle consistently; centrifuge at documented conditions; recover supernatant/filtrate. Record recovered mass/volume.
8. Store extracts in amber/foil-protected containers at defined temperature; record storage time before analysis.
9. Run process blanks (W20/W30/W40) through the same handling when applicable.
10. **Center points:** the 5 center points (45 °C, 3 h, 30 wt%) must be made as **separate extractions** (independent runs), not repeated injections of one extract.

### 4.5 Execution controls / consistency
- [ ] Same leaf batch and particle size across all runs.
- [ ] Same vessel geometry and the **approved, fixed agitation setup/setting** across all runs; document the approved method before the first run.
- [ ] Same centrifugation/filtration procedure.
- [ ] Actual temperature and time recorded per run.
- [ ] Water-loss/mass-change recorded.
- [ ] Day/batch effects documented (which runs on which day; which solvent batch).
- [ ] One prepared batch per water level does **not** independently assess solvent-preparation variability — note this limitation.

---

## 5. Step 5 — Calculate responses on a defensible, consistent basis

### 5.1 Moisture / dry-leaf basis (define first)
Define and report moisture basis. If leaf moisture is 10% (example from your summary, definition not confirmed), state whether this is wet or dry basis and use it consistently.

Example (only if moisture is on a wet basis and confirmed):
- `m_dry = m_as_weighed × (1 − moisture_fraction_wet_basis)`

If leaves were dried to constant weight and used “dry”, document that. **Report all yields as mg/g dry leaf.**

### 5.2 R1 — Mangiferin yield (mg/g dry leaf)
Use measured concentrations from the validated/checked HPLC-DAD or quantitative HPTLC method.

**Volume-based (when extract volume is measured):**

`Y_mangiferin (mg/g dry leaf) = (C × DF × V) / m_dry`

Where:
- `C` = mangiferin concentration in the analyzed solution (mg/mL)
- `DF` = dilution factor (dimensionless; total dilution from original extract to analyzed solution)
- `V` = volume of original extract/solution basis used for calculation (mL) — **measured, not assumed from mass**
- `m_dry` = dry leaf mass extracted (g)

**Mass/density-based (if using mass and measured density):** convert mass to volume using measured density at known temperature: `V = m / ρ`. Document density measurement.

**Do not assume 10 g DES = 10 mL.**

Also document: aliquot taken, extraction recovery/partition assumptions, any SPE cleanup recovery (if used), filtration losses.

### 5.3 R2 — TPC (mg GAE/g dry leaf)
From gallic acid calibration curve (absorbance → concentration):

`TPC (mg GAE/g dry leaf) = (C_GAE × DF × V) / m_dry`

Where:
- `C_GAE` = gallic acid equivalent concentration from calibration (mg/mL)
- `DF`, `V`, `m_dry` as above.

Include process-blank correction if applicable (document how). Report as Folin–Ciocalteu reducing-capacity estimate.

### 5.4 R3 — Candidate DPPH IC50 (provisional template endpoint)
- This package uses **IC50 (µg/mL) only as a candidate**. Confirm the endpoint and units in the approved Design-Expert export and with the supervisor before DOE data entry. If the approved response differs, update Design-Expert, all templates and the app first. Once approved, use at least five concentrations with measured inhibition values below and above 50%; do not extrapolate an IC50 when the measured range does not bracket 50%.
- **Define one concentration basis before the DOE** (for example, dry-leaf-equivalent concentration or extract-solids concentration) and use it for every run. Record extraction recovery, sample dilution, reaction volumes, timing and the basis in the raw assay record. The exact basis must be approved and matrix-checked in the pilot; it is not specified by this template.
- Calculate sample-colour-corrected absorbance as `A_sample_corrected = A_(sample + DPPH) − A_(sample colour blank, no DPPH)`. Compare to the matched DPPH control measured after the same final 1:1 mixing and reaction conditions.
- Run W20/W30/W40 process blanks with and without DPPH and a positive control. Validate how matrix blanks affect interpretation; do not apply an ad hoc subtraction.
- Percent inhibition is an intermediate dose-response value; do **not** mix percent inhibition and IC50 values in the same DOE response column. If the supervisor changes the endpoint, revise Design-Expert and every run sheet before starting.
- Do not use whole-paste mass as the IC50 basis for comparing DOE extraction performance when DES/water contributions vary.

### 5.5 Calculation/recording template (per run)
| Run | Std | Water (wt%) | Temp (°C) | Time (h) | Leaf as-weighed (g) | Moisture (%) / basis | Dry leaf (g) | Solvent mass (g) | Extract recovered (mL or g) | Density if used (g/mL) | Aliquot/dilution details | C_mangiferin (mg/mL) | R1 (mg/g dry leaf) | C_GAE (mg/mL) | R2 (mg GAE/g dry leaf) | DPPH IC50 basis | R3 IC50 (µg/mL) | Notes |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---:|---|

---

## 6. Step 6 — Fit and diagnose the response models (Design-Expert)

### 6.1 Enter data
- Enter verified R1/R2 data. Enter R3 only after the approved Design-Expert export and supervisor decision confirm the response type/units and the method/basis gates are complete; if R3 differs from IC50, revise the app and templates before entry.
- Confirm factor levels are **20/30/40 wt%** for water (not 15/20/25).
- Confirm actual run order/Std mapping.

### 6.2 Model fitting (per response)
1. **Transform check:** use Box–Cox plot; apply transformation only if justified.
2. **Model selection:** start with quadratic (BBD supports quadratic). Consider reduced quadratic if insignificant terms harm prediction (maintain hierarchy as appropriate).
3. **ANOVA:**
   - Model p-value significant (e.g. p < 0.05).
   - Lack-of-fit **not significant** (p > 0.05 desirable).
   - Terms: evaluate A, B, C, AB, AC, BC, A², B², C².
4. **Fit statistics:** R², Adjusted R², Predicted R² (Pred R² and Adj R² within ~0.2), Adeq Precision > 4.
5. **Diagnostics:** Normal plot of residuals; Residuals vs Predicted; Residuals vs Run; Cook’s distance; Leverage; Box–Cox. Investigate outliers with cause (do not drop without justification).
6. **Model equations:** record actual and coded equations.

### 6.3 Interpretation
- Main effects and interactions: which factor(s) drive R1, R2, R3?
- Contour/3D surface plots (A vs B at C levels; A vs C; B vs C).
- Check whether the “best” region is at an edge (may indicate range expansion needed) or inside design space.
- Remember: this design examines **temperature/time/water content** at fixed 1:1 molar ratio — not molar-ratio optimization.

---

## 7. Step 7 — Choose a balanced optimum (acknowledge trade-offs)

### 7.1 Optimization criteria (Design-Expert Numerical Optimization)
Set goals based on your objective (example starting point — adjust with scientific justification):

| Response | Goal | Importance | Rationale |
|---|---|---:|---|
| R1 Mangiferin yield (mg/g dry leaf) | Maximize | 3–5 | Primary target |
| R2 TPC (mg GAE/g dry leaf) | Maximize | 2–4 | Co-benefit; not mangiferin-specific |
| Candidate R3 DPPH IC50 (only if approved) | Minimize | 2–4 | Lower IC50 = stronger activity; use the predeclared concentration basis |

**Constraints/practicality (include in decision):** solvent must be sufficiently fluid for mixing/separation/handling at selected conditions; avoid conditions causing degradation/excessive evaporation/poor recovery. Viscosity/handling observations should be recorded and considered.

### 7.2 Select optimum
- Review Design-Expert solutions (desirability). Do not accept a mathematically high-desirability point that is operationally impractical.
- Check trade-offs (e.g. highest mangiferin may not equal highest DPPH or easiest handling).
- Select **one primary optimum** and 1–2 backup points.
- Report the predicted R1/R2/R3 with prediction intervals only after the response definition is approved and the model is fitted to verified measurements.

### 7.3 Balanced-optimum statement template
> The selected balanced condition was A = ___ °C, B = ___ h, C = ___ wt% total water (1:1 β-alanine:citric acid monohydrate). Predicted responses were R1 = ___ mg/g dry leaf, R2 = ___ mg GAE/g dry leaf, R3 = ___. This condition was selected because ___. Trade-offs: ___. Practical handling: ___.

---

## 8. Step 8 — Confirm the optimum (independent confirmation)

### 8.1 Confirmation runs (required)
- [ ] Prepare **fresh** solvent batch(es) at the selected water level (independent preparation).
- [ ] Perform **≥3 independent extractions** at the optimum condition (new runs, not re-analysis of old extract).
- [ ] Include a **process blank** and a **conventional-solvent comparator** (preferably; e.g. 70% ethanol or methanol-water as appropriate for your lab/method) under a justified comparable condition.
- [ ] Analyze R1/R2/R3 using the same validated/checked methods.

### 8.2 Confirmation acceptance
- Compare observed mean ± SD to Design-Expert prediction interval (95% PI).
- [ ] Mean within 95% PI (or justified).
- [ ] %RSD acceptable.
- [ ] No handling/phase-separation/evaporation issue that invalidates the run.

### 8.3 If confirmation fails
- Investigate: evaporation/mass loss, temperature control, solvent batch variability, leaf heterogeneity, analytical drift, model overfit.
- Do not claim optimum; refine range or repeat critical region.

---

## 9. Step 9 — Final SOP, results, and limitations (template)

### 9.1 Final SOP must include
- Sample labeling scheme and chain-of-custody/log.
- Fresh-solvent preparation (exact masses, total-water calculation, heating/mixing, final-mass check, stability observation).
- Leaf preparation (drying, moisture definition, particle size, storage).
- Extraction SOP (0.500 g + 10.000 g, vessel, stirring, temperature monitoring, time, centrifugation/filtration).
- TLC/HPTLC/HPLC method (mobile phase, standards, blanks, co-spot, calibration, system suitability).
- TPC method (calibration, blanks, matrix check, timing).
- DPPH response definition approved against the Design-Expert export; pilot method validated before DOE (including final 0.050 mM DPPH after the proposed 1:1 mix, matched control, one approved concentration basis, matrix controls/correction, dose-response range and IC50 calculation if IC50 is selected).
- Calculations (dry-leaf basis, volume/mass/density handling).
- Safety (methanol toxicity, DPPH, hot surfaces, no sealed pressure-unrated heating).
- Waste disposal.

### 9.2 Results to report (only when data exist)
- Solvent-prep QC table (actual masses, final mass, stability).
- DOE table with actual conditions and R1/R2/R3.
- Model ANOVA/fit stats/diagnostics per response.
- Contour plots and optimization.
- Confirmation results vs prediction interval.
- Comparator (conventional solvent) results.

### 9.3 Limitations (must be stated honestly)
- 20/30/40 wt% water levels are **experimental levels**, not published optima for this exact system.
- Fixed 1:1 molar ratio; molar ratio not optimized.
- One prepared batch per water level does not independently assess solvent-preparation variability.
- Leaf moisture basis must be confirmed; any assumption limits yield accuracy.
- 10 g DES ≠ 10 mL unless density measured.
- TLC Rf/co-migration is not purity or quantitative yield.
- Spiked-DES recovery checks do not equal leaf-extraction yield.
- Paste mass is not isolated mangiferin and not dry plant-extract mass.
- DPPH/TPC are matrix-sensitive; blank subtraction does not correct all chemical matrix effects.
- No pure mangiferin isolation/DES removal is claimed unless a validated separation/recovery workflow is completed.
- Results apply to the tested leaf batch/conditions only unless broader validation is done.

---

## 10. Quick checklist (end-to-end)

- [ ] All existing samples relabeled with type/source/history.
- [ ] Fresh W20/W30/W40 batches prepared, weighed, mass-checked, stability-observed.
- [ ] Process blanks (W20/W30/W40) prepared.
- [ ] Mangiferin TLC co-spot + blank + dilution check completed.
- [ ] Quantitative mangiferin method checked (linearity/specificity/recovery/precision).
- [ ] TPC calibration + DES-matrix blank check completed.
- [ ] DPPH controls + colour blanks + DES-matrix check completed.
- [ ] Approved Design-Expert export saved; all 17 factor rows, Run IDs and Std IDs checked against the screenshot-aligned draft CSVs.
- [ ] Supervisor/equipment method, safety/risk assessment and instrument SOPs approved; DPPH basis/matrix checks and acceptance criteria finalized before any DOE run.
- [ ] 17 DOE runs executed as independent extractions in the approved randomized order.
- [ ] R1/R2/R3 calculated on dry-leaf basis with documented volumes/dilutions.
- [ ] Models fitted/diagnosed in Design-Expert.
- [ ] Balanced optimum selected with trade-offs documented.
- [ ] Confirmation runs (>=3) + comparator completed.
- [ ] Final SOP/results/limitations written with only supported claims.

---

## 11. Files in this folder
- `Protocol_DoE_Mangiferin_DES.md` — archived/superseded 15-run draft; **DO NOT EXECUTE**. It contains a legacy design, an ambiguous 1:1:3 water convention with monohydrate, and unapproved 800 rpm/operational settings. See `LEGACY_DOE_NOTICE.md`.
- `DoE_BBD_matrix.csv` / `DoE_BBD_DesignExpert_Leaves_Stirring.csv` / `DoE_BBD_DesignExpert_Leaves_Stirring_StdOrder.csv` — legacy 15-run matrices; **not the current 17-run design and not for execution**. See `LEGACY_DOE_NOTICE.md`.
- `DOE_17run_BBD_20-30-40pct_water_randomized.csv` — current **draft** 17-run screenshot-aligned plan; approval pending. A=Temperature (30/45/60 °C), B=Time (1/3/5 h), C=Total water (20/30/40 wt%).
- `DOE_17run_BBD_20-30-40pct_water_StdOrder.csv` — draft standard-order crosswalk for the same schedule; confirm against the approved export.
- `Sample_Label_and_Prep_Log.csv` — blank starter template; no sample field values have been assumed or pre-entered.
- `Project_Completion_Package.md` — this document.

**Use the 20/30/40 wt% files only as draft planning copies until the approved Design-Expert export is checked and the wet-lab decision gates above are complete.**
