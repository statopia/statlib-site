# Proof narrative — sampleCovarianceOperator_apply

Root: **sampleCovarianceOperator_apply** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:445` · topic `Nonparametric`
Closure: 7 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 131: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `sampleOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:370`  _(also used by 12: gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, sampleGramOperator, …)_
  ◆ `sampleCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:386`  _(also used by 1: sampleGram_hasEigenvalue_iff_sampleCovariance)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `sampleCovarianceOperator_apply` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:445` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ sampleOperator"]
  n2["◆ sampleCovarianceOperator"]
  n3["◆ bias"]
  n4["▣ DenseLayer"]
  n5["◆ apply"]
  n6["★ sampleCovarianceOperator_apply"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n5 --> n4
  n5 --> n3
  n6 --> n0
  n6 --> n2
  n6 --> n1
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
