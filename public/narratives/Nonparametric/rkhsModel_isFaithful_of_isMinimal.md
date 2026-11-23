# Proof narrative — rkhsModel_isFaithful_of_isMinimal

Root: **rkhsModel_isFaithful_of_isMinimal** (theorem) `Statlib/Nonparametric/Vocabulary/RKHS.lean:135` · topic `Nonparametric`
Closure: 7 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 112: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `IsMinimal` — def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:122`
  ◆ `IsFaithful` — def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:127`  _(also used by 2: rkhsEmbedding_injective_of_fullSupport, rkhsEmbedding_injective_of_continuous_representer)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `rkhsModel_isFaithful_of_isMinimal` — theorem · `Statlib/Nonparametric/Vocabulary/RKHS.lean:135` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ IsMinimal"]
  n2["◆ IsFaithful"]
  n3["◆ bias"]
  n4["▣ DenseLayer"]
  n5["◆ apply"]
  n6["★ rkhsModel_isFaithful_of_isMinimal"]
  n1 --> n0
  n2 --> n0
  n4 --> n3
  n5 --> n4
  n5 --> n3
  n6 --> n0
  n6 --> n1
  n6 --> n2
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
