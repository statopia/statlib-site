# Proof narrative — dyadic_piecewise_affine_hierarchical_decomposition

Root: **dyadic_piecewise_affine_hierarchical_decomposition** (theorem) `Statlib/Nonparametric/Approximation/DyadicInterpolation.lean:33` · topic `Nonparametric`
Closure: 8 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `rhoEnd` — private def · `Statlib/Nonparametric/Approximation/DyadicInterpolation.lean:8`
  ◆ `hierarchicalCoefficient` — private def · `Statlib/Nonparametric/Approximation/DyadicInterpolation.lean:14`
  ◆ `vTent` — private def · `Statlib/Nonparametric/Approximation/DyadicInterpolation.lean:21`
  ◆ `vTentLvl` — private def · `Statlib/Nonparametric/Approximation/DyadicInterpolation.lean:27`
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, mixedCenteredDifference_le_of_memCubeHolder_step_16, …)_
★ `dyadic_piecewise_affine_hierarchical_decomposition` — theorem · `Statlib/Nonparametric/Approximation/DyadicInterpolation.lean:33` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ rhoEnd"]
  n1["◆ hierarchicalCoefficient"]
  n2["◆ vTent"]
  n3["◆ vTentLvl"]
  n4["◆ bias"]
  n5["▣ DenseLayer"]
  n6["◆ apply"]
  n7["★ dyadic_piecewise_affine_hierarchical_decomposition"]
  n3 --> n2
  n5 --> n4
  n6 --> n5
  n6 --> n4
  n7 --> n0
  n7 --> n1
  n7 --> n3
  n7 --> n2
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
