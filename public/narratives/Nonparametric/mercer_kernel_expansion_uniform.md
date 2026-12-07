# Proof narrative — mercer_kernel_expansion_uniform

Root: **mercer_kernel_expansion_uniform** (theorem) `Statlib/Nonparametric/Spectral/MercerUniform.lean:13` · topic `Nonparametric`
Closure: 22 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 127: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
        ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 8: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 3: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 59: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 38: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
  ◆ `mercerEigenfunction` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:5006`  _(also used by 5: mercerEigenfunction_orthonormal, mercer_kernel_expansion, mercer_kernel_expansion_feature, …)_
  · `mercerEigenfunction_continuous` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:5015`  _(also used by 2: mercerFeature_continuous, kernelIntegral_trace_eq_integral_diagonal)_
      ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 98: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
          · `compactSelfAdjoint_ker_orth_orth` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1191`  _(also used by 2: rk024_singular_expansion, compactSelfAdjoint_tsum_expansion)_
        · `positiveAxis_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3307`  _(also used by 4: spectral_kernel_projection_ae, rkhsCovarianceSingularVector_span_orth_eq_ker, rk024_singular_expansion, …)_
          · `rkhsEmbedding_inner_eq_covariance` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2107`  _(also used by 7: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_eigenvector_inner, …)_
        · `rkhsEmbedding_ker_bot` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3526`
      · `rkhsCovarianceOperator_posAxis_span_orth_bot` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3557`  _(also used by 1: rkhs_norm_eq_spectral_tsum)_
    ◆ `rkhsCovarianceOperator_spectralHilbertBasis` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:3565`  _(also used by 2: mercer_kernel_expansion, mercer_feature_basis)_
  ★ `mercer_diagonal_expansion` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:5096`  _(also used by 2: mercer_kernel_expansion, kernelIntegral_trace_eq_integral_diagonal)_
  ◆ `mercerFeature` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:5010`  _(also used by 3: mercerFeature_continuous, mercer_kernel_expansion_feature, mercer_feature_basis)_
  · `mercerFeature_mul_self` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:5031`  _(also used by 1: mercer_kernel_expansion_feature)_
★ `mercer_kernel_expansion_uniform` — theorem · `Statlib/Nonparametric/Spectral/MercerUniform.lean:13` **← headline**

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
  n8["◆ rkhsCovarianceOperator"]
  n9["◆ mercerEigenfunction"]
  n10["· mercerEigenfunction_continuous"]
  n11["▣ CompactPositiveSpectralAxis"]
  n12["· compactSelfAdjoint_ker_orth_orth"]
  n13["· positiveAxis_span_orth_eq_ker"]
  n14["· rkhsEmbedding_inner_eq_covariance"]
  n15["· rkhsEmbedding_ker_bot"]
  n16["· rkhsCovarianceOperator_posAxis_span_orth_bot"]
  n17["◆ rkhsCovarianceOperator_spectralHilbertBasis"]
  n18["★ mercer_diagonal_expansion"]
  n19["◆ mercerFeature"]
  n20["· mercerFeature_mul_self"]
  n21["★ mercer_kernel_expansion_uniform"]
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
  n10 --> n9
  n13 --> n11
  n13 --> n12
  n14 --> n0
  n14 --> n7
  n14 --> n8
  n15 --> n7
  n15 --> n8
  n15 --> n14
  n16 --> n7
  n16 --> n11
  n16 --> n8
  n16 --> n13
  n16 --> n15
  n17 --> n7
  n17 --> n11
  n17 --> n8
  n17 --> n16
  n18 --> n7
  n18 --> n9
  n18 --> n17
  n19 --> n9
  n20 --> n19
  n20 --> n9
  n21 --> n0
  n21 --> n8
  n21 --> n7
  n21 --> n9
  n21 --> n10
  n21 --> n18
  n21 --> n19
  n21 --> n4
  n21 --> n20
  class n21 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
