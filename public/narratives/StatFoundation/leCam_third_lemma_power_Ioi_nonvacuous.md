# Proof narrative — leCam_third_lemma_power_Ioi_nonvacuous

Root: **leCam_third_lemma_power_Ioi_nonvacuous** (theorem) `Statlib/StatFoundation/Statistics/Asymptotic/Power.lean:180` · topic `StatFoundation`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `localAlternative` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:76`  _(also used by 7: isContiguous_of_tiltedFamily, llr_localAlternative_lanExpansion, tilted_tendsto_of_tendsto, …)_
  ◆ `lanExpansion` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:83`  _(also used by 5: gaussLocLogRatio_eq_lanExpansion, integral_tilted_lan_eq_map, llr_localAlternative_lanExpansion, …)_
  · `lanExpansion_integrable` — private lemma · `Statlib/StatFoundation/Statistics/Asymptotic/Power.lean:148`
    ★ `gaussianReal_integral_exp` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:196`  _(also used by 4: lasso_infinity_norm_error_bound_step_3, gaussianReal_tilted_linear, leCam_third_lemma_integral_tilted, …)_
  ★ `exp_lanExpansion_integral_eq_one` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:288`
★ `leCam_third_lemma_power_Ioi_nonvacuous` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/Power.lean:180` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ localAlternative"]
  n1["◆ lanExpansion"]
  n2["· lanExpansion_integrable"]
  n3["★ gaussianReal_integral_exp"]
  n4["★ exp_lanExpansion_integral_eq_one"]
  n5["★ leCam_third_lemma_power_Ioi_nonvacuous"]
  n2 --> n1
  n4 --> n1
  n4 --> n3
  n5 --> n0
  n5 --> n1
  n5 --> n2
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
