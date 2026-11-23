# Proof narrative — mh_rejection_tv_lower_bound

Root: **mh_rejection_tv_lower_bound** (theorem) `Statlib/StatFoundation/MarkovChain/MetropolisHastings.lean:112` · topic `StatFoundation`
Closure: 5 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `IsMHType` — structure · `Statlib/StatFoundation/MarkovChain/MetropolisHastings.lean:10`
  ◆ `totalVariationDist` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:129`  _(also used by 1: TotalVariationConvergence)_
  ★ `mh_return_probability` — private theorem · `Statlib/StatFoundation/MarkovChain/MetropolisHastings.lean:23`
  · `signed_apply_le_totalVariation` — private lemma · `Statlib/StatFoundation/MarkovChain/MetropolisHastings.lean:76`
★ `mh_rejection_tv_lower_bound` — theorem · `Statlib/StatFoundation/MarkovChain/MetropolisHastings.lean:112` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ IsMHType"]
  n1["◆ totalVariationDist"]
  n2["★ mh_return_probability"]
  n3["· signed_apply_le_totalVariation"]
  n4["★ mh_rejection_tv_lower_bound"]
  n2 --> n0
  n4 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
