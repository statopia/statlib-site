# Proof narrative — IsCenteredGaussianVector.posSemidef_symmetrizedCovariance

Root: **IsCenteredGaussianVector.posSemidef_symmetrizedCovariance** (lemma) `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4461` · topic `StatFoundation`
Closure: 4 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `IsCenteredGaussianVector` — structure · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:62`  _(also used by 47: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianMax_lowerTail_of_positiveCorrelation_sum, gaussianVector_max_expectation_le_sqrt_two_log, …)_
    · `real_isHermitian_of_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:187`  _(also used by 3: sampleCovariance_concentration, subgaussian_rip_tail, pca_eigvec_perturbation)_
  · `centeredGaussianVector_symmetrizedCovariance_posSemidef_aux` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2156`  _(also used by 1: centeredGaussianVector_symmetrizedCovariance_properties)_
· `IsCenteredGaussianVector.posSemidef_symmetrizedCovariance` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4461` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ IsCenteredGaussianVector"]
  n1["· real_isHermitian_of_isSymm"]
  n2["· centeredGaussianVector_symmetrizedCovariance_posSemidef_aux"]
  n3["· IsCenteredGaussianVector.posSemidef_symmetrizedCovariance"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
