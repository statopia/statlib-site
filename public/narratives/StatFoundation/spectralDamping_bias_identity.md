# Proof narrative — spectralDamping_bias_identity

Root: **spectralDamping_bias_identity** (theorem) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2249` · topic `StatFoundation`
Closure: 23 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 93: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralDamping` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2104`  _(also used by 2: spectralDamping_hasSum, spectralRegularizedSolution_T_eq_damping)_
    ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 33: specBasis, hb_coe, hb_bridge, …)_
    ◆ `spectralProjection` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2038`  _(also used by 2: spectralProjection_add_kernelComponent, spectralRegularizedSolution_normalEquation)_
  ◆ `spectralKernelComponent` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2053`  _(also used by 1: spectralProjection_add_kernelComponent)_
  ◆ `spectralBiasSeries` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2178`
    · `orthonormal_orthogonalFamily` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1986`
    · `summable_smul_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2000`  _(also used by 1: spectralRegularizedSolution_summable)_
          · `bessel_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2075`  _(also used by 1: spectralRegularizedSolution_summable)_
  · `spectralBiasSeries_sq_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2183`
      · `spectralBiasSeries_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2198`
    · `spectralBiasSeries_mem_spectralSubspace` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2205`
    · `spectralKernelComponent_mem_orthogonal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2064`
  · `spectralBiasSeries_inner_kernelComponent` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2214`
  · `norm_sq_tsum_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2014`
        · `spectralDamping_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2108`  _(also used by 1: spectralDamping_hasSum)_
          ◆ `spectralHilbertBasis` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1781`  _(also used by 8: specBasis, hb_coe, spectralSubspace_inner_hilbertBasis_eq_singular_inner, …)_
          · `spectralHilbertBasis_coe` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1834`  _(also used by 1: spectralSubspace_inner_hilbertBasis_eq_singular_inner)_
        · `spectralProjection_hasSum` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2042`  _(also used by 1: spectralRegularizedSolution_normalEquation)_
      · `spectralDamping_add_biasSeries` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2221`
    · `spectralDamping_eq_projection_sub_biasSeries` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2234`
  · `spectralDamping_sub_eq_neg` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2239`
★ `spectralDamping_bias_identity` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2249` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralDamping"]
  n2["◆ spectralSubspace"]
  n3["◆ spectralProjection"]
  n4["◆ spectralKernelComponent"]
  n5["◆ spectralBiasSeries"]
  n6["· orthonormal_orthogonalFamily"]
  n7["· summable_smul_orthonormal"]
  n8["· bessel_summable"]
  n9["· spectralBiasSeries_sq_summable"]
  n10["· spectralBiasSeries_summable"]
  n11["· spectralBiasSeries_mem_spectralSubspace"]
  n12["· spectralKernelComponent_mem_orthogonal"]
  n13["· spectralBiasSeries_inner_kernelComponent"]
  n14["· norm_sq_tsum_orthonormal"]
  n15["· spectralDamping_summable"]
  n16["◆ spectralHilbertBasis"]
  n17["· spectralHilbertBasis_coe"]
  n18["· spectralProjection_hasSum"]
  n19["· spectralDamping_add_biasSeries"]
  n20["· spectralDamping_eq_projection_sub_biasSeries"]
  n21["· spectralDamping_sub_eq_neg"]
  n22["★ spectralDamping_bias_identity"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n4 --> n3
  n5 --> n0
  n7 --> n6
  n9 --> n8
  n10 --> n7
  n10 --> n9
  n11 --> n5
  n11 --> n2
  n11 --> n10
  n12 --> n4
  n12 --> n2
  n12 --> n3
  n13 --> n5
  n13 --> n4
  n13 --> n2
  n13 --> n11
  n13 --> n12
  n14 --> n6
  n14 --> n7
  n15 --> n7
  n15 --> n8
  n16 --> n0
  n16 --> n2
  n17 --> n0
  n17 --> n16
  n17 --> n2
  n18 --> n3
  n18 --> n2
  n18 --> n16
  n18 --> n17
  n19 --> n1
  n19 --> n5
  n19 --> n3
  n19 --> n15
  n19 --> n10
  n19 --> n18
  n20 --> n1
  n20 --> n3
  n20 --> n5
  n20 --> n19
  n21 --> n1
  n21 --> n5
  n21 --> n4
  n21 --> n20
  n22 --> n1
  n22 --> n4
  n22 --> n13
  n22 --> n5
  n22 --> n14
  n22 --> n9
  n22 --> n21
  class n22 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
