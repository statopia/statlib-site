# Proof narrative — rkhs_square_loss_approx_erm_polynomial_rate

Root: **rkhs_square_loss_approx_erm_polynomial_rate** (theorem) `Statlib/Nonparametric/Learning/RKHSPolynomialRate.lean:15` · topic `Nonparametric`
Closure: 142 declarations across 18 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 80: rkhsBall_uniform_bound, rkhsBall_lipschitz, kernelMetricSq_eq_norm_sub_sq, …)_
    ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 82: rkhsEmbedding_adjoint_singular, rkhsEmbedding_image_singular, kernelIntegralOperator_singular_eq, …)_
          ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 6: rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, kernelIntegralOperator_apply_ae, …)_
            ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
            ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 242: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
          ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 3: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae, rkhsEmbedding_isCompact_of_continuous_representer)_
          · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
        ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 53: rkhsEmbedding_norm_le, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
      ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 23: rkhsCovarianceOperator_isPositive, rkhsCovarianceOperator_isCompact, rkhsEmbedding_adjoint_singular, …)_
  ◆ `cOp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2392`  _(also used by 1: localized_rademacher_le_spectral)_
  ◆ `specAxis` — abbrev · `Statlib/Nonparametric/Spectral/Embedding.lean:2398`  _(also used by 1: localized_rademacher_le_spectral)_
    ★ `exists_observable_ball_approx_erm` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:52`
      · `square_prediction_loss` — private noncomputable def · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:20`
      · `reference_square_loss` — private noncomputable def · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:24`
      · `zero_augmented_excess_loss` — private noncomputable def · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:28`
      · `zero_augmented_excess_mean` — private noncomputable def · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:37`
      · `prediction_square_energy` — private noncomputable def · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:33`
      · `zero_augmented_excess_second_moment` — private noncomputable def · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:42`
      · `zero_augmented_prediction_budget` — private noncomputable def · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:47`
      ★ `rkhs_eval_bound` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:21`  _(also used by 1: rkhsBall_rademacher_complexity_dudley_le)_
        ◆ `evaluationFunctional` — noncomputable def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:37`  _(also used by 1: evaluationFunctional_norm)_
    ★ `evaluationFunctional_apply` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:116`
      ★ `conditional_mean_square_loss_moments` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:577`
    ★ `square_loss_excess_moment_budget` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:849`
        · `integral_eval_sq_eq_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2196`  _(also used by 1: rkhs_covariance_regularized_whitening_moments)_
          · `rkhsEmbedding_inner_eq_covariance` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2107`  _(also used by 3: rkhsEmbedding_ker_bot, rk024_kerJ_eq_kerC, rkhs_covariance_regularized_whitening_moments)_
        · `rkhsEmbedding_eigenvector_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2151`  _(also used by 1: rkhs_covariance_regularized_whitening_moments)_
      ★ `covariance_eigenvalues_summable_trace_le` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:242`
    ★ `spectral_subroot_profile_properties` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:344`
        ◆ `LocClass` — def · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:501`  _(also used by 2: LocClass_coe_eq_zero_of_r_nonpos, localized_rademacher_le_spectral)_
            ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 32: localized_rademacher_le_spectral, mem_spectralSubspace_of_mem_closure_range, spectralSubspace_inner_hilbertBasis_eq_singular_inner, …)_
            ◆ `spectralHilbertBasis` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1781`  _(also used by 8: spectralSubspace_inner_hilbertBasis_eq_singular_inner, rkhsBall_L2_finite_cover_le_internal, rkhsBall_L2_finite_cover_le_singleton_of_tail, …)_
        ◆ `specBasis` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2404`  _(also used by 1: localized_rademacher_le_spectral)_
        ◆ `wCoeff` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2433`
        ◆ `specMoment` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2440`
            · `wCoeff_nonneg` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2447`
        · `specMoment_nonneg` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2611`
          · `hb_coe` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2411`
            · `hb_bridge` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2421`
          · `summable_inner_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2469`
            · `wCoeff_le` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2457`
            · `summable_specMoment` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2496`
            · `tsum_weight_mul_sq_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:573`
            · `norm_proj_representer_le` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2480`
        · `specMoment_le` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2528`
        · `measurable_specMoment` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2622`
      · `empiricalRademacherComplexity_nonneg` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2652`
          ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 25: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
        ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 19: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound, …)_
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
        · `empiricalRademacherComplexity_le_sqrt_specMoment` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2659`
            · `integral_eval_eigenvector_sq_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2214`
            · `integral_eval_eigenvector_sq_comp_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2228`
            · `lintegral_eval_eigenvector_sq_comp_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2255`
            · `integrable_eval_sq_comp` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2282`
        ★ `integral_tsum_eval_sq_eq` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2307`  _(also used by 1: rkhs_covariance_regularized_whitening_moments)_
        · `wCoeff_mul_eigenvalue` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2705`
        · `summable_wCoeff_mul_eigenvalue` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2717`
        ★ `localized_rademacher_le_spectral_pos` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2731`  _(also used by 1: localized_rademacher_le_spectral)_
            · `compactSelfAdjoint_ker_orth_orth` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1191`  _(also used by 2: rk024_singular_expansion, compactSelfAdjoint_tsum_expansion)_
          · `positiveAxis_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3307`  _(also used by 4: rkhsCovarianceSingularVector_span_orth_eq_ker, rkhsCovarianceOperator_posAxis_span_orth_bot, rk024_singular_expansion, …)_
          · `mem_orthogonal_range_iff_generators` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3287`  _(also used by 1: rkhsCovarianceSingularVector_span_orth_eq_ker)_
        ★ `spectral_kernel_projection_ae` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:1311`
          ◆ `rkhsSingularVector` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2140`  _(also used by 14: rkhsEmbedding_adjoint_singular, rkhsEmbedding_image_singular, kernelIntegralOperator_singular_eq, …)_
            · `rkhsEmbedding_eigenvector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2177`  _(also used by 1: rkhsEmbedding_singular_system)_
            · `rkhsSingularVector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2901`
            · `rkhsSingularVector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2991`
            · `rkhsEmbedding_eigenvector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2120`
            · `rkhsSingularVector_pairwise` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3017`
          · `rkhsSingularVector_orthonormal` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3041`  _(also used by 2: rkhsEmbedding_singular_system, rkhsEmbedding_ball_image_eq_spectralEllipsoid)_
          · `rkhsEmbedding_singular_inner_cov` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3585`  _(also used by 1: mercer_cross_integral)_
            · `C_inv_sqrt_mul` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3520`
          · `rkhsEmbedding_singular_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3600`  _(also used by 2: rkhs_norm_eq_spectral_tsum, rkhsEmbedding_ball_image_eq_spectralEllipsoid)_
          ★ `orthonormal_tsum_inner_sq_le` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:1163`
        · `hilbert_parseval_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3573`  _(also used by 2: rkhs_norm_eq_spectral_tsum, rkhsBall_L2_finite_cover_le_singleton_of_tail)_
        ★ `spectral_projection_mem_localized_class` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:1193`
        ★ `spectral_projection_norm_le` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:1497`
        · `sqrt_integral_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:360`
      ★ `localized_prediction_rademacher_le_spectrum` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:1517`
          · `rademacher_contraction_with_offset` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:19`  _(also used by 1: rademacher_contraction)_
        ★ `empirical_rademacher_contraction_coordinatewise_countable` — theorem · `Statlib/StatFoundation/EmpiricalProcess/CoordinatewiseContraction.lean:13`
      ★ `localized_square_loss_empirical_contraction` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:1765`
    ★ `localized_square_loss_rademacher_le_profile` — private theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:2092`
      ◆ `rademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:67`  _(also used by 11: rademacher_l1_sample_envelope_square_complexity_bound, rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability, rademacher_l1_coordinate_entrywise_square_bound_probability, …)_
        ★ `empirical_excess_le_of_reference_closure` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:24`
            ★ `empirical_rademacher_weighted_peeling` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:665`
            ★ `empirical_rademacher_complexity_nonneg` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:13`
            ★ `localized_rademacher_measurable_integrable` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:871`
            ★ `rademacher_weighted_peeling` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:1064`
          ★ `weighted_rademacher_le_subroot` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:1192`
            ★ `localized_weights_second_moment` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:76`
            ◆ `empiricalAverage` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:35`  _(also used by 9: empirical_process_bounded_difference, rademacher_generalization_bound, finite_class_one_sided_deviation_tail_from_rademacher_complexity, …)_
            ◆ `uniformDeviation` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:43`  _(also used by 7: rkhsBall_uniform_deviation_dudley_le, empirical_process_bounded_difference, empirical_process_dudley_bound, …)_
            ★ `empirical_symmetrization` — theorem · `Statlib/StatFoundation/EmpiricalProcess/Symmetrization.lean:26`  _(also used by 2: empirical_process_dudley_bound, rademacher_generalization_bound)_
            ★ `weighted_empirical_sup_symmetrization` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:139`
          ★ `weighted_empirical_sup_integrable_mean_le` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:353`
            ★ `centered_weighted_class_properties` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:463`
            ★ `finite_sup_argmax_measurable` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:20`
            ★ `leave_one_out_maximum_properties` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:223`
            ★ `coordinate_entropy_measurable_bounded` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:677`
            ★ `entropy_convexity_under_integration` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:808`
            ★ `two_factor_entropy_tensorization` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:1496`
            ★ `finite_product_entropy_tensorization` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:1769`
            ★ `empirical_sup_coordinate_entropy_bound` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:2186`
            ★ `empirical_sup_entropy_difference_identity` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:2789`
            ★ `empirical_sup_laplace_derivative` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:3024`
            ★ `selected_coordinate_integral_bounds` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:3121`
            · `one_add_x_le_exp` — lemma · `Statlib/StatFoundation/BasicAnalysis/ExponentialBounds.lean:44`
            ★ `leave_one_out_integral_bounds` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:3279`
            ★ `bousquet_scalar_comparison` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:3524`
            ★ `empirical_sup_laplace_differential_inequality` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:3903`
            ★ `normalized_empirical_sup_log_mgf_bound` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:4361`
            ★ `exp_remainder_subgamma_bound` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:4575`
            · `measure_le_ofReal_of_measureReal_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/measure_le_ofReal_of_measureReal_le.lean:10`  _(also used by 7: offDiagCoeffVec_norm_sq_tail_le_frobenius, decoupledOffDiagQuadForm_prod_tail_le_lintegral_spectral, decoupledOffDiagQuadForm_prod_tail_le_lintegral_frobenius, …)_
            ★ `bousquet_finite_class_upper_tail` — theorem · `Statlib/StatFoundation/EmpiricalProcess/Bousquet.lean:4704`
          ★ `weighted_empirical_sup_upper_tail` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:545`
        ★ `finite_localized_excess_risk_upper_tail` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:1384`
      ★ `countable_localized_erm_bad_event_upper_tail` — private theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:1606`
    ★ `localized_excess_risk_of_subroot` — theorem · `Statlib/StatFoundation/EmpiricalProcess/LocalizedRisk.lean:1731`
  ★ `rkhs_square_loss_approx_erm_spectral_risk` — theorem · `Statlib/Nonparametric/Learning/RKHSSquareLoss.lean:2509`
★ `rkhs_square_loss_approx_erm_polynomial_rate` — theorem · `Statlib/Nonparametric/Learning/RKHSPolynomialRate.lean:15` **← headline**

> Closure has 142 declarations — diagram omitted (cap 60).
