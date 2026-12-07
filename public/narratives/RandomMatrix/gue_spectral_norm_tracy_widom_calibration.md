# Proof narrative — gue_spectral_norm_tracy_widom_calibration

Root: **gue_spectral_norm_tracy_widom_calibration** (theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:20546` · topic `RandomMatrix`
Closure: 167 declarations across 18 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`
  ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 7: gue_eigenvalues_le_and_normalized_spectral_max, gue_largest_eigenvalue_tracy_widom_limit_full, gue_matrix_neg_coordinates, …)_
  ◆ `gue_spectral_norm_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:107`
  ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 3: gue_eigenvalues_le_and_normalized_spectral_max, gue_largest_eigenvalue_tracy_widom_limit_full, gue_spectral_extrema)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 93: integral_factorial_tail_count_eq, measure_eigenvalues_le_eq_gapSeries, gapSeries_probability_and_bounds, …)_
  ◆ `largest_eigenvalue_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:55`  _(also used by 9: largest_eigenvalue_fluctuation_edge_event, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, gue_largest_eigenvalue_tracy_widom_limit_full, …)_
  ◆ `reflected_smallest_eigenvalue_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:79`  _(also used by 5: reflected_smallest_eigenvalue_fluctuation_eq_largest_neg, reflected_smallest_eigenvalue_fluctuation_law_eq_largest, gue_two_edge_tracy_widom_uniform_limit_full, …)_
  ◆ `coordinateLaw` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:14`  _(also used by 16: integral_factorial_tail_count_eq, measure_eigenvalues_le_eq_gapSeries, gapSeries_probability_and_bounds, …)_
    ◆ `fredholmCoefficient` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:43`  _(also used by 12: fredholmCoefficient_scaledHermiteKernel_tendsto_aux, fredholmCoefficient_exp_bound_aux, gapSeries_airyFredholmDeterminant_tendsto_aux, …)_
      ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:24`  _(also used by 30: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
    ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:30`  _(also used by 25: airyKernel_off_diagonal, airyKernel_diagonal, airyKernel_gram_integral_and_nonneg, …)_
  ◆ `airyFredholmDeterminant` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:48`  _(also used by 19: gapSeries_airyFredholmDeterminant_tendsto_aux, airy_fredholm_series_and_gue_gap_limit, tendsto_gapSeries_airyFredholmDeterminant, …)_
  ◆ `tracy_widom_quantile` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:100`  _(also used by 1: gue_tracy_widom_critical_value_calibration)_
          ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 32: hermiteFunction_eq_normalized_polynomial, det_hermiteFunction_matrix, kernelDet_mass_and_explicit_formula, …)_
    ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 22: kernelDet_mass_and_explicit_formula, hermiteKernel_mul_sub_eq, hermiteKernel_diag_eq_wronskian, …)_
    ◆ `hermiteEdgePoint` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:33`  _(also used by 41: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
      ◆ `scaledHermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:39`  _(also used by 18: scaledHermiteKernel_diag_identity, scaledHermiteKernel_offDiag_identity, scaledHermiteKernel_unitInterval_integral, …)_
    ★ `exists_pos_scaledHermiteKernel_bound` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12062`  _(also used by 4: fredholmCoefficient_scaledHermiteKernel_tendsto_aux, gapSeries_airyFredholmDeterminant_tendsto_aux, airy_fredholm_series_and_gue_gap_limit, …)_
      ◆ `kernelDet` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:35`  _(also used by 10: integral_factorial_tail_count_eq, kernelDet_mass_and_explicit_formula, gapSeries_probability_and_bounds, …)_
      ★ `measurable_eigenvalues` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14330`  _(also used by 10: gue_tailCount_first_and_second_factorial_moments, gapSeries_mul_tailTrace_le_one, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, …)_
            ★ `charpoly_complex_realification_blocks` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:472`
            ★ `realification_has_eigenbasis` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:545`
            ★ `realification_charpoly` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:645`
            ★ `antitone_eq_of_multiset_eq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:758`
            ★ `realification_eigenvalues_double` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:882`
            ★ `realification_spectral_properties` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1325`
            ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 19: fischer_inequality, rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, …)_
            · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 3: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, eigenvalue_le_sortedEigenvalues_last)_
            ★ `real_charpoly_roots_eq_eigenvalues` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1130`
            · `sortedEigenvalues_perm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:47`  _(also used by 6: hermitian_trace_exp_mono_of_sub_posSemidef, finrank_eigenSubspaceLe_eq_r, wedin_sin_theta, …)_
            ★ `real_eigenvalues_eq_rev_sortedEigenvalues` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1165`
            ◆ `eigenSubspaceLe` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:16`  _(also used by 13: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, …)_
            ◆ `eigenSubspaceGt` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:23`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `finrank_eigenSubspaceLe` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:435`  _(also used by 5: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, orthogonal_eigen_family_card_le, …)_
            · `sortedEigenvalues_lt_card_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:70`
            · `sortedEigenvalues_lt_card_eigen_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:79`  _(also used by 3: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, wedin_sin_theta)_
            · `finrank_eigenSubspaceGt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:479`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `card_sorted_le_eq_card_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:106`
            · `card_eigen_le_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:128`  _(also used by 2: rectangular_singularValues_weyl_upper, wedin_sin_theta)_
            · `card_eigen_gt_ge_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:148`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
            · `exists_ne_zero_mem_inf_of_finrank_lt_add` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:830`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
            · `toEuclideanLin_eigenvectorBasis` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:201`  _(also used by 3: eigenvalues_lt_neg_singularValue_card_le, wedin_sin_theta, norm_weighted_resolvent_le)_
            · `toEuclideanLin_sum_repr` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:208`  _(also used by 2: eigenvector_mem_eigenSubspaceLe, toEuclideanLin_sub_smul_eq_sum_eigen_sub)_
            · `hermitian_rayleigh_eq_sum_eigen` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:226`  _(also used by 1: topEigenvalue_nonneg_and_rayleigh_bound)_
            · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 5: col_energy_eq_off_energy, off_target_energy_eq_one_sub_single_coeff_sq, gaussian_krr_empirical_prediction_risk, …)_
            · `hermitian_rayleigh_le_of_support_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:415`
            · `eigenSubspaceLe_coeff_zero_of_lt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:448`  _(also used by 1: proj_coeff_zero_of_mem)_
            · `eigenSubspaceLe_rayleigh_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:470`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 6: abs_quadratic_le_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, rayleigh_le_sortedEigenvalues_last, …)_
            · `inner_self_op_le_l2_opNorm_mul_norm_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:187`  _(also used by 3: posDef_sub_of_topEigenvalue_lt, norm_weighted_resolvent_le, norm_resolvent_le_inv_gap)_
            · `hermitian_rayleigh_gt_of_support_eigen_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:514`
            · `eigenSubspaceGt_coeff_zero_of_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:492`
            · `eigenSubspaceGt_rayleigh_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:563`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `weyl_sorted_upper` — lemma · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:112`
            ★ `weyl_sorted` — theorem · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:176`  _(also used by 4: rectangular_singularValues_weyl_upper, wedin_sin_theta, exists_perturbed_unit_eigenvector_near, …)_
            ★ `real_eigenvalues_weyl_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1285`
            ★ `exists_eigenvalues_lipschitz_entrywise` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1447`
            ★ `eigenvalues_multiset_and_charpoly` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1726`
            ★ `eigenvalues_le_iff_quadraticForm_le` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1825`
          ★ `eigenvalues_measurable_and_antitone` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1997`  _(also used by 3: integral_factorial_tail_count_eq, measure_eigenvalues_le_eq_gapSeries, eigenvalue_density_correlation_and_gap)_
          ◆ `vandermondeDelta` — private def · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:37`
            ★ `trace_pow_eq_sum_of_charpoly_factorization` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:103`
          ★ `exists_discriminant_polynomial` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:2138`
          ★ `gaussian_polynomial_zero_set_null` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:2319`
        ★ `measure_not_strictAnti_eigenvalues_eq_zero` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:2571`
      ★ `ae_strictAnti_eigenvalues` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14360`
      · `gue_measure_real_eq_integral_indicator` — private lemma · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:16320`
            ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
            · `sum_injective_eq_sum_subset_perm` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:511`
            · `prod_reindex_orderIsoOfFin` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:466`  _(also used by 2: prod_subset_le_top, weyl_product_inequality)_
            · `sum_eq_subtype_injective` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:490`
            · `cauchy_binet_diag` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:611`  _(also used by 3: ky_fan_singular_values_product, weyl_product_inequality, kernelDet_mass_and_explicit_formula)_
            ★ `integrable_hermiteFunction_mul` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1368`  _(also used by 1: kernelDet_mass_and_explicit_formula)_
            ★ `integral_hermiteFunction_mul` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1372`  _(also used by 1: kernelDet_mass_and_explicit_formula)_
            ★ `integral_sq_det_hermiteFunction` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:174`
          ★ `kernelDet_nonneg_integrable_and_mass` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:370`  _(also used by 1: integral_factorial_tail_count_eq)_
        ★ `kernelDet_nonneg` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14339`  _(also used by 2: gue_tailCount_first_and_second_factorial_moments, gue_tracy_widom_right_tail_and_positive_moments)_
        ★ `integrable_kernelDet` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14343`  _(also used by 1: gue_tailCount_first_and_second_factorial_moments)_
      ★ `integral_kernelDet` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14347`  _(also used by 1: gue_tailCount_variance_bound)_
            ◆ `jointDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:38`  _(also used by 5: eigenvalue_density_correlation_and_gap, jointDensity_nonneg, integrable_jointDensity, …)_
          ◆ `orderedDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:41`  _(also used by 2: eigenvalue_density_correlation_and_gap, map_eigenvalues_eq_withDensity)_
            ◆ `explicitJointDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:45`  _(also used by 3: kernelDet_mass_and_explicit_formula, eigenvalue_density_correlation_and_gap, jointDensity_eq_explicitJointDensity)_
          ★ `jointDensity_properties` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:9038`
            ◆ `interlacingChamber` — private def · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:24`
            · `arrowheadInvMap` — private noncomputable def · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:27`
            · `arrowheadJacobian` — private noncomputable def · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:40`
            ◆ `arrowheadParamDomain` — private def · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:34`
            ★ `exists_interlacing_secular_zeros` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:4979`
            ★ `exists_interlacing_secular_roots` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:5431`
            ★ `arrowhead_polynomial_factorization` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:4580`
            ★ `arrowhead_secular_bijection` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:5606`
            ★ `fderiv_arrowheadInvMap` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:5881`
            ★ `prod_pairwise_differences_eq_signed_vandermonde_sq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:6483`
            ★ `det_arrowhead_polynomial_basis` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:5995`
            ★ `det_arrowheadJacobian_eq_signed_ratio` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:6598`
            ★ `contDiffOn_arrowhead_inverse` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:6803`
            ★ `exists_smooth_arrowhead_inverse` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:7034`
            ★ `arrowheadInvMap_jacobian_abs` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:7140`
            ★ `complex_arrowhead_charpoly` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:7436`
            ★ `block_diagonalized_charpoly` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:7640`
            ★ `ordered_roots_eq_arrowhead_roots` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:7880`
            ★ `block_eigenvalues_satisfy_arrowhead_polynomial` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:8033`
            ★ `map_gaussian_pair_normSq_exponential` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:3305`
            ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 114: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
            ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 126: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
            ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
            · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 9: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, stein_product_coordinate_mul_integrable, …)_
            · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 7: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
            · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
            · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
            ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
            · `probMeasure_eq_of_charFun_eq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:114`  _(also used by 2: cramer_wold_charFun, cramer_wold_reverse)_
            · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 4: gaussian_whitening_from_projection_laws, isTight_of_charFun_tendsto_inner, cramer_wold_reverse, …)_
            · `standardPi_map_mulVec_of_orthogonal` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1541`  _(also used by 2: resolvent_trace_eq_integral_empirical, statopia_math_node_3204550981_ea69a423)_
            ★ `map_gaussian_pair_reindex` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:3730`
            ★ `map_unitary_gaussian_column_normSq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:3858`
            ★ `map_gaussian_block_coordinates` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:2646`
            ★ `pi_exponential_withDensity` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:3027`
            ★ `gaussian_exponential_product_density` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:3181`
            ★ `map_block_unitary_column_normSq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:4264`
            ★ `exists_unitary_diagonalization` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:7288`
            ★ `lintegral_eigenvalues_eq_arrowhead_parameters` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:8124`
            ★ `arrowhead_trace_square_identity` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:10154`
            ★ `lintegral_arrowhead_change_of_variables` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:10511`
            ★ `lintegral_eigenvalues_interlacing_recursion` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:10748`
            ★ `orderedDensity_mul_arrowhead_weight` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:10938`
            ★ `integral_vandermonde_interlacing` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:11083`
            ★ `integral_interlacing_density_recursion` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:11609`
            ★ `lintegral_orderedDensity_succ` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:11786`
          ★ `map_eigenvalues_eq_orderedDensity` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:12437`  _(also used by 1: eigenvalue_density_correlation_and_gap)_
          ★ `integral_kernelDet_marginal_test` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:12595`
        ★ `contDiff_hermiteFunction` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1364`  _(also used by 8: scaledHermite_derivative_change_variables, scaledHermiteFunction_smoothness_and_ode_aux, scaledHermiteKernel_diag_identity, …)_
            ★ `integrable_kernelDet_last_coordinate` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:9536`
            ★ `integral_hermiteKernel_mul` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1381`
            ★ `integral_hermiteKernel_diag` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1390`
            ★ `real_arrowhead_charpoly` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:9194`
            ★ `integrable_hermiteKernel_diag` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1386`  _(also used by 3: scaledHermiteKernel_diag_integrable_and_L1, gue_tailCount_first_and_second_factorial_moments, gue_tracy_widom_right_tail_and_positive_moments)_
            ★ `integrable_hermiteKernel_mul` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1377`
            ★ `integral_kernelDet_last_coordinate` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:9411`
            ★ `kernelDet_marginal_and_mass` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:9675`
          ★ `integral_ordered_embeddings_eq_kernelDet` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:10005`
        ★ `integral_sum_embeddings_eq_integral_kernelDet` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:12985`  _(also used by 5: integral_factorial_tail_count_eq, eigenvalue_density_correlation_and_gap, gue_tailCount_first_and_second_factorial_moments, …)_
        ★ `gue_count_injections_into_set` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:18364`
      ★ `gue_factorial_correlation_measure_and_moments` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:18411`
        ★ `gue_split_disjoint_two_tail_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:19576`
          ★ `gue_signed_edge_tail_change_of_variables` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:19215`
            ★ `gue_integrable_signed_affine_composition` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:18782`
            ★ `gue_integrable_signed_edge_kernel_determinant` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:18887`
          ★ `gue_split_signed_edge_kernel_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:18994`
        ★ `gue_signed_edge_tail_integral_eq_block_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:19420`
      ★ `gue_two_tail_kernel_integral_binomial_expansion` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:19717`
    ★ `gue_two_tail_gap_expansion` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:19849`
    ★ `gue_two_tail_fredholm_series_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:20302`
            ★ `hermite_derivative` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:24`  _(also used by 6: hermite_recurrence_and_derivative, hermite_generating_series, hermiteFunction_lowering_and_derivative, …)_
          ★ `gue_hermite_reflection_identities` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:16328`
            ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 238: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
            · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
            ★ `hadamard_inequality` — theorem · `Statlib/HighDim/MatrixAnalysis/Hadamard.lean:17`
          ★ `gue_pos_semidefinite_determinant_le_product_diagonal` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:16408`
        ★ `gue_signed_edge_kernel_gram_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:16456`
      ★ `gue_signed_edge_kernel_determinant_envelope` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:16539`
        ★ `scaledHermiteKernel_airy_uniform` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12055`  _(also used by 2: fredholmCoefficient_scaledHermiteKernel_tendsto_aux, airy_fredholm_series_and_gue_gap_limit)_
      ★ `gue_mixed_edge_block_determinant_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:17395`
      ★ `exists_pos_airyFredholmCoefficient_bound` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:13408`  _(also used by 3: airyFredholmDeterminant_tendsto_atTop_aux, continuous_airyFredholmCoefficient_aux, continuous_airyFredholmDeterminant_aux)_
    ★ `gue_mixed_edge_fredholm_coefficient_limit_and_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:17632`
  ★ `gue_extreme_eigenvalues_asymptotically_independent` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:20480`
★ `gue_spectral_norm_tracy_widom_calibration` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:20546` **← headline**

> Closure has 167 declarations — diagram omitted (cap 60).
