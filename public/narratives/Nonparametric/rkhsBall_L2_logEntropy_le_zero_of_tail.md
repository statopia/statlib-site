# Proof narrative — rkhsBall_L2_logEntropy_le_zero_of_tail

Root: **rkhsBall_L2_logEntropy_le_zero_of_tail** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:4780` · topic `Nonparametric`
Closure: 65 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 111: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 66: integral_eval_eigenvector_sq_eq, integral_eval_eigenvector_sq_comp_eq, lintegral_eval_eigenvector_sq_comp_eq, …)_
        ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 8: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
      ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 242: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 3: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 36: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ◆ `kernelIntegralOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:254`  _(also used by 15: kernelIntegralOperator_isPositive, kernelIntegralOperator_apply_ae, kernelIntegralOperator_isCompact, …)_
    ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 21: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 13: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
  ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 20: rkhsBall_logEntropy_L2_le, rkhsBall_logEntropyIntegral_truncated_le, rkhsBall_logEntropy_L2_le_of_range, …)_
      ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 22: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
    ◆ `rkhsSingularVector` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2140`  _(also used by 7: spectral_projection_mem_localized_class, rkhsEmbedding_adjoint_singular, kernelIntegralOperator_singular_eq, …)_
          · `rkhsEmbedding_inner_eq_covariance` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2107`  _(also used by 4: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_ker_bot, …)_
        · `rkhsEmbedding_singular_inner_cov` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3585`  _(also used by 2: spectral_projection_mem_localized_class, mercer_cross_integral)_
        · `C_inv_sqrt_mul` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3520`
      · `rkhsEmbedding_singular_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3600`  _(also used by 2: spectral_projection_mem_localized_class, rkhs_norm_eq_spectral_tsum)_
      · `rk024_ortho_sum_summable` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3748`
      · `rk024_ortho_sum_norm_sq` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3759`
      · `rkhsEmbedding_image_singular` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2943`  _(also used by 1: rkhsEmbedding_singular_system)_
            · `rkhsEmbedding_eigenvector_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2151`  _(also used by 4: covariance_eigenvalues_summable_trace_le, spectral_projection_mem_localized_class, integral_eval_eigenvector_sq_eq, …)_
          · `rkhsEmbedding_eigenvector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2177`  _(also used by 1: rkhsEmbedding_singular_system)_
        · `rkhsSingularVector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2901`
          · `rkhsSingularVector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2991`
          · `rkhsEmbedding_eigenvector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2120`
        · `rkhsSingularVector_pairwise` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3017`
      · `rkhsSingularVector_orthonormal` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3041`  _(also used by 2: spectral_projection_mem_localized_class, rkhsEmbedding_singular_system)_
      · `rk024_ortho_hasSum_inner_coeff` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3720`
            · `compactSelfAdjoint_ker_orth_orth` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1191`  _(also used by 1: compactSelfAdjoint_tsum_expansion)_
        · `positiveAxis_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3307`  _(also used by 3: spectral_kernel_projection_ae, rkhsCovarianceOperator_posAxis_span_orth_bot, rkhs_covariance_regularized_whitening_moments)_
            · `rk024_kerJ_eq_kerC` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3793`
          ★ `rk024_singular_expansion` — private theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3827`
        ★ `rk024_embedding_mem_singular_span_closure` — private theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3937`
      ★ `rk024_range_le_singular_span_closure` — private theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3973`
        · `rk024_pointwise_orth_mem_span_orth` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3692`
      · `rk024_closure_orth_self_eq_zero` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3703`
    ★ `rkhsEmbedding_ball_image_eq_spectralEllipsoid` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3996`  _(also used by 2: rkhsBall_L2_finite_cover_le_internal, rkhsBall_image_subset_spectralEllipsoid)_
      ◆ `rkhsCovarianceSingularVector` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:3105`  _(also used by 2: rkhsCovarianceSingularVector_ne_zero, kernelIntegral_nonzero_spectrum_eq_covariance)_
      · `rkhsCovarianceSingularVector_eigen` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3112`
            · `rkhsCovarianceSingularVector_adjoint_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3178`
          · `rkhsCovarianceSingularVector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3198`
            · `E_inv_sqrt_mul` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3099`  _(also used by 1: kernelIntegral_nonzero_spectrum_eq_covariance)_
          · `rkhsCovarianceSingularVector_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3224`
        · `rkhsCovarianceSingularVector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3250`
        · `rkhsCovarianceSingularVector_pairwise` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3263`
      · `rkhsCovarianceSingularVector_orthonormal` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3280`
        · `mem_orthogonal_range_iff_generators` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3287`  _(also used by 1: spectral_kernel_projection_ae)_
        · `rkhsCovarianceSingularVector_inner_embedding` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3318`
        · `adjoint_zero_iff_integral_zero` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3329`
        · `rkhsEmbedding_mem_ker_integral_iff` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3362`
      · `rkhsCovarianceSingularVector_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3393`
    ◆ `rkhsCovarianceAxis` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:3436`  _(also used by 3: kernelIntegral_nonzero_spectrum_eq_covariance, rkhsBall_L2_finite_cover_le_internal, rkhsBall_image_subset_spectralEllipsoid)_
    ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 36: specBasis, hb_coe, hb_bridge, …)_
      · `rkhsEmbedding_range_subset_integral_ker_orth` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4301`
    · `mem_spectralSubspace_of_mem_closure_range` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4320`  _(also used by 2: rkhsBall_L2_finite_cover_le_internal, rkhsBall_image_subset_spectralEllipsoid)_
    · `hilbert_parseval_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3573`  _(also used by 3: spectral_projection_mem_localized_class, localized_prediction_rademacher_le_spectrum, rkhs_norm_eq_spectral_tsum)_
    ◆ `spectralHilbertBasis` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1781`  _(also used by 7: specBasis, hb_coe, rkhsBall_L2_finite_cover_le_internal, …)_
      · `spectralHilbertBasis_coe` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1834`  _(also used by 1: spectralProjection_hasSum)_
      · `rkhsSingularVector_covarianceAxis` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4260`
    · `spectralSubspace_inner_hilbertBasis_eq_singular_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4335`  _(also used by 2: rkhsBall_L2_finite_cover_le_internal, rkhsBall_image_subset_spectralEllipsoid)_
  ★ `rkhsBall_L2_finite_cover_le_singleton_of_tail` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:4666`
  · `logEntropy_le_log_of_isCover` — lemma · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:257`  _(also used by 5: rkhsBall_L2_logEntropy_le_of_eigenvalues, rkhsBall_L2_logEntropy_le_of_polynomial_decay, spectralEllipsoid_logEntropy_le_of_tail, …)_
★ `rkhsBall_L2_logEntropy_le_zero_of_tail` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:4780` **← headline**

> Closure has 65 declarations — diagram omitted (cap 60).
