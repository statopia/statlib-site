# Proof narrative — tikhonov_strong_minimality

Root: **tikhonov_strong_minimality** (theorem) `Statlib/Nonparametric/FunctionalData/Tikhonov.lean:307` · topic `Nonparametric`
Closure: 6 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `tikhonov_risk_bound_functional_linear_regression_step_1` — private theorem · `Statlib/Nonparametric/FunctionalData/Tikhonov.lean:10`
      ★ `tikhonov_risk_bound_functional_linear_regression_step_2` — private theorem · `Statlib/Nonparametric/FunctionalData/Tikhonov.lean:103`
    ★ `tikhonov_risk_bound_functional_linear_regression_step_3` — private theorem · `Statlib/Nonparametric/FunctionalData/Tikhonov.lean:160`
  ★ `tikhonov_risk_bound_functional_linear_regression_step_4` — private theorem · `Statlib/Nonparametric/FunctionalData/Tikhonov.lean:219`
  ◆ `FunctionalData` — abbrev · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:15`  _(also used by 6: hilbert_mean_empirical_bernstein_confidence_ball, meanEstimator_pointwise_holder, leading_functional_pca_perturbation_bound, …)_
★ `tikhonov_strong_minimality` — theorem · `Statlib/Nonparametric/FunctionalData/Tikhonov.lean:307` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ tikhonov_risk_bound_functional_linear_regression_step_1"]
  n1["★ tikhonov_risk_bound_functional_linear_regression_step_2"]
  n2["★ tikhonov_risk_bound_functional_linear_regression_step_3"]
  n3["★ tikhonov_risk_bound_functional_linear_regression_step_4"]
  n4["◆ FunctionalData"]
  n5["★ tikhonov_strong_minimality"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
