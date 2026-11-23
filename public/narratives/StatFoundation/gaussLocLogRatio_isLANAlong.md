# Proof narrative — gaussLocLogRatio_isLANAlong

Root: **gaussLocLogRatio_isLANAlong** (theorem) `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:213` · topic `StatFoundation`
Closure: 8 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `lanExpansion` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:83`  _(also used by 6: integral_tilted_lan_eq_map, exp_lanExpansion_integral_eq_one, llr_localAlternative_lanExpansion, …)_
  ◆ `IsLANAlong` — def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:99`  _(also used by 5: llr_localAlternative_lanExpansion, leCam_third_lemma_integral_tilted, leCam_third_lemma_integral_gaussian, …)_
    ◆ `gaussLocDensity` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:47`  _(also used by 3: gaussLocDensity_score, gaussLocDensity_eq_gaussianPDFReal, gaussLocDensity_fisherInformation)_
  ◆ `gaussLocLogRatio` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:51`
  ◆ `normalizedScoreSum` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:108`  _(also used by 4: normalizedScoreSum_eq_standardizedSum, measurable_normalizedScoreSum, score_clt, …)_
    ★ `gaussLocLogRatio_exact` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:63`
  ★ `gaussLocLogRatio_eq_lanExpansion` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:84`
★ `gaussLocLogRatio_isLANAlong` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:213` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ lanExpansion"]
  n1["◆ IsLANAlong"]
  n2["◆ gaussLocDensity"]
  n3["◆ gaussLocLogRatio"]
  n4["◆ normalizedScoreSum"]
  n5["★ gaussLocLogRatio_exact"]
  n6["★ gaussLocLogRatio_eq_lanExpansion"]
  n7["★ gaussLocLogRatio_isLANAlong"]
  n1 --> n0
  n3 --> n2
  n5 --> n2
  n6 --> n2
  n6 --> n0
  n6 --> n4
  n6 --> n5
  n7 --> n1
  n7 --> n3
  n7 --> n4
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
