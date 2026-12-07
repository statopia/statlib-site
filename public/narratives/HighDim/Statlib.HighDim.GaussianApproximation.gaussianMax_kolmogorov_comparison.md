# Proof narrative — Statlib.HighDim.GaussianApproximation.gaussianMax_kolmogorov_comparison

Root: **Statlib.HighDim.GaussianApproximation.gaussianMax_kolmogorov_comparison** (theorem) `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:5328` · topic `HighDim`
Closure: 181 declarations across 19 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `covDiagMin` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:3494`
    · `covDiagMax` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:3490`
    · `covEntryMaxDiff` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:3485`
        ▣ `IsCenteredGaussianVector` — structure · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:62`  _(also used by 37: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianMax_lowerTail_of_positiveCorrelation_sum, gaussianVector_max_expectation_le_sqrt_two_log, …)_
        ◆ `canonicalGaussianVector` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:408`  _(also used by 8: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, IsCenteredGaussianVector.map_eq_canonicalGaussianVector, gaussian_regression_residual_law, …)_
            ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 82: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
        ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 82: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
            · `real_isHermitian_of_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:187`  _(also used by 3: sampleCovariance_concentration, subgaussian_rip_tail, pca_eigvec_perturbation)_
          · `centeredGaussianVector_symmetrizedCovariance_posSemidef_aux` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2156`  _(also used by 1: IsCenteredGaussianVector.posSemidef_symmetrizedCovariance)_
            · `star_dot_mulVec_adjoint'` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:412`
        · `canonicalGaussianVector_linearCombination` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:422`
            · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 2: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step)_
            · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 4: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
            · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
            · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
            ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 3: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, standardPi_projection_law_real)_
        · `canonicalGaussianVector_quadratic` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:441`
        · `canonicalGaussianVector_isCenteredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:466`  _(also used by 6: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussian_regression_residual_law, gaussianPair_openCone_probability, …)_
            ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 44: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
            · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 3: gaussian_whitening_from_projection_laws, isTight_of_charFun_tendsto_inner, cramer_wold_reverse)_
          · `map_eq_map_of_centeredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:317`  _(also used by 5: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianVector_max_deviation_le_exp, gaussian_regression_residual_law, …)_
        · `centeredGaussianVector_symmetrizedCovariance_properties` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2297`  _(also used by 1: IsCenteredGaussianVector.map_eq_canonicalGaussianVector)_
            · `charFun_linearCombination_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:582`
            ★ `centeredGaussian_linearImages_indep` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:706`  _(also used by 1: gaussianResidual_indep_pair)_
        ◆ `HasIntervalAntiConcentration` — def · `Statlib/StatFoundation/Vocabulary/Resampling.lean:36`  _(also used by 7: gaussianMax_density_anticoncentration_diagonal, finite_max_antiConcentration_union, kolmogorov_distance_transfer_to_quantile_coverage, …)_
            ★ `gaussianReal_interval_antiConcentration` — theorem · `Statlib/StatFoundation/Convergence/Resampling/AntiConcentration.lean:22`  _(also used by 4: gaussianMax_density_anticoncentration_diagonal, bootstrap_coverage_from_distance_and_anticonc, gaussianMax_anticoncentration_unionBound, …)_
            · `statopia_math_node_4199699171_4fee564d` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2593`
            · `statopia_math_node_2549007082_f8a5322c` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2929`
            · `statopia_math_node_378730772_bf9ef6ff` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3019`
            · `statopia_math_node_538507610_1d8dcbb9` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3162`
            · `statopia_math_node_4230594404_1b492660` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3245`
            · `statopia_math_node_3399840384_438eebb0` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1339`
            · `probMeasure_eq_of_charFun_eq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:114`  _(also used by 2: cramer_wold_charFun, cramer_wold_reverse)_
            · `standardPi_map_mulVec_of_orthogonal` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1541`  _(also used by 2: map_unitary_gaussian_column_normSq, resolvent_trace_eq_integral_empirical)_
            · `statopia_math_node_2888319970_b89b59a1` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1285`
            · `statopia_math_node_1996000445_a38b6884` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:984`
            · `gaussian_kernel_eq_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:894`  _(also used by 6: steinIdentity_1D_gaussianReal, gaussianMax_gaussKernel_mass, gaussian_kernel_exp_mul_zero_pdf, …)_
            · `statopia_math_node_1014716659_9d46a086` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:29`
            · `statopia_math_node_754496647_fa0d8931` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1075`
            · `statopia_math_node_1476627560_58401560` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1137`
            · `statopia_math_node_3204550981_ea69a423` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1713`
            · `statopia_math_node_2095994349_9dcb2508` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:70`
            · `statopia_math_node_2435083385_f33a43ed` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:151`
            · `statopia_math_node_4087509482_06f0d8a8` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:359`
            · `statopia_math_node_3339224800_846a030a` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:394`
            · `statopia_math_node_1031707176_4e1bc94d` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:434`
            · `statopia_math_node_4182489057_4843d546` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1864`
            · `statopia_math_node_701633499_feee7bce` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1940`
            · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 5: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
            · `statopia_math_node_3447084782_0b7c2fe1` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:458`
            · `statopia_math_node_1856637669_501c2fcb` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:547`
            · `statopia_math_node_3780787970_aaf7e7f1` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:679`
            · `statopia_math_node_1927148436_5cc2d170` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:770`
            · `statopia_math_node_1113073348_230cc1b2` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2017`
            · `statopia_math_node_411077632_3bf2c30c` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3679`
            · `statopia_math_node_942450249_89e1322e` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3705`
            · `statopia_math_node_3086527744_099af630` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3743`
            ★ `cdf_continuous_of_noAtoms` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:39`  _(also used by 2: tail_probability_limit_of_gaussian_weak_convergence_drift, maxCoord_cdf_continuous_diagonal)_
            · `statopia_math_node_702285318_fadca698` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3848`
            · `statopia_math_node_2819923479_d98cc4e6` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2393`
          · `standardPi_polyhedron_increment_le` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3905`
        · `statopia_math_node_655384580_28682dea` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4176`
      · `gaussianVector_rectangle_increment_le` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4222`  _(also used by 1: gaussianMax_nazarov_anticoncentration)_
    ★ `nazarov_interval_bridge` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:5128`
      ◆ `smoothMax` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:37`  _(also used by 7: one_step_smooth_lindeberg_bound_bounded, smoothMax_expectation_comparison_bounded, smoothMax_hessian_bounds, …)_
      ★ `smoothMax_def_measurable_continuous` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:46`  _(also used by 2: smoothMax_expectation_comparison_bounded, slepian_diagonal_smooth_comparison)_
        ★ `cutoff_derivative_bounds` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:4502`
          · `covEntry` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:74`
            ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 52: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
            ★ `gaussian_square_moment` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:4015`
          ★ `covariance_integral_identity` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:4226`
          · `covDiffMax` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:79`
          ★ `smooth_test_approximation` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:3583`
            · `expSmoothMaxDiff` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:85`
          · `supNormR` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:71`
            · `expMaxCoordDiff` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:92`
            ★ `gaussian_covariance_moments` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:951`
        ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 22: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
        ★ `smoothMax_bounds_max_log_card` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:75`  _(also used by 2: smoothMax_expectation_comparison_bounded, gaussianMax_cube_root_comparison_diagonal_oneSided)_
            ★ `independent_coupling_transport` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:2418`
            ★ `gaussian_block_independence` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:2859`
            · `coordPartial` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:23`
            · `smoothMaxFun` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:12`
            · `compSmoothMax` — private noncomputable def · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:17`
            · `coordPartial` — private noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:839`
            · `smoothMaxFun` — private noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:816`
            · `compSmoothMax` — private noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:833`
            · `supNormR` — private noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:812`
            · `softmaxWt` — private noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:821`
            ★ `softmax_weights_nonnegative_sum_one` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:843`
            · `softmaxPair` — private noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:828`
            ★ `softmax_covariance_l1_bound` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:874`
            ★ `smoothMax_update_derivative` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:926`
            ★ `softmax_update_derivative` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:984`
            ★ `composed_smoothMax_derivatives` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:1048`
            ★ `compSmoothMax_hessian_l1_le` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:1111`
            ★ `integrated_hessian_l1_bound` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:1287`
            ◆ `softmaxWeight` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:42`  _(also used by 5: one_step_smooth_lindeberg_bound_bounded, smoothMax_hessian_bounds, smoothMax_third_derivative_bounds, …)_
            ★ `smoothMax_gradient_eq_softmax` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:173`  _(also used by 5: one_step_smooth_lindeberg_bound_bounded, smoothMax_hessian_bounds, smoothMax_third_derivative_bounds, …)_
            ★ `smoothMax_contDiff_gradient` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:114`
            ★ `softmax_weights_sum_nonneg` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:146`  _(also used by 4: smoothMax_hessian_bounds, smoothMax_third_derivative_bounds, smoothMax_composed_diag_hessian_l1, …)_
            ★ `interpolation_pointwise_derivative` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:246`
            ★ `smoothMax_test_linear_growth` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:347`
            ★ `interpolation_integral_derivative` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:476`
            ★ `interpolation_derivative_integrable` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:749`
            ★ `interpolation_dominated_difference_quotient` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:899`
            ★ `interpolation_expectation_differentiable` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:1782`
            · `map_eq_canonicalGaussianVector` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:529`  _(also used by 2: IsCenteredGaussianVector.map_eq_canonicalGaussianVector, orthant_measure_eq_canonicalGaussianVector)_
            · `integrable_id_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:199`  _(also used by 4: standardPi_logSobolev_smooth_finiteFisher_coord, standardPi_prod_coord_fst_integrable, standardPi_prod_coord_snd_integrable, …)_
            · `integrable_lipschitz_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:213`  _(also used by 3: gaussianVector_max_deviation_le_exp, standardPi_logSobolev_smooth_finiteFisher, standardPi_logSobolev_smooth_finiteFisher_coord)_
            · `lineDeriv_eq_deriv_coord` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:358`
            · `lipschitz_insertNth` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:382`
            · `lipschitz_memLp_gaussianReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:86`
            · `integrable_id_mul_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:98`
            · `integrable_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:86`  _(also used by 1: mills_ratio_gaussian)_
            · `standard_stein_identity` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:25`  _(also used by 4: centered_gaussian_square_moments, integral_hermite_eval_eq_zero, integral_hermite_eval_mul_succ, …)_
            · `steklov_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:63`
            · `forward_diff_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:107`
            · `backward_diff_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:120`
            · `symm_diff_quotient_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:132`
            · `steklov_sub_norm_le` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:143`
            · `steklov_tendsto_pointwise` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:178`
            · `standard_stein_identity_of_lipschitz` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:205`
            · `update_insertNth_eq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:373`
            · `integrable_sq_coord` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:396`
            · `pi_norm_sq_le_sum_sq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:406`
            · `integrable_norm_sq_standardPi` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:418`
            · `standardPi_integration_by_parts_coord` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:432`  _(also used by 3: gaussianMollifier_fderiv_tendsto_ae_of_lipschitz, standardPi_prod_integration_by_parts_fst, standardPi_prod_integration_by_parts_snd)_
            · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
            · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 18: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
            ★ `stein_standardPi_moments` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:23`
            ★ `stein_canonical_covariance_moments` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:132`
            ★ `stein_transport_covariance_and_partials` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:287`
            ★ `stein_measurable_of_continuous_partials` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:3164`
            ★ `stein_gaussian_tail_bound` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:714`
            ★ `stein_crossing_kernel_integral` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:2156`
            ★ `stein_one_dimensional_difference_bound` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:2318`
            ★ `stein_product_first_coordinate_difference` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:2659`
            ★ `stein_product_tail_difference_bound` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:1973`
            ★ `stein_product_difference_induction` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:2909`
            ★ `stein_product_difference_integrability` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:3375`
            · `standardPi_integrable_finCons` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:17382`  _(also used by 1: standardPi_coord_fisher_integral_split)_
            · `integrable_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:659`  _(also used by 1: integrable_quadratic_mul_exp_abs_gaussianReal)_
            · `integrable_linear_mul_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:688`  _(also used by 1: integrable_linear_mul_exp_abs_standard)_
            · `integrable_linear_mul_exp_abs_mul_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:768`  _(also used by 2: weighted_gaussian_integrableExpSet_id_eq_univ, gaussian_convolution_linearGrowth_integrable)_
            ★ `stein_weighted_crossing_integral` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:384`
            · `abs_le_of_deriv_bound` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:28`  _(also used by 6: standardReal_integrationByParts_smooth_bddDeriv, standardReal_mehler_apply_contDiff, standardReal_ou_mehler_log_growth_local_pos, …)_
            · `integrable_of_contDiff_deriv_bounded_standardReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:50`  _(also used by 9: standardReal_integrationByParts_smooth_bddDeriv, standardReal_mehler_integrand_integrable, standardReal_ou_mehler_log_growth_pos, …)_
            ★ `stein_weighted_gaussian_tail_bound` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:926`
            ★ `stein_one_dimensional_weighted_difference` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:1219`
            ★ `stein_one_dimensional_coordinate_integrable` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:1587`
            ★ `stein_product_coordinate_mul_integrable` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:1760`
            ★ `stein_one_dimensional_identity` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:3517`
            · `standardPi_integral_finCons` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:17338`  _(also used by 1: standardPi_coord_fisher_integral_split)_
            ★ `stein_product_identity` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:3600`
            ▸ `standardPi_sFinite` — instance · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:11145`
            ★ `stein_product_integrability_of_anchored_bounds` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:5145`
            ★ `stein_anchored_crossing_bounds` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:3840`
            ★ `stein_zero_anchored_interval_bounds` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:4357`
            ★ `stein_anchored_interval_integral_bounds` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:4633`
            ★ `stein_product_integrability` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:5829`
            ★ `stein_covariance_root_identity` — private theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:6327`
            ★ `Statlib.StatFoundation.RandomVariable.Gaussian.gaussian_stein_integration_by_parts` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianSteinGeneral.lean:6628`
            ★ `interpolation_stein_identity` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:1435`
            ★ `interpolation_covariance_derivative` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:2013`
            ★ `smooth_gaussian_comparison` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:2962`
            ★ `smoothMax_approximation_expectation` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:2145`
          ★ `smooth_comparison` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:3217`
          ★ `comparison_pass_to_limit` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:3506`
        ★ `smooth_comparison_covariance_bound` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:4378`
      ★ `cutoff_comparison_bound` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:4846`
        ◆ `smoothStep` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:32`  _(also used by 11: smooth_cutoff_derivative_bounds, gaussianMax_smoothStep_deriv_formula, gaussianMax_smoothStep_deriv_lipschitz, …)_
        ◆ `smoothCutoff` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:37`  _(also used by 8: smooth_cutoff_derivative_bounds, gaussianMax_smoothCutoff_deriv_formula, gaussianMax_smoothCutoff_deriv_lipschitz, …)_
        ◆ `maxCoordLaw` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/MaxType.lean:45`  _(also used by 2: bootstrap_coverage_from_distance_and_anticonc, gaussianMax_anticoncentration_unionBound)_
        ◆ `KolmogorovDistanceLe` — def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:56`  _(also used by 9: quantile_comparison_of_kolmogorov, quantile_comparison_of_kolmogorov_reverse, symmDiff_coverage_of_kolmogorov, …)_
        ★ `smooth_cutoff_indicator_sandwich` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:43`  _(also used by 1: gaussianMax_cube_root_comparison_diagonal_oneSided)_
        ★ `maxCoord_measurable` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:29`  _(also used by 12: finite_max_antiConcentration_union, bootstrapMaxLaw_isProbabilityMeasure, bootstrap_coverage_from_distance_and_anticonc, …)_
      ★ `smooth_comparison_to_kolmogorov` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:83`
    ★ `generic_cube_root_bound` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:4880`
  ★ `covariance_comparison_uniform` — private theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:5186`
★ `Statlib.HighDim.GaussianApproximation.gaussianMax_kolmogorov_comparison` — theorem · `Statlib/HighDim/GaussianApproximation/GaussianMaxComparison.lean:5328` **← headline**

> Closure has 181 declarations — diagram omitted (cap 60).
