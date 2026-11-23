# Proof narrative — kernelIntegralOperator_apply_ae

Root: **kernelIntegralOperator_apply_ae** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:317` · topic `Nonparametric`
Closure: 10 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 109: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 5: rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, rkhsEmbedding_isCompact_of_continuous_representer, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 227: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 2: rkhsEmbedding_norm_le, rkhsEmbedding_isCompact_of_continuous_representer)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 60: rkhsEmbedding_norm_le, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
  ◆ `kernelIntegralOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:254`  _(also used by 33: kernelIntegralOperator_isPositive, kernelIntegralOperator_isCompact, kernelIntegralOperator_singular_eq, …)_
★ `kernelIntegralOperator_apply_ae` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:317` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ rkhsMemLp"]
  n2["◆ bias"]
  n3["▣ DenseLayer"]
  n4["◆ apply"]
  n5["◆ rkhsLinearMap"]
  n6["· rkhsLinearMap_bound"]
  n7["◆ rkhsEmbedding"]
  n8["◆ kernelIntegralOperator"]
  n9["★ kernelIntegralOperator_apply_ae"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n4 --> n2
  n5 --> n0
  n5 --> n1
  n5 --> n4
  n6 --> n0
  n6 --> n5
  n6 --> n1
  n7 --> n0
  n7 --> n5
  n7 --> n6
  n8 --> n0
  n8 --> n7
  n9 --> n0
  n9 --> n8
  n9 --> n7
  n9 --> n5
  n9 --> n1
  n9 --> n4
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
