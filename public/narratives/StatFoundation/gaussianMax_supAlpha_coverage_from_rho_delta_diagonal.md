# Proof narrative — gaussianMax_supAlpha_coverage_from_rho_delta_diagonal

Root: **gaussianMax_supAlpha_coverage_from_rho_delta_diagonal** (theorem) `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:9196` · topic `StatFoundation`
Closure: 78 declarations across 12 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsQuantileLevel` — def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:61`  _(also used by 7: quantile_le_of_coverage, kolmogorov_distance_transfer_to_quantile_coverage, bootstrap_coverage_from_distance_and_anticonc, …)_
  ◆ `KolmogorovDistanceLe` — def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:56`  _(also used by 5: kolmogorov_distance_transfer_to_quantile_coverage, bootstrap_coverage_from_distance_and_anticonc, smooth_comparison_to_kolmogorov, …)_
  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 19: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 41: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
  ◆ `quantile` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:125`  _(also used by 1: quantile_le_of_coverage)_
      ◆ `gaussianMax_anticoncentration_constant` — noncomputable def · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:2854`
  ★ `maxCoord_measurable` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:29`  _(also used by 8: finite_max_antiConcentration_union, bootstrapMaxLaw_isProbabilityMeasure, bootstrap_coverage_from_distance_and_anticonc, …)_
        ◆ `smoothStep` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:32`  _(also used by 3: smooth_comparison_to_kolmogorov, gaussianMax_smoothStep_deriv_cont, gaussianMax_smoothStep_deriv2_formula)_
      ◆ `smoothCutoff` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:37`  _(also used by 1: smooth_comparison_to_kolmogorov)_
        ◆ `smoothMax` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:37`  _(also used by 23: expSmoothMaxDiff, smoothMax_contDiff_gradient, interpolation_pointwise_derivative, …)_
        ★ `smooth_cutoff_indicator_sandwich` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:43`  _(also used by 1: smooth_comparison_to_kolmogorov)_
        ★ `smoothMax_bounds_max_log_card` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:75`  _(also used by 5: interpolation_expectation_differentiable, smoothMax_approximation_expectation, independent_coupling_transport, …)_
      ★ `smooth_cutoff_derivative_bounds` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:111`
            · `integrable_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:659`
            · `integrable_linear_mul_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:688`  _(also used by 3: stein_one_dimensional_weighted_difference, stein_one_dimensional_coordinate_integrable, integrable_linear_mul_exp_abs_standard)_
            · `integrable_linear_mul_exp_abs_mul_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:768`  _(also used by 2: stein_weighted_gaussian_tail_bound, stein_one_dimensional_weighted_difference)_
            · `weighted_gaussian_integrableExpSet_id_eq_univ` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:940`
            · `gaussian_kernel_eq_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:894`  _(also used by 4: statopia_math_node_3447084782_0b7c2fe1, statopia_math_node_754496647_fa0d8931, standardPi_logSobolev_smooth_finiteFisher, …)_
            · `gaussian_kernel_exp_mul_zero_pdf` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:919`
          · `gaussian_convolution_nonneg_linearGrowth_contDiff_top` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1077`
        · `gaussian_convolution_linearGrowth_integrable` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1004`
        · `gaussian_convolution_linearGrowth_contDiff_top_of_bound` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1155`  _(also used by 3: standardReal_mehler_apply_contDiff, standardPi_logSobolev_smooth_finiteFisher, standardPi_logSobolev_smooth_finiteFisher_coord)_
        · `gaussian_kernel_const_mul_hasDerivAt` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1262`
          · `gaussianMax_smoothStep_deriv_formula` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3486`  _(also used by 2: gaussianMax_smoothStep_deriv_cont, gaussianMax_smoothStep_deriv2_formula)_
        · `gaussianMax_smoothStep_hasDerivAt` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3741`
          · `gaussianMax_exp_shift_bound` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3248`
        · `gaussianMax_domIntegrand_integrable` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3288`
        · `gaussianMax_g` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3384`  _(also used by 1: gaussianMax_g)_
          · `gaussianMax_smoothCutoff_deriv_formula` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3913`
        · `gaussianMax_smoothCutoff_deriv_cont` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4918`
        · `gaussianMax_` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4171`
        · `gaussianMax_gaussian_decay` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3984`
        · `gaussianMax_stein_first_transfer` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4196`
          · `gaussianMax_smoothCutoff_deriv2_formula` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4964`
        · `gaussianMax_smoothCutoff_deriv2_sup_lower` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5018`
          · `gaussianMax_smoothStep_deriv_lipschitz` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3662`
        · `gaussianMax_smoothCutoff_deriv_lipschitz` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3946`
        · `gaussianMax_gaussKernel` — private noncomputable def · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4439`  _(also used by 2: gaussianMax_gaussKernel_even, gaussianMax_gaussKernel_nonneg)_
        · `gaussianMax_gaussian_first_moment` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4599`
        · `gaussianMax_gaussKernel_quad_integrable` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4508`
          · `gaussianMax_gaussKernel_linear_decay` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4538`
          · `gaussianMax_gaussKernel_mass` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4486`
        · `gaussianMax_gaussian_second_moment` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4652`
          · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
        · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 18: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
          ◆ `softmaxWeight` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:42`  _(also used by 6: smoothMax_contDiff_gradient, smoothMax_test_linear_growth, interpolation_integral_derivative, …)_
          ★ `softmax_weights_sum_nonneg` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:146`  _(also used by 4: smoothMax_test_linear_growth, interpolation_integral_derivative, interpolation_derivative_integrable, …)_
          ★ `smoothMax_gradient_eq_softmax` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:173`  _(also used by 4: smoothMax_contDiff_gradient, smoothMax_test_linear_growth, one_step_smooth_lindeberg_bound_bounded, …)_
            · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 26: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_vector_coord, …)_
            ★ `smoothMax_hessian_bounds` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:290`
          ★ `smoothMax_composed_diag_hessian_l1` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:341`
          · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 9: two_sample_ks_distribution_freeness_step_2, prob_gt_half, indep_cdf_expect_eq_compare_prob, …)_
          ★ `smoothMax_def_measurable_continuous` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:46`  _(also used by 8: interpolation_integral_derivative, interpolation_expectation_differentiable, smoothMax_approximation_expectation, …)_
          · `integrable_quadratic_mul_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:784`  _(also used by 3: integrable_quadratic_mul_exp_abs_mul_gaussianPDFReal, standardReal_ou_mehler_entropy_ibp_pos, gaussianMollifier_fderiv_tendsto_ae_of_lipschitz)_
            ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 117: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
            · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 8: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, stein_one_dimensional_coordinate_integrable, …)_
            · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 11: max_density_independent_gaussian, mills_ratio_gaussian, stein_gaussian_tail_bound, …)_
          ★ `steinIdentity_1D_gaussianReal` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianStein.lean:20`  _(also used by 1: steinIdentity_diagonal_gaussianVector)_
        ★ `slepian_diagonal_smooth_comparison` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:521`
        · `gaussianMax_gaussKernel_mass_shift` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5098`
          · `gaussianMax_gaussKernel_nonneg_shift` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5089`
          · `gaussianMax_gaussKernel_integrable` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5172`
            · `gaussianMax_gaussKernel_young` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5181`
          · `gaussianMax_gaussKernel_abs_moment` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5198`
        · `gaussianMax_mollifier_pointwise_bound` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5264`
      ★ `gaussianMax_cube_root_comparison_diagonal_oneSided` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:5357`
    ★ `gaussianMax_cube_root_comparison_diagonal` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:7782`  _(also used by 1: gaussianMax_cube_root_quantile_coverage_diagonal)_
      ★ `cdf_continuous_of_noAtoms` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:39`  _(also used by 2: tail_probability_limit_of_gaussian_weak_convergence_drift, statopia_math_node_702285318_fadca698)_
  ★ `maxCoord_cdf_continuous_diagonal` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:8929`
        ★ `exists_exactQuantile_cdf_continuous` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:71`
      ★ `quantile_comparison_of_kolmogorov` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:457`
      ★ `quantile_comparison_of_kolmogorov_reverse` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:517`
      ★ `quantile_antitone` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:339`
      ★ `symmDiff_Iic_subset_Ioc_of_between` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:585`
  ★ `quantile_coverage_exact` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:132`
    ★ `symmDiff_coverage_of_kolmogorov` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:612`
  ★ `gaussianMax_rho_ominus_from_rho_delta_diagonal` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:9031`
★ `gaussianMax_supAlpha_coverage_from_rho_delta_diagonal` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:9196` **← headline**

> Closure has 78 declarations — diagram omitted (cap 60).
