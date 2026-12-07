# Proof narrative — gaussianVector_max_deviation_le_exp

Root: **gaussianVector_max_deviation_le_exp** (lemma) `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:3877` · topic `StatFoundation`
Closure: 121 declarations across 15 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `IsCenteredGaussianVector` — structure · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:62`  _(also used by 46: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianMax_lowerTail_of_positiveCorrelation_sum, gaussianVector_max_expectation_le_sqrt_two_log, …)_
    ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 63: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 107: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 40: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  · `standardGaussian_euclidean_integral_map_pullback` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23223`
    ★ `gaussianMollifier_linearGrowth_pointwise_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:30170`
        · `lineDeriv_eq_deriv_coord` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:358`
        · `lipschitz_insertNth` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:382`
        · `lipschitz_memLp_gaussianReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:86`
            · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 10: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
            · `integrable_id_mul_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:98`
            · `integrable_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:86`  _(also used by 1: mills_ratio_gaussian)_
        · `standard_stein_identity` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:25`  _(also used by 3: centered_gaussian_square_moments, integral_hermite_eval_eq_zero, integral_hermite_eval_mul_succ)_
          · `steklov_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:63`
            · `forward_diff_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:107`
            · `backward_diff_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:120`
          · `symm_diff_quotient_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:132`
          · `steklov_sub_norm_le` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:143`
          · `steklov_tendsto_pointwise` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:178`
        · `standard_stein_identity_of_lipschitz` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:205`
        · `update_insertNth_eq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:373`
        · `integrable_id_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:199`  _(also used by 4: stein_product_integrability, standardPi_prod_coord_fst_integrable, standardPi_prod_coord_snd_integrable, …)_
          · `integrable_sq_coord` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:396`
          · `pi_norm_sq_le_sum_sq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:406`
        · `integrable_norm_sq_standardPi` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:418`
      · `standardPi_integration_by_parts_coord` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:432`  _(also used by 3: stein_standardPi_moments, standardPi_prod_integration_by_parts_fst, standardPi_prod_integration_by_parts_snd)_
        ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 239: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
        · `abs_le_of_deriv_bound` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:28`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
          · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
        · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 8: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
        · `integrable_of_contDiff_deriv_bounded_standardReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:50`  _(also used by 2: stein_weighted_gaussian_tail_bound, standardPi_logSobolev_smooth_finiteFisher)_
          · `memLp_polynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:146`  _(also used by 1: integrable_polynomial_mul_pdf_standard)_
        · `integrable_mul_polynomial_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:302`  _(also used by 1: integral_polynomial_mul_eq_zero_of_moments)_
      · `standardReal_integrationByParts_smooth_bddDeriv` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:202`
        · `integrable_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:659`
      · `integrable_quadratic_mul_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:784`  _(also used by 2: slepian_diagonal_smooth_comparison, integrable_quadratic_mul_exp_abs_mul_gaussianPDFReal)_
        · `gaussianKernel_fderiv_explicit` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25325`
      · `gaussianKernel_fderiv_norm_bound` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25374`
      · `integrable_norm_sq_scaledGaussianDensity_euclidean` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25633`
      · `gaussian_scaled_derivative_bound_integral_eq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25701`
        · `integrable_norm_sq_standardGaussianDensity_euclidean` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25432`
      · `gaussian_remainder_scaled_integral_tendsto_zero` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25490`
      · `standardPi_absolutelyContinuous` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:42`  _(also used by 1: standardGaussian_lipschitz_concentration_euclidean)_
    ★ `gaussianMollifier_fderiv_tendsto_ae_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25762`
      ★ `gaussianKernel_iteratedFDeriv_local_polynomial_exponential_bound` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:29072`
    ★ `gaussianMollifier_contDiff_top_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:32994`
    ★ `gaussianMollifier_lipschitzWith_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:35191`
            · `euclidean_orthonormalBasis_norm_sq_eq_sum_repr_sq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23160`
            · `euclidean_dual_norm_sq_eq_sum_single` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23185`
            · `standardGaussian_euclidean_fderiv_coord_sum_pullback` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23241`
            · `standardGaussian_euclidean_fisher_pullback_integrable` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23266`
  · `integrable_lipschitz_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:213`  _(also used by 2: stein_standardPi_moments, standardPi_logSobolev_smooth_finiteFisher)_
            · `pi_norm_le_sum_abs` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:274`
            ★ `jensen_inequality_prob` — theorem · `Statlib/StatFoundation/Concentration/MomentType/jensen_inequality_prob.lean:8`
            · `integrable_exp_abs_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:241`  _(also used by 3: integral_cexp_mul_eq_zero_of_moments, euclideanStandardGaussian_integrable_exp_of_lipschitz, standardPi_logSobolev_smooth_finiteFisher)_
    · `integrable_exp_norm_standardPi_of_nonneg` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:283`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            ★ `memLp_id` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:248`  _(also used by 1: gaussian_cameronMartin_density_moments_step_3)_
            ★ `integrable_sq_norm` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:259`
            · `sq_le_two_mul_exp` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/sq_le_two_mul_exp.lean:10`  _(also used by 2: softLower_two_components_mul_soft_le_two, subexp_mgf_le_of_sq_subgaussian_explicit)_
            ◆ `standardReal_ou_mehler` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1301`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            · `real_sqrt_one_sub_exp_neg_two_pos` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1566`
            · `integrable_linear_mul_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:688`  _(also used by 2: stein_one_dimensional_weighted_difference, stein_one_dimensional_coordinate_integrable)_
            · `integrable_linear_mul_exp_abs_mul_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:768`  _(also used by 2: stein_weighted_gaussian_tail_bound, stein_one_dimensional_weighted_difference)_
            · `weighted_gaussian_integrableExpSet_id_eq_univ` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:940`
            · `gaussian_kernel_eq_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:894`  _(also used by 5: steinIdentity_1D_gaussianReal, statopia_math_node_3447084782_0b7c2fe1, statopia_math_node_754496647_fa0d8931, …)_
            · `gaussian_kernel_exp_mul_zero_pdf` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:919`
            · `gaussian_convolution_nonneg_linearGrowth_contDiff_top` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1077`
            · `gaussian_convolution_linearGrowth_integrable` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1004`  _(also used by 4: gaussianMax_domIntegrand_integrable, gaussianMax_gaussKernel_integrable, gaussianMax_mollifier_pointwise_bound, …)_
            · `gaussian_convolution_linearGrowth_contDiff_top_of_bound` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1155`  _(also used by 2: gaussianMax_cube_root_comparison_diagonal_oneSided, standardPi_logSobolev_smooth_finiteFisher)_
            ★ `standardReal_integrable_affine_contract_of_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6752`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            · `standardReal_mehler_apply_zero` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1652`  _(also used by 2: standardReal_ou_mehler_basic, standardPi_logSobolev_smooth_finiteFisher)_
            ★ `standardReal_ou_mehler_integral_invariant` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6584`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            · `standardReal_mehler_integrand_integrable` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1578`  _(also used by 1: standardReal_mehler_apply_continuous)_
            · `standardReal_mehler_apply_pos` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1661`  _(also used by 1: standardReal_ou_mehler_basic)_
            ★ `integrable_id` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:253`
            ★ `standardReal_mehler_apply_contDiff` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1831`  _(also used by 1: standardReal_ou_mehler_basic)_
            ★ `standardReal_ou_mehler_fisher_integrable_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:7221`
            · `standardReal_ou_mehler_semigroup` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1308`
            ★ `standardReal_ou_mehler_log_growth_local_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:2755`
            · `standardReal_integrable_mul_log_of_pos_contDiff_deriv_bounded` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:80`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            · `memLp_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:43`  _(also used by 4: memLp_hermite_eval_mul, memLp_deriv_hermite_eval_mul, integral_hermite_eval_eq_zero, …)_
            · `integrable_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:52`  _(also used by 2: integral_hermite_eval_eq_zero, integral_hermite_eval_mul_succ)_
            · `integrable_linear_mul_exp_abs_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:762`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            ★ `standardReal_ou_mehler_time_hasDerivAt_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:3515`
            ★ `standardReal_ou_mehler_entropy_derivative_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:4353`
            ★ `standardReal_ou_mehler_generator_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:5360`
            ★ `standardReal_ou_mehler_time_deriv_linear_bound_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:3787`
            ★ `standardReal_ou_mehler_generator_memLp_two_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6343`
            ★ `standardReal_ou_mehler_log_growth_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:2122`
            ★ `standardReal_ou_mehler_entropy_ibp_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:7975`
            ★ `standardReal_ou_mehler_spatial_deriv_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6473`
            ★ `standardReal_ou_mehler_kernel_fisher_integrable_of_fisher_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:7173`
            ★ `standardReal_ou_mehler_fisher_pointwise_pos_of_kernel_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6968`
            ★ `standardReal_ou_mehler_fisher_decay_pos_of_fisher_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:8372`
            ★ `standardReal_ou_mehler_entropy_integrand_hasDerivAt_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:3747`
            ★ `standardReal_logSobolev_smooth_normalized_finiteFisher` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:8636`
            ★ `standardReal_logSobolev_smooth_finiteFisher` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:10962`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            · `standardReal_mehler_entropy_bound_of_C1` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:11159`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher)_
            · `standardPi_integrable_finCons` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:17382`  _(also used by 2: stein_product_coordinate_mul_integrable, stein_product_identity)_
            · `standardPi_integral_finCons` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:17338`  _(also used by 1: stein_product_identity)_
            · `standardPi_coord_fisher_integral_split` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:17415`
            ★ `standardPi_logSobolev_smooth_finiteFisher_coord` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:17559`
          ★ `standardGaussian_euclidean_logSobolev_smooth_finiteFisher` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23314`
        ★ `standardGaussian_logSobolev_exp_smooth_bddAbove` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23457`
      ★ `standardGaussian_logSobolev_exp_smooth` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23754`
    ★ `standardGaussian_logSobolev_exp_lipschitz_of_smooth_approximation` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:35543`
  ★ `standardGaussian_logSobolev_exp_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:35813`  _(also used by 2: gaussianMax_deviation_diagonal, standardGaussian_logSobolev_lipschitz_euclidean)_
  · `integrable_exp_centered_lipschitz_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:314`  _(also used by 1: gaussianMax_deviation_diagonal)_
      · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 9: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, stein_product_coordinate_mul_integrable, …)_
      · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 7: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
    · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
    · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
  ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussian_krr_empirical_prediction_risk, stein_standardPi_moments, statopia_math_node_1856637669_501c2fcb, …)_
  · `subgaussian_mgf_eq_of_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_mgf_eq_of_gaussian.lean:8`  _(also used by 3: empirical_process_nuclear_norm_bound, gaussianMax_standardized_expectation_bound, max_expectation_le_sqrt_two_log_of_marginalStandard)_
  · `IsCenteredGaussianVector.linearImage` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:600`
    ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
    · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 4: gaussian_whitening_from_projection_laws, isTight_of_charFun_tendsto_inner, cramer_wold_reverse, …)_
  · `map_eq_map_of_centeredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:317`  _(also used by 6: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, centeredGaussianVector_symmetrizedCovariance_properties, gaussian_regression_residual_law, …)_
  ★ `subgaussian_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_meas_ge_le_exp.lean:9`
· `gaussianVector_max_deviation_le_exp` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:3877` **← headline**

> Closure has 121 declarations — diagram omitted (cap 60).
