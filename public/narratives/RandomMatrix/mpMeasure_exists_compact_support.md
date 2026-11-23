# Proof narrative — mpMeasure_exists_compact_support

Root: **mpMeasure_exists_compact_support** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1778` · topic `RandomMatrix`
Closure: 7 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `mpLowerEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:56`  _(also used by 20: mpSqrtBranchAsymptotic, mpMeasure_isProbabilityMeasure, spectralAux0041, …)_
    ◆ `mpUpperEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:62`  _(also used by 24: mpSqrtBranchAsymptotic, mpMeasure_isProbabilityMeasure, spectralAux0041, …)_
    ◆ `mpDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:71`  _(also used by 6: mpMeasure_isProbabilityMeasure, mpMeasure_compl_Icc_eq_zero, integral_mp_continuous_density, …)_
  ◆ `mpMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:89`  _(also used by 25: mpMeasure_isProbabilityMeasure, spectralAux0005, spectralAux0041, …)_
    ◆ `mpDensity` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:338`  _(also used by 14: spectralAux0041, mpMeasure_stieltjesTransform_satisfies_SCE, mpMeasure_cdf_holder_half_step_24, …)_
  ★ `mpMeasure_compact_interval_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1688`  _(also used by 1: marchenko_pastur_convergence)_
★ `mpMeasure_exists_compact_support` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1778` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ mpLowerEdge"]
  n1["◆ mpUpperEdge"]
  n2["◆ mpDensity"]
  n3["◆ mpMeasure"]
  n4["◆ mpDensity"]
  n5["★ mpMeasure_compact_interval_aux"]
  n6["★ mpMeasure_exists_compact_support"]
  n2 --> n0
  n2 --> n1
  n3 --> n2
  n5 --> n3
  n5 --> n4
  n5 --> n0
  n5 --> n1
  n6 --> n3
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
