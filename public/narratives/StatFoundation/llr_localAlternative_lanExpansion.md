# Proof narrative — llr_localAlternative_lanExpansion

Root: **llr_localAlternative_lanExpansion** (theorem) `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:320` · topic `StatFoundation`
Closure: 5 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `lanExpansion` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:83`  _(also used by 6: gaussLocLogRatio_eq_lanExpansion, integral_tilted_lan_eq_map, exp_lanExpansion_integral_eq_one, …)_
  ◆ `IsLANAlong` — def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:99`  _(also used by 5: gaussLocLogRatio_isLANAlong, leCam_third_lemma_integral_tilted, leCam_third_lemma_integral_gaussian, …)_
  ◆ `localAlternative` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:76`  _(also used by 7: isContiguous_of_tiltedFamily, tilted_tendsto_of_tendsto, leCam_third_lemma_integral_tilted, …)_
  ★ `llr_tilted_self` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/Contiguity.lean:44`
★ `llr_localAlternative_lanExpansion` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:320` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ lanExpansion"]
  n1["◆ IsLANAlong"]
  n2["◆ localAlternative"]
  n3["★ llr_tilted_self"]
  n4["★ llr_localAlternative_lanExpansion"]
  n1 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n0
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
