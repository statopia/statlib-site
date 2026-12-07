# Proof narrative — exists_nonexpansive_density_projection

Root: **exists_nonexpansive_density_projection** (theorem) `Statlib/Nonparametric/DensityEstimation/DensityProjection.lean:14` · topic `Nonparametric`
Closure: 7 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `ParametricFamily` — abbrev · `Statlib/StatFoundation/Statistics/Sufficiency/Basic.lean:52`  _(also used by 5: IsSufficient, IsUnbiased, ae_eq_of_complete_unbiased, …)_
    ◆ `IsComplete` — def · `Statlib/StatFoundation/Statistics/Sufficiency/Basic.lean:57`  _(also used by 2: ae_eq_of_complete_unbiased, lehmannScheffe_umvue)_
  ★ `exists_lipschitz_projection_closed_convex` — theorem · `Statlib/StatFoundation/BasicAnalysis/ConvexProjection.lean:10`
★ `exists_nonexpansive_density_projection` — theorem · `Statlib/Nonparametric/DensityEstimation/DensityProjection.lean:14` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["◆ apply"]
  n3["◆ ParametricFamily"]
  n4["◆ IsComplete"]
  n5["★ exists_lipschitz_projection_closed_convex"]
  n6["★ exists_nonexpansive_density_projection"]
  n1 --> n0
  n2 --> n1
  n2 --> n0
  n4 --> n3
  n5 --> n4
  n6 --> n2
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
