# Proof narrative — gaussLocDensity_fisherInformation

Root: **gaussLocDensity_fisherInformation** (theorem) `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:226` · topic `StatFoundation`
Closure: 6 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `densityScore` — noncomputable def · `Statlib/StatFoundation/Statistics/Estimation/Vocabulary.lean:64`  _(also used by 8: score_mean_zero_of_density_regular, unbiased_derivative_eq_cov_score, cramer_rao_lower_bound, …)_
  ◆ `fisherInformation` — noncomputable def · `Statlib/StatFoundation/Statistics/Estimation/Vocabulary.lean:72`  _(also used by 4: cramer_rao_lower_bound, fisher_identity_of_second_derivative, mle_asymptotic_normal, …)_
  ◆ `gaussLocDensity` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:47`  _(also used by 3: gaussLocLogRatio, gaussLocLogRatio_exact, gaussLocLogRatio_eq_lanExpansion)_
  ★ `gaussLocDensity_score` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:115`
  ★ `gaussLocDensity_eq_gaussianPDFReal` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:141`
★ `gaussLocDensity_fisherInformation` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:226` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ densityScore"]
  n1["◆ fisherInformation"]
  n2["◆ gaussLocDensity"]
  n3["★ gaussLocDensity_score"]
  n4["★ gaussLocDensity_eq_gaussianPDFReal"]
  n5["★ gaussLocDensity_fisherInformation"]
  n1 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n2
  n5 --> n1
  n5 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
