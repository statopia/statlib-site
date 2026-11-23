# Proof narrative — rkhsEmbedding_injective_of_continuous_representer

Root: **rkhsEmbedding_injective_of_continuous_representer** (lemma) `Statlib/Nonparametric/Spectral/Embedding.lean:4994` · topic `Nonparametric`
Closure: 11 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 109: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `IsFaithful` — def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:127`  _(also used by 1: rkhsModel_isFaithful_of_isMinimal)_
    ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 5: rkhsEmbedding_adjoint_apply, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer, …)_
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 227: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 3: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer)_
    · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 60: rkhsEmbedding_norm_le, rkhsEmbedding_adjoint_apply, rkhsCovarianceOperator, …)_
  ★ `rkhsEmbedding_injective_of_fullSupport` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:196`
· `rkhsEmbedding_injective_of_continuous_representer` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4994` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ IsFaithful"]
  n2["◆ rkhsMemLp"]
  n3["◆ bias"]
  n4["▣ DenseLayer"]
  n5["◆ apply"]
  n6["◆ rkhsLinearMap"]
  n7["· rkhsLinearMap_bound"]
  n8["◆ rkhsEmbedding"]
  n9["★ rkhsEmbedding_injective_of_fullSupport"]
  n10["· rkhsEmbedding_injective_of_continuous_representer"]
  n1 --> n0
  n2 --> n0
  n4 --> n3
  n5 --> n4
  n5 --> n3
  n6 --> n0
  n6 --> n2
  n6 --> n5
  n7 --> n0
  n7 --> n6
  n7 --> n2
  n8 --> n0
  n8 --> n6
  n8 --> n7
  n9 --> n0
  n9 --> n1
  n9 --> n8
  n9 --> n2
  n9 --> n5
  n10 --> n1
  n10 --> n8
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
