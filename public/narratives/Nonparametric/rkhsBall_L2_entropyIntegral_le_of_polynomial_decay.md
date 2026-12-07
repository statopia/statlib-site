# Proof narrative — rkhsBall_L2_entropyIntegral_le_of_polynomial_decay

Root: **rkhsBall_L2_entropyIntegral_le_of_polynomial_decay** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:4928` · topic `Nonparametric`
Closure: 121 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 43: integral_eval_eigenvector_sq_eq, integral_eval_eigenvector_sq_comp_eq, lintegral_eval_eigenvector_sq_comp_eq, …)_
  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 112: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
        ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 8: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 243: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 3: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 35: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ◆ `kernelIntegralOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:254`  _(also used by 13: kernelIntegralOperator_isPositive, kernelIntegralOperator_apply_ae, kernelIntegralOperator_isCompact, …)_
    ◆ `spectralEigenvalueAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1341`  _(also used by 1: spectralEigenvalueAxis_tendsto_zero)_
  ◆ `spectralAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1345`  _(also used by 5: spectralAxis_tendsto_zero, compactPositive_spectralAxis_sorted, spectralEllipsoid_logEntropy_le_of_polynomial_decay_const, …)_
    ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 19: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 11: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
  ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 17: rkhsBall_logEntropy_L2_le, rkhsBall_logEntropyIntegral_truncated_le, rkhsBall_logEntropy_L2_le_of_range, …)_
  ◆ `spectralEllipsoidRateConstant` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1812`  _(also used by 3: spectralEllipsoid_logEntropy_le_of_polynomial_decay_const, spectralEllipsoid_logEntropy_le_of_polynomial_decay, spectralEllipsoid_entropyIntegral_le_of_polynomial_decay)_
    · `sqrt_mul_rpow_two_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2205`
    · `div_rpow_eq_mul_rpow_neg` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2212`
  ★ `entropyIntegral_le_of_rate` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2219`  _(also used by 1: spectralEllipsoid_entropyIntegral_le_of_polynomial_decay)_
    ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 27: specBasis, hb_coe, hb_bridge, …)_
    ◆ `spectralHilbertBasis` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1781`  _(also used by 5: specBasis, hb_coe, rkhsBall_L2_finite_cover_le_internal, …)_
    ◆ `rkhsEllipsoidSub` — def · `Statlib/Nonparametric/Spectral/Embedding.lean:4819`
  ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 21: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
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
      ★ `rkhsEmbedding_ball_image_eq_spectralEllipsoid` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3996`  _(also used by 2: rkhsBall_L2_finite_cover_le_internal, rkhsBall_L2_finite_cover_le_singleton_of_tail)_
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
      ◆ `rkhsCovarianceAxis` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:3436`  _(also used by 3: kernelIntegral_nonzero_spectrum_eq_covariance, rkhsBall_L2_finite_cover_le_internal, rkhsBall_L2_finite_cover_le_singleton_of_tail)_
        · `rkhsEmbedding_range_subset_integral_ker_orth` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4301`
      · `mem_spectralSubspace_of_mem_closure_range` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4320`  _(also used by 2: rkhsBall_L2_finite_cover_le_internal, rkhsBall_L2_finite_cover_le_singleton_of_tail)_
        · `spectralHilbertBasis_coe` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1834`  _(also used by 1: spectralProjection_hasSum)_
        · `rkhsSingularVector_covarianceAxis` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4260`
      · `spectralSubspace_inner_hilbertBasis_eq_singular_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4335`  _(also used by 2: rkhsBall_L2_finite_cover_le_internal, rkhsBall_L2_finite_cover_le_singleton_of_tail)_
    · `rkhsBall_image_subset_spectralEllipsoid` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4833`
            · `clm_norm_apply_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:51`  _(also used by 2: inner_self_abs_le_norm, compact_selfadj_has_nontrivial_eigenvalue)_
          · `eigenvalue_le_opNorm` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1349`
        · `spectralEigenvalueAxis_bddAbove` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1365`
      · `finite_setOf_lt_eigenvalue_of_axis_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1303`
      · `log_ceil_prod_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1557`
            · `head_rank_eq_ncard` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1354`
        · `spectralEigenvalueAxis_eq_of_interval` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1474`
          · `spectralAxis_sq_eq_of_head` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1374`
          · `log_one_add_le_rpow` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1443`
        · `log_factor_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1606`
          ★ `sum_rank_le_range` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1170`
        · `sum_rank_le_range_of_card` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1431`
        · `antitone_inv_sqrt_succ` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1698`
          · `inv_sqrt_succ_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1464`
        · `sum_inv_sqrt_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1482`
      · `sum_log_factor_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1708`
          ◆ `Ell` — def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:587`
            · `encard_le_nat_of_forall_finset_card_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:564`
            · `packingNumber_le_nat_of_finset_bound` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:577`
            · `toReal_lt_dist_of_isSeparated` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:791`
            · `volume_unitBall_ne_zero` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:705`
            · `volume_unitBall_ne_top` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:710`
            · `ratio_add_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:639`
            · `Ell_add_closedBall_subset` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:652`
            ◆ `diagLM` — def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:590`
            · `diagLM_apply` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:594`
            · `mul_div_self` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:608`
            · `diagLM_image_closedBall` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:611`
            · `diagLM_det` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:599`
            · `volume_Ell` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:629`
            · `volume_Ell_add_closedBall_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:689`
            · `card_le_of_dist_separated` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:717`
            · `packingNumber_Ell_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:800`
            · `coveringNumber_Ell_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:815`
          · `exists_finset_isCover_Ell` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:821`
            · `comb_coord_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:80`
            · `comb_coord_not_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:97`
            · `hilbert_parseval_norm_sq` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1720`
        · `hilbertBasis_finset_norm_sub_sq_eq` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:116`  _(also used by 2: ellipsoid_head_cover_dist_le, ellipsoid_head_cover_dist_le_l2)_
          · `spectralEllipsoid_tail_sq_le_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1888`
          · `norm_frame_sub_eq_dist` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:876`
        · `spectralEllipsoid_finite_cover_le_l2_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:920`  _(also used by 1: localizedEllipsoid_finite_cover_le_l2)_
      · `spectralEllipsoid_finite_cover_le_l2` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1037`  _(also used by 1: spectralEllipsoid_logEntropy_le_l2)_
    · `logEntropy_le_log_of_isCover` — lemma · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:257`  _(also used by 4: rkhsBall_L2_logEntropy_le_of_eigenvalues, rkhsBall_L2_logEntropy_le_zero_of_tail, spectralEllipsoid_logEntropy_le_of_tail, …)_
      · `spectralAxis_sq_exists_eq_eigenvalue` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1529`  _(also used by 1: compactPositive_spectralAxis_sorted)_
        · `spectralEigenvalueAxis_antitone` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1384`
      · `spectralAxis_antitone` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1512`  _(also used by 1: compactPositive_spectralAxis_sorted)_
        · `spectralEllipsoid_tail_sq_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1950`  _(also used by 2: ellipsoid_head_cover_dist_le, ellipsoid_head_cover_dist_le_l2)_
      · `spectralEllipsoid_singleton_cover` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1778`
    ★ `spectralEllipsoid_logEntropy_le_of_polynomial_decay_general` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1826`  _(also used by 1: spectralEllipsoid_logEntropy_le_of_polynomial_decay_const)_
  · `rkhsBall_L2_logEntropy_le_of_polynomial_decay` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:4875`
★ `rkhsBall_L2_entropyIntegral_le_of_polynomial_decay` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:4928` **← headline**

> Closure has 121 declarations — diagram omitted (cap 60).
