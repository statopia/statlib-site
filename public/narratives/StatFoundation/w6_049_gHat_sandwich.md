# Proof narrative — w6_049_gHat_sandwich

Root: **w6_049_gHat_sandwich** (private lemma) `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:2990` · topic `StatFoundation`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `w6_049_s` — private noncomputable def · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:2863`  _(also used by 6: w6_049_s_hasDerivAt_of_lt_zero, w6_049_s_hasDerivAt_of_one_lt, w6_049_s_hasDerivAt_mid, …)_
  · `w6_049_s_of_le_zero` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:2874`  _(also used by 2: w6_049_s_hasDerivAt_of_lt_zero, w6_049_gHat_hasDerivAt_of_lt_t)_
  · `w6_049_s_nonneg_le_one` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:2895`
  · `w6_049_s_of_one_le` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:2878`  _(also used by 2: w6_049_s_hasDerivAt_of_one_lt, w6_049_gHat_hasDerivAt_of_gt_t_add)_
· `w6_049_gHat_sandwich` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:2990` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· w6_049_s"]
  n1["· w6_049_s_of_le_zero"]
  n2["· w6_049_s_nonneg_le_one"]
  n3["· w6_049_s_of_one_le"]
  n4["· w6_049_gHat_sandwich"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n4 --> n0
  n4 --> n2
  n4 --> n1
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
