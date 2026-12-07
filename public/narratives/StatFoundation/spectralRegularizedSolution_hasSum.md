# Proof narrative — spectralRegularizedSolution_hasSum

Root: **spectralRegularizedSolution_hasSum** (lemma) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2098` · topic `StatFoundation`
Closure: 7 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 100: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralRegularizedSolution` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2080`  _(also used by 2: spectralRegularizedSolution_T_eq_damping, spectralRegularizedSolution_normalEquation)_
      · `orthonormal_orthogonalFamily` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1986`  _(also used by 1: norm_sq_tsum_orthonormal)_
    · `summable_smul_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2000`  _(also used by 4: norm_sq_tsum_orthonormal, spectralDamping_summable, spectralBiasSeries_summable, …)_
    · `bessel_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2075`  _(also used by 3: spectralDamping_summable, spectralBiasSeries_sq_summable, compact_positive_tikhonov_source_condition_bound)_
  · `spectralRegularizedSolution_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2084`  _(also used by 2: spectralRegularizedSolution_T_eq_damping, spectralRegularizedSolution_normalEquation)_
· `spectralRegularizedSolution_hasSum` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2098` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralRegularizedSolution"]
  n2["· orthonormal_orthogonalFamily"]
  n3["· summable_smul_orthonormal"]
  n4["· bessel_summable"]
  n5["· spectralRegularizedSolution_summable"]
  n6["· spectralRegularizedSolution_hasSum"]
  n1 --> n0
  n3 --> n2
  n5 --> n3
  n5 --> n4
  n6 --> n1
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
