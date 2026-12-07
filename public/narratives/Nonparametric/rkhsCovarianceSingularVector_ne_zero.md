# Proof narrative — rkhsCovarianceSingularVector_ne_zero

Root: **rkhsCovarianceSingularVector_ne_zero** (lemma) `Statlib/Nonparametric/Spectral/Embedding.lean:3167` · topic `Nonparametric`
Closure: 13 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 98: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
    ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 129: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
        ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 8: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 3: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
    ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 63: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ◆ `kernelIntegralOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:254`  _(also used by 31: kernelIntegralOperator_isPositive, kernelIntegralOperator_apply_ae, kernelIntegralOperator_isCompact, …)_
  ◆ `rkhsCovarianceSingularVector` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:3105`  _(also used by 11: rkhsCovarianceSingularVector_eigen, rkhsCovarianceSingularVector_inner, rkhsCovarianceSingularVector_norm_sq, …)_
  · `rkhsCovarianceSingularVector_adjoint_ne_zero` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3147`
· `rkhsCovarianceSingularVector_ne_zero` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3167` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["▣ RKHSModel"]
  n2["◆ rkhsMemLp"]
  n3["◆ bias"]
  n4["▣ DenseLayer"]
  n5["◆ apply"]
  n6["◆ rkhsLinearMap"]
  n7["· rkhsLinearMap_bound"]
  n8["◆ rkhsEmbedding"]
  n9["◆ kernelIntegralOperator"]
  n10["◆ rkhsCovarianceSingularVector"]
  n11["· rkhsCovarianceSingularVector_adjoint_ne_zero"]
  n12["· rkhsCovarianceSingularVector_ne_zero"]
  n2 --> n1
  n4 --> n3
  n5 --> n4
  n5 --> n3
  n6 --> n1
  n6 --> n2
  n6 --> n5
  n7 --> n1
  n7 --> n6
  n7 --> n2
  n8 --> n1
  n8 --> n6
  n8 --> n7
  n9 --> n1
  n9 --> n8
  n10 --> n0
  n10 --> n9
  n10 --> n8
  n11 --> n0
  n11 --> n9
  n11 --> n8
  n12 --> n0
  n12 --> n9
  n12 --> n10
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
