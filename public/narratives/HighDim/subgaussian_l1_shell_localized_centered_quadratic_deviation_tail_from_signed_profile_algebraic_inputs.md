# Proof narrative — subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs

Root: **subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs** (theorem) `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/RadiusFluctuation.lean:4635` · topic `HighDim`
Closure: 64 declarations across 18 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasMean` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:83`  _(also used by 130: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, coord_mul_integral_eq_zero_of_indep, …)_
  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 119: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_unit_lower_tail, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 176: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 215: l1_linear_rademacher_complexity_bound, l1_shell_small_covariance_trivial_lower, l1_shell_bad_event_subset_centered_deviation, …)_
  ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 232: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
        ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 26: l1_linear_rademacher_complexity_bound, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  ◆ `sampleSecondMoment` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:199`  _(also used by 55: empiricalCovarianceGap, abs_sampleSecondMoment_sub_population_le_gap, empiricalCovarianceGap_measurable, …)_
    · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 20: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_norm_sq_mean_le_dim, …)_
            ▣ `HasSubexponentialMGF` — structure · `Statlib/StatFoundation/Vocabulary/RandomVariable.lean:74`  _(also used by 31: coord_mul_subexponential_exists_of_indep, subexponential_mgf_const_mul_relaxed, coord_mul_scaled_subexponential_exists_of_indep, …)_
            · `subexponential_mgf_mono_b` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:1916`  _(also used by 1: cov_quadratic_deviation)_
            ★ `subexp_mean_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/subexp_mean_meas_ge_le_exp.lean:11`  _(also used by 1: cov_quadratic_deviation)_
            ★ `cov_quadratic_deviation_uniform_const` — theorem · `Statlib/HighDim/CovarianceMatrix/CovQuadraticDeviation.lean:459`  _(also used by 3: cov_diagonal_concentration, cov_quadratic_deviation_unit_lower_tail, cov_quadratic_deviation_unit_shifted_lower_tail)_
  · `projection_sq_integral_eq_cov_quadratic` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:274`  _(also used by 3: projection_second_moment_and_sample_mean, sample_covariance_quadratic_eq_centered_projection_sum, subgaussian_rip_tail_anisotropic)_
            · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
            · `projection_sq_integrable` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:323`  _(also used by 1: sampleCovariance_concentration)_
            · `coordinate_product_tail_from_fixed_direction_quadratic_deviation` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:1934`
            · `finite_coordinate_pair_tail_union` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:1507`
            · `sample_covariance_entry_centered_representation` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:1538`
            · `sample_covariance_entry_bad_event_eq_centered_product_event` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2146`
            · `sample_covariance_coordinate_tail_union` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2171`
            · `sample_covariance_coordinate_tail_union_absorbed` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2287`  _(also used by 3: l1_shell_centered_deviation_tail_from_coordinate_rate, sample_bilinear_tail_from_coordinate_tail_absorbed, sparse_unit_l1_lower_tail_from_coordinate_rate)_
            · `sample_covariance_centered_entrywise_good_compl_tail_absorbed` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2389`  _(also used by 2: subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_entrywise_scaled_good_cover, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_entrywise_good_cover)_
            · `sampleSecondMoment_entry_measurable` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:204`  _(also used by 2: empiricalCovarianceGap_measurable, subgaussian_l1_shell_centered_quadratic_deviation_tail_from_reduced_entropy_profile_certificate)_
            · `sample_covariance_centered_entrywise_good_measurable` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2438`
            · `sample_covariance_centered_entrywise_good_profile_tail` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2459`  _(also used by 2: rademacher_l1_sample_energy_inputs_good_event_tail, subgaussian_l1_shell_centered_quadratic_deviation_tail_from_centered_entry_rate_profile)_
            · `abs_sum_mul_le_l1Norm_mul_coord_bound` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:38`  _(also used by 7: l1_linear_rademacher_complexity_bound, l1_quadratic_form_entrywise_bound, bilinear_form_entrywise_abs_le_l1Norm_mul_l1Norm, …)_
            · `square_lipschitz_on_abs_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:798`
            · `clipped_square_div_lipschitz` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:817`
            · `rademacher_contraction_with_offset` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:19`  _(also used by 1: empirical_rademacher_contraction_coordinatewise_countable)_
            ★ `rademacher_contraction` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:772`  _(also used by 1: deterministic_l1_lipschitz_profile_rademacher_complexity_bound)_
            ★ `localized_square_rademacher_contraction_div` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:853`
            ★ `localized_square_rademacher_contraction_one_sided` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:926`
            ★ `finite_l1_quadratic_rademacher_coord_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:140`
            ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 25: deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound, deterministic_l1_unclipped_quadratic_residual_sample_channel_bound, …)_
            · `rademacher_sign_sum_exp_eq_prod` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:11`
            · `cosh_le_exp_half_sq_bound` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:37`
            · `rademacher_sign_mgf_bound` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:41`  _(also used by 1: empirical_rademacher_complexity_dudley_bound_of_abs_le)_
            ★ `subgaussian_max_expectation_le` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/subgaussian_max_expectation_le.lean:13`  _(also used by 3: dudley_exists_subgaussian_max_bound, dudley_exists_chaining_increment_bound, dudley_entropy_integral)_
            ★ `finite_class_rademacher_complexity` — theorem · `Statlib/StatFoundation/EmpiricalProcess/FiniteClassRademacherComplexity.lean:13`  _(also used by 2: rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability, rademacher_l1_good_event_empirical_square_bound_tail)_
            ★ `finite_l1_quadratic_rademacher_coord_energy_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:353`
            ★ `finite_l1_quadratic_rademacher_sample_envelope_entrywise_good_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:397`
          ★ `finite_l1_quadratic_rademacher_entrywise_good_profile_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2634`
            · `subgaussian_vector_coord` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:1341`  _(also used by 19: coord_mul_subexponential_exists_of_indep, coord_sq_centered_mgf_bound, coord_sq_centered_mgf_bound_explicit, …)_
            ★ `subgaussian_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_meas_abs_ge_le_two_exp.lean:9`  _(also used by 6: subgaussian_linf_tail, lasso_noise_condition, subgaussian_abs_tail_of_hasSubgaussianMGF, …)_
          · `coordinate_sample_envelope_good_profile_tail` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2511`  _(also used by 1: rademacher_l1_sample_energy_inputs_good_event_tail)_
        ★ `finite_l1_quadratic_rademacher_entrywise_coordinate_good_profile_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2706`
            · `subgaussian_variance_bound` — lemma · `Statlib/HighDim/CovarianceMatrix/Properties.lean:143`  _(also used by 1: subgaussian_rip_tail_anisotropic)_
          · `subgaussian_cov_offdiag_bound` — lemma · `Statlib/HighDim/CovarianceMatrix/Properties.lean:440`
        · `cov_entry_abs_le_sigma_sq_from_subgaussian_rows` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/RadiusFluctuation.lean:3920`  _(also used by 6: subgaussian_l1_shell_centered_quadratic_deviation_tail_named_event_from_entrywise_l1_cover_certificate, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_entrywise_l1_cover_certificate, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_sparse_ball_oracle_certificate, …)_
      ★ `finite_l1_quadratic_rademacher_subgaussian_covariance_profile_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/RadiusFluctuation.lean:3937`
      · `l1_shell_localized_bad_event_subset_good_compl_union_of_grid_fixed` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:3921`  _(also used by 1: l1_shell_localized_centered_deviation_tail_from_scaled_good_cover)_
    ★ `subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_rademacher_profile_certificate` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/RadiusFluctuation.lean:4189`
        ◆ `empiricalAverage` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:35`  _(also used by 11: empirical_process_bounded_difference, weighted_empirical_sup_symmetrization, rademacher_generalization_bound, …)_
        ★ `mcdiarmid_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/mcdiarmid_meas_ge_le_exp.lean:9`  _(also used by 3: sampleCovariance_stieltjesTransform_concentration, empirical_process_bounded_difference, rademacher_generalization_bound)_
      ★ `finite_class_one_sided_deviation_tail_from_good_empirical_signed_rademacher_profile` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherGeneralizationBound.lean:908`
    ★ `finite_grid_quadratic_lower_deviation_tail_from_signed_profile` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/RadiusFluctuation.lean:4024`
  ★ `subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_certificate` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/RadiusFluctuation.lean:4402`
  ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 25: sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_projection_even_moments, subgaussian_projection_centered_square_mgf, …)_
  · `matrix_quadratic_eq_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:342`  _(also used by 4: sampleSecondMoment_unit_direction_lower_tail_double_sum, sample_covariance_quadratic_eq_centered_projection_sum, restricted_sample_deviation_quadratic, …)_
    · `fin_sum_comm_three` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:354`
  · `sampleSecondMoment_quadratic_eq_projection_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:364`  _(also used by 4: sampleSecondMoment_unit_direction_lower_tail_double_sum, sample_covariance_quadratic_eq_centered_projection_sum, restricted_sample_deviation_quadratic, …)_
    · `matrix_mulVec_l2NormSq_eq_sum_inner_sq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:910`  _(also used by 1: l1_grid_bad_event_subset_scaled_fixed_direction_event_of_repr)_
  · `sampleSecondMoment_quadratic_eq_l2NormSq_div` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2802`  _(also used by 5: l1_shell_sample_covariance_good_cover_from_entrywise_bounds, centered_quadratic_sampleSecondMoment_representation, l1_lower_from_threshold_head_bilinear_remainders, …)_
★ `subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/RadiusFluctuation.lean:4635` **← headline**

> Closure has 64 declarations — diagram omitted (cap 60).
