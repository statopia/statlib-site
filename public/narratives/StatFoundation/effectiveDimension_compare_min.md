# Proof narrative — effectiveDimension_compare_min

Root: **effectiveDimension_compare_min** (theorem) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1662` · topic `StatFoundation`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 99: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `effectiveDimension` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1612`
  · `effectiveDimension_term_upper_bound` — private lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1638`
  · `effectiveDimension_term_lower_bound` — private lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1616`
★ `effectiveDimension_compare_min` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1662` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ effectiveDimension"]
  n2["· effectiveDimension_term_upper_bound"]
  n3["· effectiveDimension_term_lower_bound"]
  n4["★ effectiveDimension_compare_min"]
  n1 --> n0
  n4 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
