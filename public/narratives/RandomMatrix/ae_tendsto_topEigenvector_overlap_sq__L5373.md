# Proof narrative — ae_tendsto_topEigenvector_overlap_sq

Root: **ae_tendsto_topEigenvector_overlap_sq** (theorem) `Statlib/RandomMatrix/Wigner/Spiked.lean:5373` · topic `RandomMatrix`
Closure: 130 declarations across 22 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
  ▣ `WignerSymmetric` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:52`  _(also used by 8: normalizedMatrix_ae_eq, wigner_empirical_moment_converges, wigner_empirical_moment_variance_le, …)_
  ◆ `normalizedMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:15`  _(also used by 10: normalizedMatrix_eq_smul, normalizedMatrix_ae_eq, integral_pow_empiricalMeasure_eq_trace, …)_
  ◆ `gaussianDirection` — def · `Statlib/RandomMatrix/Vocabulary/WignerSpiked.lean:13`
  ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/WignerSpiked.lean:16`
    ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/WignerSpiked.lean:21`
          ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
        ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 94: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `topEigenvalue` — def · `Statlib/RandomMatrix/Vocabulary/WignerSpiked.lean:31`
  ◆ `overlapLimit` — def · `Statlib/RandomMatrix/Vocabulary/WignerSpiked.lean:38`
    ◆ `eigenvalueLimit` — def · `Statlib/RandomMatrix/Vocabulary/WignerSpiked.lean:35`
  ★ `normalizedMatrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:19`  _(also used by 4: bounded_trace_moment_estimate, spectralAux0052, furedi_komlos_bound_manual, …)_
        ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 26: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
      ◆ `empiricalMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:26`  _(also used by 5: integral_pow_empiricalMeasure_eq_trace, wigner_empirical_moment_converges, wigner_empirical_moment_variance_le, …)_
        ◆ `semicircleDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:35`  _(also used by 2: spectralAux0039, semicircle_even_moment_le)_
      ◆ `semicircleMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:44`  _(also used by 6: stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, wigner_empirical_moment_converges, …)_
      ★ `semicircleMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:20`  _(also used by 5: stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, spectralAux0039, …)_
            ◆ `spectralMoment` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:69`
            ★ `empiricalSpectralMeasure_moment_eq` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:126`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
            ★ `spectralMoment_eq_trace_div_n` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:22`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
            ★ `trace_pow_eq_closed_walk_sum` — private theorem · `Statlib/RandomMatrix/Wigner.lean:61`
            ★ `integrable_abs_walk_sum_pow` — private theorem · `Statlib/RandomMatrix/Wigner.lean:358`
        ★ `wigner_empirical_moment_properties` — private theorem · `Statlib/RandomMatrix/Wigner.lean:502`
            ◆ `catalanCk` — private def · `Statlib/RandomMatrix/SemicircleMoments.lean:16`
            ★ `catalanCk_eq_natCast` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1036`  _(also used by 1: stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
            ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 30: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
            ★ `semicircle_moments_aux` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:23`  _(also used by 1: stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
          ★ `integral_pow_even_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1046`  _(also used by 2: semicircleMeasure_moment_catalan, semicircle_even_moment_le)_
          ★ `integral_pow_odd_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1051`  _(also used by 1: semicircleMeasure_moment_catalan)_
          ★ `closed_walk_vertices_le_of_no_singleton` — private theorem · `Statlib/RandomMatrix/Wigner.lean:658`
          ★ `no_singleton_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:804`
          ★ `lower_order_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:979`
          ★ `paired_tree_walk_expectation` — private theorem · `Statlib/RandomMatrix/Wigner.lean:1075`
            ★ `plane_tree_degree_sequences_card` — private theorem · `Statlib/RandomMatrix/Wigner.lean:1394`
            ★ `canonical_tree_walk_parent_properties` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2052`
            ★ `canonical_tree_walk_first_entry` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2227`
            ★ `canonical_tree_walk_entry_predecessor` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2514`
            ★ `canonical_tree_walk_return_to_parent` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2636`
            ★ `canonical_tree_walk_parent_step` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3236`
            ★ `canonical_tree_walk_eq_of_degrees` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3463`
            ★ `canonical_tree_walk_degree_injection` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3884`
            ★ `ordered_tree_contour_edge_multiplicity` — private theorem · `Statlib/RandomMatrix/Wigner.lean:4145`
            ★ `exists_canonical_tree_contour` — private theorem · `Statlib/RandomMatrix/Wigner.lean:4442`
            ★ `exists_tree_walk_of_degree_sequence` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5087`
            ★ `canonical_tree_walk_count_eq_degree_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5523`
            ★ `canonical_tree_walk_count_centralBinom` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5936`
            ★ `canonical_tree_walk_count_eq_degree_count_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6228`
            ★ `canonical_tree_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6268`
            ★ `paired_tree_walk_count_on_range` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6434`
          ★ `paired_tree_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6832`
        ★ `expected_wigner_moments_tendsto_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:7189`  _(also used by 1: wigner_empirical_moment_converges)_
            ★ `empirical_moment_variance_walk_expansion` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8020`
            ★ `integrable_walk_product` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8210`
            ★ `walk_covariance_abs_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8392`
            ★ `singleton_edge_walk_covariance_zero` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8572`
            ★ `disjoint_edge_walk_covariance_zero` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8725`
            ★ `shared_edge_walk_pair_vertices_le_edges` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8851`
            ★ `shared_edge_walk_pair_tree_contradiction` — private theorem · `Statlib/RandomMatrix/Wigner.lean:9323`
            ★ `shared_edge_walk_pair_vertices_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10043`
            ★ `shared_edge_walk_pair_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10208`
          ★ `wigner_moment_variance_bound_high_order` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10392`
        ★ `wigner_moment_variance_uniform_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10767`  _(also used by 1: wigner_empirical_moment_variance_le)_
          · `meas_ge_le_ofReal_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:26`  _(also used by 1: independent_hilbert_exponential_tail)_
        ★ `ae_moments_tendsto_of_variance_bound` — private theorem · `Statlib/RandomMatrix/Wigner.lean:11091`
        ★ `integrable_pow_wigner_empiricalMeasure` — private theorem · `Statlib/RandomMatrix/Wigner.lean:11245`
          · `measReal_ge_le_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:10`
          · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 5: kernel_density_l1_error_concentration, integratedSquaredError_eq_norm_toLp_sub_sq, klDiv_conditional_pi_chain_step_3, …)_
          ★ `semicircle_eq_of_moments` — theorem · `Statlib/RandomMatrix/Wigner.lean:11280`
        ★ `tendsto_semicircle_of_moments` — theorem · `Statlib/RandomMatrix/Wigner.lean:11562`
      ★ `wigner_semicircle_convergence` — theorem · `Statlib/RandomMatrix/Wigner.lean:12120`  _(also used by 1: furedi_komlos_bound_manual)_
        ★ `ae_base_matrix_measurable_and_laws` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3009`
      ★ `eventual_spectral_support_and_resolvent_limits` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3203`
        · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 5: abs_quadratic_le_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, rayleigh_le_sortedEigenvalues_last, …)_
      ★ `quadraticForm_eq_eigenbasis_sum` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:1473`
    ★ `ae_tendsto_base_topEigenvalue` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3271`
      ★ `ae_wigner_bulk_norm_and_gaussian_norm_limits` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3355`
      ★ `ae_gaussian_vector_ne_zero` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2714`
        ★ `topEigenvalue_le_norm` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:469`
            ★ `integral_inv_sub_cos` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:859`
          ★ `integral_inv_sub_semicircleMeasure` — theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:1068`
      ★ `semicircle_cauchyTransform_properties` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:1284`
      ★ `semicircle_test_integral_tendsto` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3427`
          · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 9: two_sample_ks_distribution_freeness_step_2, prob_gt_half, indep_cdf_expect_eq_compare_prob, …)_
            · `hermitian_norm_eq_diagonal_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:42`
            · `pi_real_norm_eq_sup_abs` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:62`
            · `hermitian_norm_eq_sup_abs_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:72`  _(also used by 9: hermitian_norm_le_two_net_sup, matrix_norm_le_of_spectrum_eq, k3_cordes_one_third_posdef_product, …)_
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
          ★ `gaussian_quadraticForm_fourth_moment_and_tail` — theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3677`  _(also used by 1: gaussian_quadraticForm_fourth_moment)_
        ★ `trace_resolvent_div_dim_tendsto` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:4013`
        ★ `measurable_truncated_matrix_resolvent` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:4257`
          · `inner_self_op_le_l2_opNorm_mul_norm_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:187`  _(also used by 3: weyl_sorted_upper, posDef_sub_of_topEigenvalue_lt, norm_weighted_resolvent_le)_
        ★ `norm_resolvent_le_inv_gap` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:4345`
      ★ `ae_gaussian_truncated_resolvent_tendsto` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:4464`
    ★ `ae_normalized_gaussian_resolvent_tendsto` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:4704`
        ★ `topEigenvalue_rayleigh_and_posDef` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:735`
          ★ `resolvent_quadraticForm_eq_eigenbasis_sum` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:1597`
        ★ `resolvent_quadraticForm_continuous_antitone` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:1731`
          ★ `rankOne_quadraticForm_lt_of_resolvent` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:1879`
        ★ `quadraticForm_rankOne_add_lt` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2017`
      ★ `rankOne_secular_properties` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2194`
    ★ `tendsto_topEigenvalue_of_subcritical_resolvent` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:3559`
    ★ `tendsto_topEigenvalue_of_supercritical_resolvent` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2427`
  ★ `ae_tendsto_topEigenvalue` — theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:5000`
    ★ `rayleighQuotient_le_topEigenvalue` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:5138`
  ★ `overlap_sq_mem_Icc_secants` — theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:5223`
★ `ae_tendsto_topEigenvector_overlap_sq` — theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:5373` **← headline**

> Closure has 130 declarations — diagram omitted (cap 60).
