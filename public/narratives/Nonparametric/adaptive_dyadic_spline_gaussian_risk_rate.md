# Proof narrative — adaptive_dyadic_spline_gaussian_risk_rate

Root: **adaptive_dyadic_spline_gaussian_risk_rate** (theorem) `Statlib/Nonparametric/ModelSelection/AdaptiveSpline.lean:18` · topic `Nonparametric`
Closure: 191 declarations across 23 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
    ◆ `unitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:56`  _(also used by 11: unit_cube_dyadic_grid_finite_measurable_cover_basis_rate, unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate, unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate, …)_
  ◆ `splineUnitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/Spline.lean:170`  _(also used by 13: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, …)_
  ▣ `TensorProductSplineSystem` — structure · `Statlib/Nonparametric/Vocabulary/Spline.lean:21`  _(also used by 20: tensor_product_spline_sieve_series_function_measurable, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_pointwise_approximation, …)_
    ◆ `positiveDegreeCardinalBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:82`  _(also used by 3: positiveDegreeUniformBSpline, tensorProductPositiveDegreeBSplineSystem, tensorProductPositiveDegreeExtendedBSplineSystem)_
    ◆ `positiveDegreeUniformBSplineIntShift` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:113`  _(also used by 2: positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled, tensorProductPositiveDegreeExtendedBSplineSystem)_
        ◆ `positiveDegreeExtendedBSplineShift` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:120`  _(also used by 3: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo, unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
    ◆ `positiveDegreeExtendedUniformBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:126`  _(also used by 3: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, unitCubeBSplineTensorDual_polynomialReproduction, tensorProductPositiveDegreeExtendedBSplineSystem)_
        ◆ `tensorProductGridEquiv` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:46`  _(also used by 2: unitCubeBSplineTensorDual_polynomialReproduction, unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability)_
        ◆ `tensorProductGridIndex` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:52`  _(also used by 10: tensorProductLinearBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_eq_zero_of_exists_scaled_le_index, …)_
    ◆ `tensorProductPositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:133`  _(also used by 4: tensorProductPositiveDegreeExtendedBSplineBasis_continuous, tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo, unitCubeBSplineTensorDual_polynomialReproduction, …)_
    ◆ `unitCubePositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:187`  _(also used by 4: unitCubePositiveDegreeExtendedBSplineDual_polynomialEval_fin_linear, unitCubePositiveDegreeExtendedBSplineBasis_continuous, unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div, …)_
  ◆ `unitCubePositiveDegreeExtendedBSplineSystem` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:193`  _(also used by 14: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, …)_
  ◆ `tensorProductSplineSieve` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:158`  _(also used by 39: tensor_product_spline_sieve_series_function_measurable, unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 20: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `finiteLinearSpan` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:23`  _(also used by 10: selector_indicator_holder_class_approximation_error_le_of_net, selector_indicator_holder_class_approximation_error_le_rate, series_function_mem_finite_linear_span, …)_
  ◆ `tensorProductSplineClass` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:165`
      ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 27: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
      ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 8: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, fixedDirectionalDerivative_isHolderSmooth, fixedDirectionalDerivative_taylor_remainder_bound_on_box, …)_
      ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
  ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 99: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, …)_
  ◆ `unitCubeTraceHolderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:177`  _(also used by 5: unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate, unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate_explicit, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 234: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
        ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 67: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
        ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 112: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
      · `standardPi_absolutelyContinuous` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:42`
        · `integrable_exp_abs_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:241`  _(also used by 2: integral_cexp_mul_eq_zero_of_moments, standardPi_logSobolev_smooth_finiteFisher)_
      · `euclideanStandardGaussian_integrable_exp_of_lipschitz` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LipschitzConcentration.lean:30`
            ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 40: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
          ★ `gaussianMollifier_linearGrowth_pointwise_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:30170`
            · `standardGaussian_euclidean_integral_map_pullback` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23223`  _(also used by 1: gaussianVector_max_deviation_le_exp)_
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
          ★ `gaussianMollifier_fderiv_tendsto_ae_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:25762`
            ★ `gaussianKernel_iteratedFDeriv_local_polynomial_exponential_bound` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:29072`
          ★ `gaussianMollifier_contDiff_top_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:32994`
          ★ `gaussianMollifier_lipschitzWith_of_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:35191`
            · `euclidean_orthonormalBasis_norm_sq_eq_sum_repr_sq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23160`
            · `euclidean_dual_norm_sq_eq_sum_single` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23185`
            · `standardGaussian_euclidean_fderiv_coord_sum_pullback` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23241`
            · `standardGaussian_euclidean_fisher_pullback_integrable` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:23266`
            · `integrable_lipschitz_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:213`  _(also used by 3: gaussianVector_max_deviation_le_exp, stein_standardPi_moments, standardPi_logSobolev_smooth_finiteFisher)_
            · `pi_norm_le_sum_abs` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:274`
            ★ `jensen_inequality_prob` — theorem · `Statlib/StatFoundation/Concentration/MomentType/jensen_inequality_prob.lean:8`
            · `integrable_exp_norm_standardPi_of_nonneg` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:283`  _(also used by 2: standardPi_logSobolev_smooth_finiteFisher, integrable_exp_centered_lipschitz_standardPi)_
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
        ★ `standardGaussian_logSobolev_exp_lipschitz` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:35813`  _(also used by 2: gaussianMax_deviation_diagonal, gaussianVector_max_deviation_le_exp)_
      ★ `standardGaussian_logSobolev_lipschitz_euclidean` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:35887`
      · `lipschitzWith_const_mul_sub_const` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LipschitzConcentration.lean:138`
      · `herbst_differential_ineq_of_entropy` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LipschitzConcentration.lean:158`
      · `quadratic_bound_of_herbst_differential` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LipschitzConcentration.lean:200`
        ★ `subgaussian_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_meas_abs_ge_le_two_exp.lean:9`  _(also used by 6: subgaussian_linf_tail, lasso_noise_condition, coordinate_sample_envelope_good_profile_tail, …)_
      · `subgaussian_abs_tail_of_hasSubgaussianMGF` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LipschitzConcentration.lean:12`
    ★ `standardGaussian_lipschitz_concentration_euclidean` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LipschitzConcentration.lean:347`  _(also used by 1: gaussian_lipschitz_concentration)_
  ★ `gaussian_penalized_projection_oracle` — theorem · `Statlib/Nonparametric/ModelSelection/GaussianProjectionOracle.lean:15`
  ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 65: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
  ◆ `HasUnitCubePositiveDegreeExtendedBSplineTraceHolderSmoothProjectionRate` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:262`  _(also used by 3: unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate, unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate_explicit)_
      ◆ `unitCubePositiveDegreeExtendedBSplineSupportNode` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:214`  _(also used by 2: unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
        ★ `splineUnitCubeDomain_dist_le_of_forall_coord_abs_sub_le` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2105`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
          ★ `positiveDegreeCardinalBSpline_eq_zero_of_nonpos` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:32`  _(also used by 1: positiveDegreeUniformBSpline_eq_zero_of_scaled_le_index)_
          ★ `tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1165`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo)_
          ★ `positiveDegreeCardinalBSpline_eq_zero_of_ge_degree_plus_two` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:52`  _(also used by 1: positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled)_
          ★ `tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1181`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo)_
        ★ `unitCubePositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2117`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
        ★ `abs_sub_unitInterval_clamp_left_div_le_of_scaled_mem_Ioo` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2048`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
      ★ `unitCubePositiveDegreeExtendedBSplineSystem_mesh_support_radius_degree_plus_two` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2198`  _(also used by 1: unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate)_
      ★ `partition_of_unity_series_pointwise_approximation_error_bound` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:29`  _(also used by 2: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, tensor_product_linear_bspline_holder_projection_rate_of_local_partition)_
          ★ `positiveDegreeCardinalBSpline_succ_eq_weighted_adjacent` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1228`
          ★ `positiveDegreeCardinalBSpline_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1937`  _(also used by 1: tensorProductPositiveDegreeBSplineBasis_nonneg)_
          ★ `tensorProductPositiveDegreeExtendedBSplineBasis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2006`
        ★ `unitCubePositiveDegreeExtendedBSplineBasis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2146`
      ★ `unitCubePositiveDegreeExtendedBSplineSystem_basis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2247`  _(also used by 1: unit_cube_bspline_sieve_approximation_error_bound_of_local_error)_
            ★ `sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_prod_sum` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2016`
            ★ `sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1697`
          ★ `sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_one_of_mem_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2033`
        ★ `sum_unitCubePositiveDegreeExtendedBSplineBasis_eq_one` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2153`
      ★ `sum_unitCubePositiveDegreeExtendedBSplineSystem_basis_eq_one` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2256`  _(also used by 1: unit_cube_bspline_sieve_approximation_error_bound_of_local_error)_
    ★ `unit_cube_bspline_zero_order_holder_projection_rate_of_support_node` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:705`  _(also used by 2: unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate, unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate_explicit)_
    ▣ `UnitCubePositiveDegreeExtendedBSplineQuasiInterpolantCertificate` — structure · `Statlib/Nonparametric/Vocabulary/Spline.lean:286`
            ★ `positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:344`  _(also used by 1: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo)_
        ★ `positiveDegreeUniformBSplineIntShift_eq_zero_of_scaled_le_shift` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:319`  _(also used by 1: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo)_
            ★ `positiveDegreeExtendedUniformBSpline_linearIndependent_on_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:373`
          ★ `unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:954`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineDual_polynomialEval_fin_linear)_
        ★ `unitCubeBSplineTensorDual_polynomialReproduction_degreeSucc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:4156`  _(also used by 1: unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability)_
        ★ `unitCubeBSplineTensorDual_localStability` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:5314`  _(also used by 1: unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability)_
      ★ `unitCubeBSplineTensorDual_exists_uniform_sub_reproduction_degreeSucc_localStability_of_univariate` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:8582`
        · `positiveDegreeCardinalBSpline_ne_zero_of_pos` — private lemma · `Statlib/Nonparametric/Approximation/SplineFacts.lean:6664`
        ★ `positiveDegreeCardinalBSpline_marsdenIdentity` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2267`
            ★ `positiveDegreeCardinalBSpline_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:27`  _(also used by 1: positiveDegreeUniformBSpline_continuous)_
            ★ `positiveDegreeUniformBSplineIntShift_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:310`
          ★ `positiveDegreeExtendedUniformBSpline_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:336`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_continuous)_
        ★ `unitCubePositiveDegreeExtendedBSplineDual_exists_reproducing_degreeSucc_localStability` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:5492`  _(also used by 1: unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability)_
      ★ `unitCubePositiveDegreeExtendedBSplineDual_exists_uniform_reproducing_degreeSucc_localStability` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:6737`
    ★ `unitCubeBSplineTensorDual_exists_uniform_sub_reproduction_degreeSucc_localStability` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:8732`
      ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 54: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
      ★ `taylor_polynomial_as_finite_centered_coordinate_polynomial` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4667`  _(also used by 5: exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_depth_bound, …)_
          ★ `isHolderSmoothFunction_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:2867`  _(also used by 1: fixedDirectionalDerivative_taylor_remainder_bound_on_box)_
        ★ `holderSmoothBall_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:3063`  _(also used by 4: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_and_domain_output_bound, …)_
      ★ `holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4804`  _(also used by 9: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, exists_reluNetworkClass_holderSmooth_local_approx_on_centered_box_with_symbolic_budget, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_bound, …)_
    ★ `holder_smooth_ball_taylor_polynomial_error_of_degree_le` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:2028`
      ★ `partition_of_unity_weighted_function_pointwise_approximation_error_bound` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:501`  _(also used by 6: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_global_error_bound, finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, …)_
    ★ `unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:1755`
  ★ `unit_cube_bspline_holder_smooth_projection_rate` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:2211`  _(also used by 1: unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate)_
  ★ `dyadic_bias_variance_balance` — theorem · `Statlib/StatFoundation/BasicAnalysis/DyadicRateBalance.lean:10`  _(also used by 2: unit_cube_holder_regression_minimax_rate, unit_cube_haar_histogram_holder_rate_le)_
★ `adaptive_dyadic_spline_gaussian_risk_rate` — theorem · `Statlib/Nonparametric/ModelSelection/AdaptiveSpline.lean:18` **← headline**

> Closure has 191 declarations — diagram omitted (cap 60).
