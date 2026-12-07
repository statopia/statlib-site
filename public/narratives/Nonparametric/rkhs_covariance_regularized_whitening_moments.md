# Proof narrative — rkhs_covariance_regularized_whitening_moments

Root: **rkhs_covariance_regularized_whitening_moments** (theorem) `Statlib/Nonparametric/Spectral/RegularizedCovariance.lean:15` · topic `Nonparametric`
Closure: 25 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 117: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 5: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 2: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 58: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 33: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
  ★ `rkhsCovarianceOperator_isPositive` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:266`  _(also used by 2: rkhsEmbedding_singular_system, rkhs_norm_eq_spectral_tsum)_
    ★ `rkhsEmbedding_isCompact_of_continuous_representer` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:1910`  _(also used by 1: kernelIntegralOperator_isCompact)_
  ★ `rkhsCovarianceOperator_isCompact` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2059`  _(also used by 2: rkhsEmbedding_singular_system, rkhs_norm_eq_spectral_tsum)_
  · `rkhsEmbedding_inner_eq_covariance` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2107`  _(also used by 6: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_eigenvector_inner, …)_
  · `integral_eval_sq_eq_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2196`  _(also used by 3: covariance_eigenvalues_summable_trace_le, spectral_projection_mem_localized_class, spectral_kernel_projection_ae)_
    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 94: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm, …)_
  · `rkhsEmbedding_eigenvector_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2151`  _(also used by 3: covariance_eigenvalues_summable_trace_le, spectral_projection_mem_localized_class, rkhsEmbedding_eigenvector_norm)_
    · `compactSelfAdjoint_ker_orth_orth` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1191`  _(also used by 2: rk024_singular_expansion, compactSelfAdjoint_tsum_expansion)_
  · `positiveAxis_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3307`  _(also used by 4: spectral_kernel_projection_ae, rkhsCovarianceSingularVector_span_orth_eq_ker, rkhsCovarianceOperator_posAxis_span_orth_bot, …)_
        · `integral_eval_eigenvector_sq_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2214`
    · `integral_eval_eigenvector_sq_comp_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2228`
    · `lintegral_eval_eigenvector_sq_comp_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2255`
    · `integrable_eval_sq_comp` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2282`
  ★ `integral_tsum_eval_sq_eq` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2307`  _(also used by 2: localized_prediction_rademacher_le_spectrum, localized_rademacher_le_spectral_pos)_
  ★ `regularized_positive_operator_inverse_stability` — theorem · `Statlib/StatFoundation/BasicAnalysis/RegularizedInverse.lean:11`  _(also used by 2: bounded_random_design_ridge_population_risk, compact_positive_tikhonov_source_condition_bound)_
★ `rkhs_covariance_regularized_whitening_moments` — theorem · `Statlib/Nonparametric/Spectral/RegularizedCovariance.lean:15` **← headline**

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
  n9["★ rkhsCovarianceOperator_isPositive"]
  n10["★ rkhsEmbedding_isCompact_of_continuous_representer"]
  n11["★ rkhsCovarianceOperator_isCompact"]
  n12["· rkhsEmbedding_inner_eq_covariance"]
  n13["· integral_eval_sq_eq_norm_sq"]
  n14["▣ CompactPositiveSpectralAxis"]
  n15["· rkhsEmbedding_eigenvector_norm_sq"]
  n16["· compactSelfAdjoint_ker_orth_orth"]
  n17["· positiveAxis_span_orth_eq_ker"]
  n18["· integral_eval_eigenvector_sq_eq"]
  n19["· integral_eval_eigenvector_sq_comp_eq"]
  n20["· lintegral_eval_eigenvector_sq_comp_eq"]
  n21["· integrable_eval_sq_comp"]
  n22["★ integral_tsum_eval_sq_eq"]
  n23["★ regularized_positive_operator_inverse_stability"]
  n24["★ rkhs_covariance_regularized_whitening_moments"]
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
  n10 --> n0
  n10 --> n7
  n10 --> n1
  n10 --> n5
  n11 --> n0
  n11 --> n8
  n11 --> n10
  n11 --> n7
  n12 --> n0
  n12 --> n7
  n12 --> n8
  n13 --> n0
  n13 --> n7
  n13 --> n1
  n15 --> n0
  n15 --> n14
  n15 --> n8
  n15 --> n7
  n15 --> n12
  n17 --> n14
  n17 --> n16
  n18 --> n0
  n18 --> n14
  n18 --> n8
  n18 --> n13
  n18 --> n15
  n19 --> n0
  n19 --> n14
  n19 --> n8
  n19 --> n18
  n20 --> n0
  n20 --> n14
  n20 --> n8
  n20 --> n19
  n21 --> n0
  n21 --> n14
  n21 --> n8
  n21 --> n20
  n22 --> n0
  n22 --> n14
  n22 --> n8
  n22 --> n20
  n22 --> n21
  n22 --> n19
  n24 --> n0
  n24 --> n8
  n24 --> n9
  n24 --> n11
  n24 --> n7
  n24 --> n1
  n24 --> n12
  n24 --> n4
  n24 --> n13
  n24 --> n15
  n24 --> n17
  n24 --> n22
  n24 --> n23
  class n24 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
