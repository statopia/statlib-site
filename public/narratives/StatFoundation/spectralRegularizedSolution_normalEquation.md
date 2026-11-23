# Proof narrative — spectralRegularizedSolution_normalEquation

Root: **spectralRegularizedSolution_normalEquation** (theorem) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2149` · topic `StatFoundation`
Closure: 12 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 95: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralRegularizedSolution` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2080`  _(also used by 2: spectralRegularizedSolution_hasSum, spectralRegularizedSolution_T_eq_damping)_
    ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 36: specBasis, hb_coe, hb_bridge, …)_
  ◆ `spectralProjection` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2038`  _(also used by 5: spectralKernelComponent, spectralProjection_add_kernelComponent, spectralKernelComponent_mem_orthogonal, …)_
      · `orthonormal_orthogonalFamily` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1986`  _(also used by 1: norm_sq_tsum_orthonormal)_
    · `summable_smul_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2000`  _(also used by 3: norm_sq_tsum_orthonormal, spectralDamping_summable, spectralBiasSeries_summable)_
    · `bessel_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2075`  _(also used by 2: spectralDamping_summable, spectralBiasSeries_sq_summable)_
  · `spectralRegularizedSolution_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2084`  _(also used by 2: spectralRegularizedSolution_hasSum, spectralRegularizedSolution_T_eq_damping)_
    ◆ `spectralHilbertBasis` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1781`  _(also used by 8: specBasis, hb_coe, spectralSubspace_inner_hilbertBasis_eq_singular_inner, …)_
    · `spectralHilbertBasis_coe` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1834`  _(also used by 1: spectralSubspace_inner_hilbertBasis_eq_singular_inner)_
  · `spectralProjection_hasSum` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2042`  _(also used by 1: spectralDamping_add_biasSeries)_
★ `spectralRegularizedSolution_normalEquation` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2149` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralRegularizedSolution"]
  n2["◆ spectralSubspace"]
  n3["◆ spectralProjection"]
  n4["· orthonormal_orthogonalFamily"]
  n5["· summable_smul_orthonormal"]
  n6["· bessel_summable"]
  n7["· spectralRegularizedSolution_summable"]
  n8["◆ spectralHilbertBasis"]
  n9["· spectralHilbertBasis_coe"]
  n10["· spectralProjection_hasSum"]
  n11["★ spectralRegularizedSolution_normalEquation"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n5 --> n4
  n7 --> n5
  n7 --> n6
  n8 --> n0
  n8 --> n2
  n9 --> n0
  n9 --> n8
  n9 --> n2
  n10 --> n3
  n10 --> n2
  n10 --> n8
  n10 --> n9
  n11 --> n1
  n11 --> n3
  n11 --> n7
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
