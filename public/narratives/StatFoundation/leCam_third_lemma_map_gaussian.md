# Proof narrative — leCam_third_lemma_map_gaussian

Root: **leCam_third_lemma_map_gaussian** (theorem) `Statlib/StatFoundation/Statistics/Asymptotic/Power.lean:50` · topic `StatFoundation`
Closure: 12 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `lanExpansion` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:83`  _(also used by 5: gaussLocLogRatio_eq_lanExpansion, exp_lanExpansion_integral_eq_one, llr_localAlternative_lanExpansion, …)_
  ◆ `IsLANAlong` — def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:99`  _(also used by 3: gaussLocLogRatio_isLANAlong, llr_localAlternative_lanExpansion, leCam_third_lemma_power_Ioi)_
  ◆ `localAlternative` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:76`  _(also used by 4: isContiguous_of_tiltedFamily, llr_localAlternative_lanExpansion, leCam_third_lemma_power_Ioi, …)_
    ★ `gaussianReal_integral_exp` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:196`  _(also used by 2: lasso_infinity_norm_error_bound_step_3, exp_lanExpansion_integral_eq_one)_
      · `integrable_exp_abs_mul_gaussianReal` — private lemma · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:710`
      ★ `tilted_tendsto_of_tendsto` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:346`
      ★ `integral_localAlternative_eq` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:158`
      ★ `integral_tilted_lan_eq_map` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:175`
    ★ `leCam_third_lemma_integral_tilted` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:746`
    ★ `gaussianReal_tilted_linear` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:649`
  ★ `leCam_third_lemma_integral_gaussian` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:871`  _(also used by 1: leCam_third_lemma_power_Ioi)_
★ `leCam_third_lemma_map_gaussian` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/Power.lean:50` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ lanExpansion"]
  n1["◆ IsLANAlong"]
  n2["◆ localAlternative"]
  n3["★ gaussianReal_integral_exp"]
  n4["· integrable_exp_abs_mul_gaussianReal"]
  n5["★ tilted_tendsto_of_tendsto"]
  n6["★ integral_localAlternative_eq"]
  n7["★ integral_tilted_lan_eq_map"]
  n8["★ leCam_third_lemma_integral_tilted"]
  n9["★ gaussianReal_tilted_linear"]
  n10["★ leCam_third_lemma_integral_gaussian"]
  n11["★ leCam_third_lemma_map_gaussian"]
  n1 --> n0
  n5 --> n2
  n7 --> n0
  n7 --> n6
  n8 --> n1
  n8 --> n2
  n8 --> n3
  n8 --> n4
  n8 --> n0
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n9 --> n3
  n10 --> n1
  n10 --> n2
  n10 --> n8
  n10 --> n9
  n10 --> n3
  n11 --> n1
  n11 --> n2
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
