# Proof narrative — subgaussian_random_design_lasso_oracle

Root: **subgaussian_random_design_lasso_oracle** (theorem) `Statlib/HighDim/Regression/RandomDesignLasso.lean:22` · topic `HighDim`
Closure: 68 declarations across 21 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasMean` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:83`  _(also used by 133: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, coord_mul_integral_eq_zero_of_indep, …)_
  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 129: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 183: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
  ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 210: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    ◆ `lassoObj` — noncomputable def · `Statlib/HighDim/Regression/LassoOracle.lean:48`
  ◆ `IsLassoSolution` — def · `Statlib/HighDim/Regression/LassoOracle.lean:53`  _(also used by 9: lasso_oracle_prediction_of_uniformSupportRE, lasso_oracle_prediction_of_uniformRE, lasso_oracle_l1_of_uniformSupportRE, …)_
    ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 222: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
      ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 23: sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, hermitian_norm_le_two_net_sup, …)_
        · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 19: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_vector_coord, …)_
        ★ `subgaussian_variance_le` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_variance_le.lean:8`  _(also used by 2: subgaussian_projection_second_moment_le, subgaussian_rip_tail)_
      ★ `subgaussian_cov_quadratic_unit_le_sigma_sq` — theorem · `Statlib/HighDim/CovarianceMatrix/Properties.lean:354`  _(also used by 4: cov_quadratic_deviation_unit_lower_tail, cov_quadratic_deviation_unit_shifted_lower_tail, l1_shell_bad_event_implies_large_l2NormSq_of_subgaussian_covariance, …)_
      · `matrix_mulVec_l2NormSq_eq_sum_row_dot_sq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:904`  _(also used by 3: dual_certificate_criterion, empirical_process_nuclear_norm_bound, matrix_rip_recovery_bound)_
      ◆ `sampleSecondMoment` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:199`  _(also used by 61: empiricalCovarianceGap, abs_sampleSecondMoment_sub_population_le_gap, empiricalCovarianceGap_measurable, …)_
          · `matrix_quadratic_eq_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:342`  _(also used by 5: sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, sample_covariance_quadratic_eq_centered_projection_sum, …)_
            · `fin_sum_comm_three` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:354`
          · `sampleSecondMoment_quadratic_eq_projection_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:364`  _(also used by 5: sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, sample_covariance_quadratic_eq_centered_projection_sum, …)_
          · `matrix_mulVec_l2NormSq_eq_sum_inner_sq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:910`  _(also used by 1: l1_grid_bad_event_subset_scaled_fixed_direction_event_of_repr)_
        · `sampleSecondMoment_quadratic_eq_l2NormSq_div` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2802`  _(also used by 4: l1_shell_sample_covariance_good_cover_from_entrywise_bounds, l1_lower_from_threshold_head_bilinear_remainders, l1_shell_centered_bad_subset_dyadic_sample_scale_bad_union_from_locator, …)_
      · `centered_quadratic_sampleSecondMoment_representation` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2939`  _(also used by 1: l1_shell_centered_deviation_subset_coordinate_event)_
          · `abs_sum_mul_le_l1Norm_mul_coord_bound` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:38`  _(also used by 8: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_sample_envelope_entrywise_good_bound, …)_
        · `l1_quadratic_form_entrywise_bound` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:1075`  _(also used by 1: l1_shell_centered_deviation_subset_coordinate_event)_
            · `projection_sq_integral_eq_cov_quadratic` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:274`  _(also used by 4: coordinate_product_tail_from_fixed_direction_quadratic_deviation, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, sample_covariance_quadratic_eq_centered_projection_sum, …)_
          · `projection_second_moment_and_sample_mean` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:27`
          · `subgaussian_projection_even_moments` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:726`
          · `subgaussian_projection_centered_square_mgf` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:806`
        · `subgaussian_quadratic_fixed_direction_tail` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:863`
      · `subgaussian_quadratic_deviation_small_sample` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:1715`
          ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 50: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
          ★ `covering_number_euclidean_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:48`  _(also used by 3: operator_norm_subgaussian_matrix, covering_number_ball_to_unit_l2_euclidean_cover, empirical_process_nuclear_norm_bound)_
            · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
          · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 8: log_covering_number_sparse, extendByEquiv_norm, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
        ★ `covering_number_sparse_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:483`  _(also used by 3: exists_normalized_sparse_l1_cover, subgaussian_rip_tail, subgaussian_rip_tail_anisotropic)_
    · `sample_quadratic_l2NormSq_div_scaled_vector_eq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:3998`  _(also used by 3: l1_grid_bad_event_subset_scaled_fixed_direction_event_of_repr, l1_lower_of_unit_l1_lower, sparse_l1_lower_of_unit_sparse_l1_lower)_
    · `cov_quadratic_form_scaled_vector_eq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:3975`  _(also used by 4: l1_grid_bad_event_subset_scaled_fixed_direction_event_of_repr, l1_lower_of_unit_l1_lower, sparse_l1_lower_of_unit_sparse_l1_lower, …)_
        · `quadratic_bound_of_support_net` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:1062`
      · `subgaussian_sparse_quadratic_deviation_tail` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:1420`
      · `sparse_quadratic_bound_to_l1_bound` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:98`
    ★ `subgaussian_l1_unit_l2_quadratic_rsc_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:2065`
  ★ `subgaussian_l1_quadratic_rsc_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:2370`  _(also used by 2: subgaussian_l1_shell_unit_l1_centered_quadratic_deviation_tail, subgaussian_design_l1RSE)_
    · `subgaussian_integral_eq_zero` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_integral_eq_zero.lean:12`  _(also used by 5: cov_trace_concentration, subgaussianVector_hasMean_zero, dudley_exists_chaining_increment_bound, …)_
      ★ `subgaussian_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_meas_abs_ge_le_two_exp.lean:9`  _(also used by 6: subgaussian_linf_tail, lasso_noise_condition, coordinate_sample_envelope_good_profile_tail, …)_
    ★ `subgaussian_even_moment_le` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_even_moment_le.lean:20`
    ★ `subgaussian_exp_sq_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_exp_sq_le.lean:330`
    · `measure_le_ofReal_of_measureReal_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/measure_le_ofReal_of_measureReal_le.lean:10`  _(also used by 7: offDiagCoeffVec_norm_sq_tail_le_frobenius, decoupledOffDiagQuadForm_prod_tail_le_lintegral_spectral, decoupledOffDiagQuadForm_prod_tail_le_lintegral_frobenius, …)_
  ★ `subgaussian_random_design_score_tail` — theorem · `Statlib/HighDim/Regression/RandomDesignScore.lean:28`
      ◆ `IsInCone` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:49`  _(also used by 4: rip_implies_uniformRE, lasso_oracle_support_l2_of_supportRE, sampleSecondMoment_cone_lower_to_SatisfiesRE, …)_
    ▣ `SatisfiesRE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:84`  _(also used by 2: lasso_oracle_support_l2, sampleSecondMoment_cone_lower_to_SatisfiesRE)_
    ▣ `SatisfiesUniformRE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:118`  _(also used by 8: rip_implies_uniformRE, lasso_oracle_prediction_of_uniformRE, lasso_oracle_l1_of_uniformRE, …)_
  ▣ `SatisfiesL1RSE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:159`  _(also used by 10: l1RSE_of_tolerance_dominates, l1RSE_probability_from_lower_event, subgaussian_design_l1RSE_from_final_tau_eps_cover_budget_named_event, …)_
  ★ `l1RSE_of_half_covariance_l1_lower` — theorem · `Statlib/HighDim/Regression/L1RSEFromCovariance.lean:43`  _(also used by 1: l1RSE_probability_from_lower_event)_
        · `cone_l1_le_support_l1` — lemma · `Statlib/HighDim/Vocabulary/Sparse.lean:62`
      · `cone_l1_sq_le_support_l2` — lemma · `Statlib/HighDim/Vocabulary/Sparse.lean:79`
      · `support_l2_le_l2NormSq` — lemma · `Statlib/HighDim/Vocabulary/Sparse.lean:54`  _(also used by 1: toUniformSupportRE)_
    · `l1RSE_to_uniformRE` — lemma · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:196`  _(also used by 1: subgaussian_design_uniformRE)_
    · `toRE` — lemma · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:170`  _(also used by 4: lasso_oracle_prediction_of_uniformRE, lasso_oracle_l1_of_uniformRE, lasso_oracle_support_l2_of_uniformRE, …)_
        ▣ `SatisfiesSupportRE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:69`  _(also used by 3: lasso_oracle_support_l2_of_supportRE, sampleSecondMoment_cone_lower_to_SatisfiesSupportRE, toSupportRE)_
        · `lasso_basic_inequality` — lemma · `Statlib/HighDim/Regression/LassoOracle.lean:65`
      · `lasso_cone_condition` — lemma · `Statlib/HighDim/Regression/LassoOracle.lean:257`  _(also used by 1: lasso_oracle_support_l2_of_supportRE)_
      ★ `lasso_oracle_prediction_of_supportRE` — theorem · `Statlib/HighDim/Regression/LassoOracle.lean:416`  _(also used by 2: lasso_oracle_prediction_of_uniformSupportRE, lasso_oracle_support_l2_of_supportRE)_
        ▣ `SatisfiesUniformSupportRE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:101`  _(also used by 6: lasso_oracle_prediction_of_uniformSupportRE, lasso_oracle_l1_of_uniformSupportRE, lasso_oracle_support_l2_of_uniformSupportRE, …)_
      · `toSupportRE` — lemma · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:129`  _(also used by 6: lasso_oracle_prediction_of_uniformSupportRE, lasso_oracle_l1_of_uniformSupportRE, lasso_oracle_support_l2_of_uniformSupportRE, …)_
    ★ `lasso_oracle_prediction` — theorem · `Statlib/HighDim/Regression/LassoOracle.lean:629`  _(also used by 1: lasso_oracle_prediction_of_uniformRE)_
      ★ `lasso_oracle_l1_of_supportRE` — theorem · `Statlib/HighDim/Regression/LassoOracle.lean:663`  _(also used by 1: lasso_oracle_l1_of_uniformSupportRE)_
    ★ `lasso_oracle_l1` — theorem · `Statlib/HighDim/Regression/LassoOracle.lean:877`  _(also used by 1: lasso_oracle_l1_of_uniformRE)_
    ★ `lasso_oracle_l2` — theorem · `Statlib/HighDim/Regression/LassoOracle.lean:980`  _(also used by 1: lasso_oracle_l2_of_uniformRE)_
  ★ `fixed_design_lasso_oracle_of_l1RSE` — theorem · `Statlib/HighDim/Regression/LassoRSEOracle.lean:23`
★ `subgaussian_random_design_lasso_oracle` — theorem · `Statlib/HighDim/Regression/RandomDesignLasso.lean:22` **← headline**

> Closure has 68 declarations — diagram omitted (cap 60).
