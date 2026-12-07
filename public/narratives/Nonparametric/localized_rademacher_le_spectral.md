# Proof narrative — localized_rademacher_le_spectral

Root: **localized_rademacher_le_spectral** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:2852` · topic `Nonparametric`
Closure: 69 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 101: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 92: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm, …)_
            ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 7: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
            ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
            ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
            ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
          ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 3: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer)_
          · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
        ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 62: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
      ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 35: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
  ◆ `cOp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2392`  _(also used by 4: rkhs_square_loss_approx_erm_polynomial_rate, spectral_subroot_profile_properties, spectral_projection_mem_localized_class, …)_
  ◆ `specAxis` — abbrev · `Statlib/Nonparametric/Spectral/Embedding.lean:2398`  _(also used by 8: rkhs_square_loss_approx_erm_polynomial_rate, covariance_eigenvalues_summable_trace_le, spectral_subroot_profile_properties, …)_
  ◆ `LocClass` — def · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:501`  _(also used by 2: spectral_projection_mem_localized_class, localized_prediction_rademacher_le_spectrum)_
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 31: mem_spectralSubspace_of_mem_closure_range, spectralSubspace_inner_hilbertBasis_eq_singular_inner, rkhsBall_L2_finite_cover_le_internal, …)_
    ◆ `spectralHilbertBasis` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1781`  _(also used by 8: spectralSubspace_inner_hilbertBasis_eq_singular_inner, rkhsBall_L2_finite_cover_le_internal, rkhsBall_L2_finite_cover_le_singleton_of_tail, …)_
  ◆ `specBasis` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2404`  _(also used by 2: spectral_projection_mem_localized_class, localized_prediction_rademacher_le_spectrum)_
    ◆ `wCoeff` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2433`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
    ◆ `specMoment` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2440`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
      · `wCoeff_nonneg` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2447`
    · `specMoment_nonneg` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2611`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
        · `hb_coe` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2411`  _(also used by 1: spectral_projection_mem_localized_class)_
      · `hb_bridge` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2421`
      · `summable_inner_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2469`  _(also used by 1: spectral_projection_mem_localized_class)_
      · `wCoeff_le` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2457`
      · `summable_specMoment` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2496`
      · `tsum_weight_mul_sq_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:573`
      · `norm_proj_representer_le` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2480`
    · `specMoment_le` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2528`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
    · `measurable_specMoment` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2622`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
    · `empiricalRademacherComplexity_nonneg` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2652`  _(also used by 2: localized_prediction_rademacher_le_spectrum, localized_square_loss_rademacher_le_profile)_
        ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 31: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
        ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 26: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound, …)_
        ◆ `reprWeight` — def · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:530`
        · `summable_LocClass_weight` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:545`
        · `inner_reprWeight` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:534`
          · `zero_mem_LocClass` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:509`
            · `spectral_coeff_sq` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:386`
            · `spectral_coeff_sq_div` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:393`
            · `summable_div_min_of_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1058`  _(also used by 1: localizedEllipsoid_finite_cover_le_l2)_
            · `tsum_div_min_le_two` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1084`  _(also used by 1: localizedEllipsoid_finite_cover_le_l2)_
            · `localized_coeff_tsum_div_le_two` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:402`
            · `localized_cs_finset` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:221`  _(also used by 2: empirical_localized_rademacher_le_gram_spectrum, localized_rademacher_cs)_
            ★ `tsum_mul_sq_le` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:265`
          ★ `localized_inner_le_spectral` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:426`
        · `ciSup_LocClass_inner_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:520`
        · `finset_avg_sqrt_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:638`  _(also used by 1: empirical_localized_rademacher_le_gram_spectrum)_
            ★ `sum_tsum_rademacher_sq` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:319`
            · `sum_prod_bool` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:50`
            · `rademacher_sign_sum_mul` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:55`
            · `rademacher_sum_sq_mean` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:96`  _(also used by 2: empirical_localized_rademacher_le_gram_spectrum, rademacher_weighted_second_moment_eq)_
          ★ `tsum_rademacher_weighted_second_moment` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:337`
        · `sign_avg_spectral_sq_eq` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:597`
      · `empiricalRademacherComplexity_le_sqrt_spectral` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:656`
    · `empiricalRademacherComplexity_le_sqrt_specMoment` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2659`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
            · `integral_eval_sq_eq_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2196`  _(also used by 4: covariance_eigenvalues_summable_trace_le, spectral_projection_mem_localized_class, spectral_kernel_projection_ae, …)_
            · `rkhsEmbedding_inner_eq_covariance` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2107`  _(also used by 7: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_eigenvector_inner, …)_
            · `rkhsEmbedding_eigenvector_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2151`  _(also used by 4: covariance_eigenvalues_summable_trace_le, spectral_projection_mem_localized_class, rkhsEmbedding_eigenvector_norm, …)_
          · `integral_eval_eigenvector_sq_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2214`
      · `integral_eval_eigenvector_sq_comp_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2228`
      · `lintegral_eval_eigenvector_sq_comp_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2255`
      · `integrable_eval_sq_comp` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2282`
    ★ `integral_tsum_eval_sq_eq` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2307`  _(also used by 2: localized_prediction_rademacher_le_spectrum, rkhs_covariance_regularized_whitening_moments)_
    · `wCoeff_mul_eigenvalue` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2705`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
    · `summable_wCoeff_mul_eigenvalue` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2717`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
  ★ `localized_rademacher_le_spectral_pos` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2731`  _(also used by 1: localized_prediction_rademacher_le_spectrum)_
    · `eq_zero_of_tsum_mul_inner_sq_le_zero` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2810`
  · `LocClass_coe_eq_zero_of_r_nonpos` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2830`
  · `empiricalRademacherComplexity_eq_zero_of_coe_eq_zero` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2836`
★ `localized_rademacher_le_spectral` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2852` **← headline**

> Closure has 69 declarations — diagram omitted (cap 60).
