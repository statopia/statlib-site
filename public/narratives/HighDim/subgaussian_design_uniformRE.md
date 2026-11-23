# Proof narrative — subgaussian_design_uniformRE

Root: **subgaussian_design_uniformRE** (theorem) `Statlib/HighDim/Regression/SubgaussianDesign.lean:89` · topic `HighDim`
Closure: 50 declarations across 13 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasMean` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:83`  _(also used by 132: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, coord_mul_integral_eq_zero_of_indep, …)_
  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 128: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 183: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
    ◆ `IsInCone` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:49`  _(also used by 10: rip_implies_uniformRE, lasso_cone_condition, lasso_oracle_prediction_of_supportRE, …)_
    ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 220: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    ▣ `SatisfiesRE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:84`  _(also used by 8: lasso_oracle_prediction, lasso_oracle_l1, lasso_oracle_support_l2, …)_
  ▣ `SatisfiesUniformRE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:118`  _(also used by 9: rip_implies_uniformRE, lasso_oracle_prediction_of_uniformRE, lasso_oracle_l1_of_uniformRE, …)_
    ▣ `SatisfiesL1RSE` — structure · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:159`  _(also used by 10: l1RSE_of_tolerance_dominates, subgaussian_design_l1RSE_from_final_tau_eps_cover_budget_named_event, subgaussian_design_l1RSE_from_final_tau_eps_cover_budget, …)_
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
          ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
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
    ★ `subgaussian_l1_quadratic_rsc_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:2370`  _(also used by 2: subgaussian_l1_shell_unit_l1_centered_quadratic_deviation_tail, subgaussian_random_design_lasso_oracle)_
      ★ `l1RSE_of_half_covariance_l1_lower` — theorem · `Statlib/HighDim/Regression/L1RSEFromCovariance.lean:43`  _(also used by 1: subgaussian_random_design_lasso_oracle)_
    ★ `l1RSE_probability_from_lower_event` — theorem · `Statlib/HighDim/Regression/L1RSEFromCovariance.lean:75`  _(also used by 4: subgaussian_design_l1RSE_from_final_tau_eps_cover_budget_named_event, subgaussian_design_l1RSE_from_sparse_ball_oracle_final_rate, subgaussian_design_l1RSE_from_coordinate_tail_rates, …)_
  ★ `subgaussian_design_l1RSE` — theorem · `Statlib/HighDim/Regression/SubgaussianDesign.lean:27`
      · `cone_l1_le_support_l1` — lemma · `Statlib/HighDim/Vocabulary/Sparse.lean:62`
    · `cone_l1_sq_le_support_l2` — lemma · `Statlib/HighDim/Vocabulary/Sparse.lean:79`
    · `support_l2_le_l2NormSq` — lemma · `Statlib/HighDim/Vocabulary/Sparse.lean:54`  _(also used by 2: toSupportRE, toUniformSupportRE)_
  · `l1RSE_to_uniformRE` — lemma · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:196`  _(also used by 1: fixed_design_lasso_oracle_of_l1RSE)_
★ `subgaussian_design_uniformRE` — theorem · `Statlib/HighDim/Regression/SubgaussianDesign.lean:89` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasMean"]
  n1["▣ HasCovarianceMatrix"]
  n2["▣ IsSubGaussianVector"]
  n3["◆ IsInCone"]
  n4["◆ l2NormSq"]
  n5["▣ SatisfiesRE"]
  n6["▣ SatisfiesUniformRE"]
  n7["▣ SatisfiesL1RSE"]
  n8["◆ l1Norm"]
  n9["◆ toEuclidean"]
  n10["· inner_eq_sum"]
  n11["★ subgaussian_variance_le"]
  n12["★ subgaussian_cov_quadratic_unit_le_sigma_sq"]
  n13["· matrix_mulVec_l2NormSq_eq_sum_row_dot_sq"]
  n14["◆ sampleSecondMoment"]
  n15["· matrix_quadratic_eq_sum"]
  n16["· fin_sum_comm_three"]
  n17["· sampleSecondMoment_quadratic_eq_projection_sum"]
  n18["· matrix_mulVec_l2NormSq_eq_sum_inner_sq"]
  n19["· sampleSecondMoment_quadratic_eq_l2NormSq_div"]
  n20["· centered_quadratic_sampleSecondMoment_representation"]
  n21["· abs_sum_mul_le_l1Norm_mul_coord_bound"]
  n22["· l1_quadratic_form_entrywise_bound"]
  n23["· projection_sq_integral_eq_cov_quadratic"]
  n24["· projection_second_moment_and_sample_mean"]
  n25["· subgaussian_projection_even_moments"]
  n26["· subgaussian_projection_centered_square_mgf"]
  n27["· subgaussian_quadratic_fixed_direction_tail"]
  n28["· subgaussian_quadratic_deviation_small_sample"]
  n29["◆ IsSparse"]
  n30["◆ F"]
  n31["★ covering_number_euclidean_ball"]
  n32["· euclidean_norm_sq"]
  n33["· euclidean_norm_eq"]
  n34["★ covering_number_sparse_ball"]
  n35["· sample_quadratic_l2NormSq_div_scaled_vector_eq"]
  n36["· cov_quadratic_form_scaled_vector_eq"]
  n37["· quadratic_bound_of_support_net"]
  n38["· subgaussian_sparse_quadratic_deviation_tail"]
  n39["· sparse_quadratic_bound_to_l1_bound"]
  n40["★ subgaussian_l1_unit_l2_quadratic_rsc_tail"]
  n41["★ subgaussian_l1_quadratic_rsc_tail"]
  n42["★ l1RSE_of_half_covariance_l1_lower"]
  n43["★ l1RSE_probability_from_lower_event"]
  n44["★ subgaussian_design_l1RSE"]
  n45["· cone_l1_le_support_l1"]
  n46["· cone_l1_sq_le_support_l2"]
  n47["· support_l2_le_l2NormSq"]
  n48["· l1RSE_to_uniformRE"]
  n49["★ subgaussian_design_uniformRE"]
  n5 --> n3
  n5 --> n4
  n6 --> n3
  n6 --> n4
  n6 --> n5
  n7 --> n4
  n7 --> n6
  n12 --> n2
  n12 --> n1
  n12 --> n10
  n12 --> n11
  n13 --> n4
  n15 --> n9
  n15 --> n10
  n17 --> n9
  n17 --> n14
  n17 --> n15
  n17 --> n16
  n17 --> n10
  n18 --> n4
  n19 --> n14
  n19 --> n4
  n19 --> n9
  n19 --> n15
  n19 --> n17
  n19 --> n18
  n20 --> n4
  n20 --> n14
  n20 --> n19
  n21 --> n8
  n22 --> n8
  n22 --> n21
  n23 --> n1
  n23 --> n10
  n24 --> n0
  n24 --> n1
  n24 --> n10
  n24 --> n23
  n25 --> n0
  n25 --> n2
  n25 --> n9
  n25 --> n10
  n26 --> n0
  n26 --> n2
  n26 --> n9
  n26 --> n10
  n27 --> n0
  n27 --> n1
  n27 --> n2
  n27 --> n10
  n27 --> n24
  n27 --> n25
  n27 --> n26
  n28 --> n0
  n28 --> n1
  n28 --> n2
  n28 --> n14
  n28 --> n20
  n28 --> n4
  n28 --> n13
  n28 --> n8
  n28 --> n22
  n28 --> n27
  n31 --> n30
  n32 --> n4
  n33 --> n4
  n33 --> n32
  n34 --> n29
  n34 --> n31
  n34 --> n4
  n34 --> n33
  n35 --> n4
  n38 --> n0
  n38 --> n1
  n38 --> n2
  n38 --> n14
  n38 --> n4
  n38 --> n13
  n38 --> n19
  n38 --> n20
  n38 --> n34
  n38 --> n35
  n38 --> n36
  n38 --> n27
  n38 --> n37
  n39 --> n30
  n40 --> n0
  n40 --> n1
  n40 --> n2
  n40 --> n4
  n40 --> n8
  n40 --> n9
  n40 --> n12
  n40 --> n13
  n40 --> n14
  n40 --> n20
  n40 --> n28
  n40 --> n38
  n40 --> n39
  n41 --> n0
  n41 --> n1
  n41 --> n2
  n41 --> n8
  n41 --> n4
  n41 --> n40
  n41 --> n36
  n41 --> n35
  n42 --> n4
  n42 --> n7
  n43 --> n4
  n43 --> n7
  n43 --> n42
  n44 --> n0
  n44 --> n1
  n44 --> n2
  n44 --> n7
  n44 --> n41
  n44 --> n4
  n44 --> n43
  n45 --> n3
  n46 --> n3
  n46 --> n45
  n47 --> n4
  n48 --> n7
  n48 --> n6
  n48 --> n46
  n48 --> n4
  n48 --> n47
  n49 --> n0
  n49 --> n1
  n49 --> n2
  n49 --> n6
  n49 --> n44
  n49 --> n48
  class n49 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
