# Proof narrative — local_polynomial_reproduction

Root: **local_polynomial_reproduction** (theorem) `Statlib/Nonparametric/KernelRegression/LocalPolynomial.lean:146` · topic `Nonparametric`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ★ `local_polynomial_reproduction_step_1` — private theorem · `Statlib/Nonparametric/KernelRegression/LocalPolynomial.lean:10`
  ★ `local_polynomial_reproduction_step_2` — private theorem · `Statlib/Nonparametric/KernelRegression/LocalPolynomial.lean:39`
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `local_polynomial_reproduction` — theorem · `Statlib/Nonparametric/KernelRegression/LocalPolynomial.lean:146` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ local_polynomial_reproduction_step_1"]
  n1["★ local_polynomial_reproduction_step_2"]
  n2["◆ bias"]
  n3["▣ DenseLayer"]
  n4["◆ apply"]
  n5["★ local_polynomial_reproduction"]
  n3 --> n2
  n4 --> n3
  n4 --> n2
  n5 --> n0
  n5 --> n1
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
