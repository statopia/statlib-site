# Proof narrative — meanEstimator_unbiased

Root: **meanEstimator_unbiased** (theorem) `Statlib/Nonparametric/FunctionalData/Mean.lean:19` · topic `Nonparametric`
Closure: 4 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `hilbertMean` — noncomputable def · `Statlib/StatFoundation/RandomVariable/HilbertValue/Vocabulary.lean:22`  _(also used by 5: meanEstimator_l2_error, meanEstimator_pointwise_holder, hilbertCovarianceForm_integrability_bridge, …)_
    ◆ `FunctionalData` — abbrev · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:15`  _(also used by 6: hilbert_mean_empirical_bernstein_confidence_ball, meanEstimator_pointwise_holder, leading_functional_pca_perturbation_bound, …)_
  ◆ `functionalMeanEstimator` — noncomputable def · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:23`  _(also used by 5: hilbert_mean_empirical_bernstein_confidence_ball, meanEstimator_l2_error, meanEstimator_pointwise_holder, …)_
★ `meanEstimator_unbiased` — theorem · `Statlib/Nonparametric/FunctionalData/Mean.lean:19` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hilbertMean"]
  n1["◆ FunctionalData"]
  n2["◆ functionalMeanEstimator"]
  n3["★ meanEstimator_unbiased"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
