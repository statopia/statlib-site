# Proof narrative — ae_tendsto_topEigenvector_overlap_sq

Root: **ae_tendsto_topEigenvector_overlap_sq** (theorem) `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:7206` · topic `RandomMatrix`
Closure: 170 declarations across 32 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsIID` — def · `Statlib/StatFoundation/Vocabulary/Independence.lean:15`  _(also used by 1: isIID_isExchangeable)_
  ▣ `AspectRatio` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:110`  _(also used by 24: spectralAux0005, spectralAux0014, aspectRatio_posNat, …)_
  ◆ `matrixBlock` — def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:22`  _(also used by 8: spectralAux0005, spectralAux0014, ae_lowerEdge_eventually_le, …)_
    ◆ `sampleCovarianceMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:13`  _(also used by 56: spectralAux0005, spectralAux0014, spectralAux0103, …)_
  ◆ `gaussianDirection` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:12`  _(also used by 1: overlap_sq_mem_Icc_secants)_
    ◆ `populationSqrt` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:15`
  ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:19`  _(also used by 1: overlap_sq_mem_Icc_secants)_
    ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:23`
          ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
        ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 98: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `topEigenvalue` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:27`  _(also used by 1: overlap_sq_mem_Icc_secants)_
  ◆ `overlapLimit` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:39`
  ◆ `eigenvalueLimit` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:31`
    ◆ `mpUpperEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:62`  _(also used by 6: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_cdf_holder_half_step_29, …)_
    ★ `summable_inv_dimension_sq_of_aspectRatio` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:4473`
    ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 18: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
      ◆ `mpLowerEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:56`  _(also used by 7: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_cdf_holder_half_step_26, …)_
      ◆ `mpDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:71`
    ◆ `mpMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:89`  _(also used by 14: spectralAux0005, spectralAux0041, spectralAux0014, …)_
        ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
      ▣ `SampleCovarianceIID` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:84`  _(also used by 19: spectralAux0005, sampleCovariance_support_17, sampleCovariance_support_20, …)_
        ★ `mpMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:138`  _(also used by 4: spectralAux0005, spectralAux0014, mpMeasure_cdf_holder_half_step_28, …)_
        ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 15: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
          ★ `stieltjesTransform_bound` — theorem · `Statlib/RandomMatrix/StieltjesTransformBound.lean:20`  _(also used by 1: sampleCovSceRateOfVariance)_
            ★ `resolventTrace_eq_eigenvalueSum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:535`
            ★ `normalizedDirac_stieltjes_eq_sum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:654`
          ★ `empiricalStieltjes_eq_trace_and_isUnit_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:694`  _(also used by 1: stieltjesTransform_empiricalSpectralMeasure_eq_trace)_
        ★ `sampleCovariance_stieltjes_regular_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:782`
        ◆ `leaveOneOutQuadraticForm` — def · `Statlib/RandomMatrix/SampleCovariance/ResolventEfronSteinBound.lean:35`  _(also used by 9: normalizedLOO, sampleCovRowsRegularity, sampleCovariance_support_40, …)_
          ◆ `mpSelfConsistentEquation` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:103`  _(also used by 1: mpMeasure_stieltjes_stability)_
          ◆ `mpDensity` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:338`  _(also used by 13: spectralAux0041, mpMeasure_cdf_holder_half_step_24, mpMeasure_cdf_holder_half_step_25, …)_
            ★ `tan_half_angle_integral` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:1616`
            ★ `rationalIntegral_quadratic` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:933`
            ★ `lowerHalfPlane_branch` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12957`
            ★ `mpIntegral_branch` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12986`
            ★ `mpIntegral_eval` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:13001`
            ★ `mpClosedForm_satisfies_SCE` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:1580`
          ★ `mpMeasure_stieltjesTransform_satisfies_SCE` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:13032`  _(also used by 1: mpMeasure_stieltjes_stability)_
          ★ `mpSCE_unique_root` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:519`
        ★ `tendsto_integral_stieltjesTransform_sampleCovariance` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:14183`
            ★ `psd_complexification_quadraticForm_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:143`
          ★ `norm_quadraticResolvent_fraction_le_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:217`
          ★ `measurable_deletedRow_resolvent_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:19`
          ★ `integrable_condExp_residual_sq_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:120`
        ★ `leaveOneOut_ratio_regular_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:348`
            ★ `iIndepFun_rows_of_entries_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:452`
            ★ `norm_stieltjes_rowReplacement_le_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:726`  _(also used by 1: norm_stieltjesTransform_rankOne_sub_rankOne_le)_
            ★ `mcdiarmid_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/mcdiarmid_meas_ge_le_exp.lean:9`  _(also used by 3: empirical_process_bounded_difference, rademacher_generalization_bound, finite_class_one_sided_deviation_tail_from_good_empirical_signed_rademacher_profile)_
            ★ `sampleCovariance_stieltjesTransform_concentration` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:929`
            ★ `sampleCovariance_stieltjes_concentration_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1272`
          ★ `sampleCovariance_stieltjes_tail_regular_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1300`
        ★ `sampleCovariance_stieltjes_tail_summable_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1348`
          ★ `ae_eventually_notMem_of_finite_sum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1453`
        ★ `ae_tendsto_centered_countable_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1465`
        ★ `tendsto_stieltjes_of_dense_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1538`  _(also used by 1: tendsto_stieltjesTransform_of_dense)_
        ★ `mpMeasure_compact_interval_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1688`  _(also used by 1: mpMeasure_exists_compact_support)_
          ★ `stieltjesTransform_tightness` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:1555`
          ★ `stieltjesTransform_inversion_weak` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:939`
          ★ `stieltjesTransform_injective` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:2223`
        ★ `stieltjesTransform_continuity_compact` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:3240`
      ★ `marchenko_pastur_convergence` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1784`  _(also used by 1: spectralAux0005)_
    ★ `ae_sampleCovariance_bulk_norm_limits` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5368`
    · `mpExteriorQ` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:41`  _(also used by 1: integral_div_sub_mpMeasure)_
        ★ `mpMeasure_compl_Icc_eq_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:667`
            ★ `integral_mp_continuous_density` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:770`
          ★ `integral_mpMeasure_eq_atom_add_density` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:888`
        ★ `mpMeasure_density_atom_decomposition` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:973`
          ★ `hasDerivAt_mp_integral_primitive` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:191`
        ★ `integral_mp_sqrt_div_gap` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:352`
        ★ `mpExteriorQ_tendsto_atTop` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:523`
      ★ `mpExteriorQ_properties` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1084`  _(also used by 1: integral_div_sub_mpMeasure)_
        · `hermitian_norm_eq_diagonal_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:42`
        · `pi_real_norm_eq_sup_abs` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:62`
      · `hermitian_norm_eq_sup_abs_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:72`  _(also used by 4: hermitian_norm_le_two_net_sup, matrix_norm_le_of_spectrum_eq, k3_cordes_one_third_posdef_product, …)_
        ★ `weighted_resolvent_inverse_and_norm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:4610`
      ★ `trace_weighted_resolvent_eq_empirical_integral` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:4723`
    ★ `trace_weighted_resolvent_tendsto` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:4853`
            ★ `gaussian_product_map_orthonormalBasis` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:630`
            ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 110: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
            ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 126: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
            ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
            · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 9: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, stein_product_coordinate_mul_integrable, …)_
            · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 7: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
            · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
            · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
            ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
            · `probMeasure_eq_of_charFun_eq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:114`  _(also used by 2: cramer_wold_charFun, cramer_wold_reverse)_
            · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 4: gaussian_whitening_from_projection_laws, isTight_of_charFun_tendsto_inner, cramer_wold_reverse, …)_
            · `standardPi_map_mulVec_of_orthogonal` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1541`  _(also used by 2: map_unitary_gaussian_column_normSq, statopia_math_node_3204550981_ea69a423)_
            ★ `resolvent_trace_eq_integral_empirical` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2649`
            · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
            · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 17: gaussian_krr_empirical_prediction_risk, mills_ratio_gaussian, stein_standardPi_moments, …)_
            · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 11: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
            · `integrable_id_mul_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:98`
            · `integrable_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:86`  _(also used by 1: mills_ratio_gaussian)_
            · `standard_stein_identity` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:25`  _(also used by 4: integral_hermite_eval_eq_zero, integral_hermite_eval_mul_succ, standardReal_integrationByParts_smooth_bddDeriv, …)_
            ★ `centered_gaussian_square_moments` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:74`
            ★ `integral_weighted_centered_gaussian_sq_sum_pow_four` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:253`
            ★ `trace_pow_two_and_four_eq_sum_eigenvalues` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:1522`
            ★ `ae_centered_random_gaussian_quadraticForm_div_dim_tendsto` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2767`
            · `meas_ge_le_ofReal_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:26`  _(also used by 2: ae_moments_tendsto_of_variance_bound, independent_hilbert_exponential_tail)_
            ★ `gaussian_quadraticForm_fourth_moment_and_tail` — theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3677`  _(also used by 1: trace_resolvent_div_dim_tendsto)_
            ★ `integrable_centered_gaussian_quadraticForm_pow_four` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:3459`
            ★ `gaussian_quadraticForm_fourth_moment` — theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:3502`
            ★ `markov_nonneg_rv_meas_gt_le_expectation_div` — theorem · `Statlib/StatFoundation/Concentration/MomentType/Markov.lean:20`  _(also used by 1: prob_empiricalCovarianceGap_gt_of_expectation)_
          ★ `random_gaussian_quadraticForm_fourth_moment_tail` — theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:3552`
      ★ `ae_centered_gaussian_quadraticForm_div_dim_tendsto` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:3790`
        ★ `measurable_weighted_matrix_resolvent` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:3910`
          · `toEuclideanLin_eigenvectorBasis` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:201`  _(also used by 2: eigenvalues_lt_neg_singularValue_card_le, wedin_sin_theta)_
            · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 5: abs_quadratic_le_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, weyl_mineig_lower, …)_
          · `inner_self_op_le_l2_opNorm_mul_norm_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:187`  _(also used by 2: weyl_sorted_upper, norm_resolvent_le_inv_gap)_
        ★ `norm_weighted_resolvent_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:3063`
            ★ `posDef_sub_of_topEigenvalue_lt` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1664`
            ★ `posSemidef_mul_of_commute` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1720`
            ★ `weighted_resolvent_difference_posSemidef` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1770`
          ★ `weighted_resolvent_scalar_antitone` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1886`
        ★ `tendsto_topEigenvalue_of_secular_limits` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:3306`
      ★ `weighted_resolvent_trace_convergence` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:4031`
    ★ `ae_directional_weighted_resolvent_tendsto` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5236`
        ★ `mpExteriorQ_subcritical_lt_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:99`
      ★ `mpExteriorQ_supercritical_root_signs` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1503`
          ★ `multiplicative_spike_charpoly_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2199`
      ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 16: fischer_inequality, rectangular_singularValues_weyl_upper, hermitian_trace_exp_mono_of_sub_posSemidef, …)_
            · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 3: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, real_eigenvalues_eq_rev_sortedEigenvalues)_
      · `eigenvalue_le_sortedEigenvalues_last` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:60`
          · `sortedEigenvalues_perm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:47`  _(also used by 4: hermitian_trace_exp_mono_of_sub_posSemidef, finrank_eigenSubspaceLe_eq_r, wedin_sin_theta, …)_
            ★ `topEigenvalue_eq_last_eigenvalue` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2300`
            ◆ `eigenSubspaceLe` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:16`  _(also used by 13: rectangular_singularValues_weyl_upper, von_neumann_trace_inequality, eigenvector_mem_eigenSubspaceLe, …)_
            ◆ `eigenSubspaceGt` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:23`  _(also used by 2: von_neumann_trace_inequality, weyl_sorted_upper)_
            · `finrank_eigenSubspaceLe` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:435`  _(also used by 5: von_neumann_trace_inequality, orthogonal_eigen_family_card_le, finrank_eigenSubspaceLe_eq_r, …)_
            · `sortedEigenvalues_lt_card_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:70`
            · `sortedEigenvalues_lt_card_eigen_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:79`  _(also used by 3: rectangular_singularValues_weyl_upper, wedin_sin_theta, weyl_sorted_upper)_
            · `finrank_eigenSubspaceGt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:479`  _(also used by 2: von_neumann_trace_inequality, weyl_sorted_upper)_
            · `card_sorted_le_eq_card_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:106`
            · `card_eigen_le_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:128`  _(also used by 2: rectangular_singularValues_weyl_upper, wedin_sin_theta)_
            · `card_eigen_gt_ge_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:148`  _(also used by 1: weyl_sorted_upper)_
            · `exists_ne_zero_mem_inf_of_finrank_lt_add` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:830`  _(also used by 1: weyl_sorted_upper)_
            · `toEuclideanLin_sum_repr` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:208`  _(also used by 2: eigenvector_mem_eigenSubspaceLe, toEuclideanLin_sub_smul_eq_sum_eigen_sub)_
      · `hermitian_rayleigh_eq_sum_eigen` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:226`
      · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 4: col_energy_eq_off_energy, off_target_energy_eq_one_sub_single_coeff_sq, gaussian_krr_empirical_prediction_risk, …)_
            · `hermitian_rayleigh_le_of_support_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:415`
            · `eigenSubspaceLe_coeff_zero_of_lt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:448`  _(also used by 1: proj_coeff_zero_of_mem)_
            · `eigenSubspaceLe_rayleigh_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:470`  _(also used by 2: von_neumann_trace_inequality, weyl_sorted_upper)_
            · `hermitian_rayleigh_gt_of_support_eigen_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:514`
            · `eigenSubspaceGt_coeff_zero_of_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:492`
            · `eigenSubspaceGt_rayleigh_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:563`  _(also used by 2: von_neumann_trace_inequality, weyl_sorted_upper)_
            ★ `sortedEigenvalues_le_of_add_posSemidef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:150`  _(also used by 2: fischer_inequality, hermitian_trace_exp_mono_of_sub_posSemidef)_
          ★ `topEigenvalue_eq_of_charpoly_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2364`
          ★ `sqrt_resolvent_quadraticForm_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2086`
      ★ `multiplicative_spike_additive_representation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2482`
      · `rayleigh_le_sortedEigenvalues_last` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:894`  _(also used by 1: weyl_maxeig_upper)_
        ★ `topEigenvalue_brackets_of_quadraticForm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1952`
        ★ `rankOne_topEigenvalue_secular_brackets` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2600`
      ★ `multiplicative_spike_topEigenvalue_brackets` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2860`
      ★ `norm_le_topEigenvalue_of_posSemidef` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:4417`
    ★ `tendsto_topEigenvalue_of_subcritical_secular` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5122`
    ★ `tendsto_topEigenvalue_of_supercritical_secular` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:2938`
  ★ `ae_tendsto_topEigenvalue` — theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5548`
    · `norm_unit_smul` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:106`  _(also used by 4: overlap_sq_mem_Icc_secants, inner_self_abs_le_sup, unit_norm_apply_le_sup, …)_
  ★ `ae_gaussianDirection_unit` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6972`
      ★ `rankOne_mulVec_norm_sq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5964`
    ★ `populationSqrt_inverse_and_quadraticForm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6130`
    ★ `topEigenvalue_nonneg_and_rayleigh_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6799`
  ★ `overlap_sq_mem_Icc_multiplicative_secants` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:7045`  _(also used by 1: overlap_sq_mem_Icc_secants)_
    ★ `eigenvalueLimit_branches_and_pos` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6052`
  ★ `tendsto_eigenvalueLimit_secants` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6468`
  ★ `tendsto_of_multiplicative_secant_sandwich` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6692`
★ `ae_tendsto_topEigenvector_overlap_sq` — theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:7206` **← headline**

> Closure has 170 declarations — diagram omitted (cap 60).
