# Proof narrative — spectralRegularizedSolution_T_eq_damping

Root: **spectralRegularizedSolution_T_eq_damping** (lemma) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2134` · topic `StatFoundation`
Closure: 8 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 98: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralRegularizedSolution` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2080`  _(also used by 2: spectralRegularizedSolution_hasSum, spectralRegularizedSolution_normalEquation)_
  ◆ `spectralDamping` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2104`  _(also used by 5: spectralDamping_hasSum, spectralDamping_add_biasSeries, spectralDamping_eq_projection_sub_biasSeries, …)_
      · `orthonormal_orthogonalFamily` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1986`  _(also used by 1: norm_sq_tsum_orthonormal)_
    · `summable_smul_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2000`  _(also used by 3: norm_sq_tsum_orthonormal, spectralDamping_summable, spectralBiasSeries_summable)_
    · `bessel_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2075`  _(also used by 2: spectralDamping_summable, spectralBiasSeries_sq_summable)_
  · `spectralRegularizedSolution_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2084`  _(also used by 2: spectralRegularizedSolution_hasSum, spectralRegularizedSolution_normalEquation)_
· `spectralRegularizedSolution_T_eq_damping` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2134` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralRegularizedSolution"]
  n2["◆ spectralDamping"]
  n3["· orthonormal_orthogonalFamily"]
  n4["· summable_smul_orthonormal"]
  n5["· bessel_summable"]
  n6["· spectralRegularizedSolution_summable"]
  n7["· spectralRegularizedSolution_T_eq_damping"]
  n1 --> n0
  n2 --> n0
  n4 --> n3
  n6 --> n4
  n6 --> n5
  n7 --> n1
  n7 --> n2
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
