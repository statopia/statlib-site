# Proof narrative — spectralProjection_add_kernelComponent

Root: **spectralProjection_add_kernelComponent** (lemma) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2058` · topic `StatFoundation`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 97: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
    ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 39: specBasis, hb_coe, hb_bridge, …)_
  ◆ `spectralProjection` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2038`  _(also used by 5: spectralProjection_hasSum, spectralKernelComponent_mem_orthogonal, spectralRegularizedSolution_normalEquation, …)_
  ◆ `spectralKernelComponent` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2053`  _(also used by 4: spectralKernelComponent_mem_orthogonal, spectralBiasSeries_inner_kernelComponent, spectralDamping_sub_eq_neg, …)_
· `spectralProjection_add_kernelComponent` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2058` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralSubspace"]
  n2["◆ spectralProjection"]
  n3["◆ spectralKernelComponent"]
  n4["· spectralProjection_add_kernelComponent"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
