# Proof narrative — subgaussian_l1_shell_unit_l1_centered_quadratic_deviation_tail

Root: **subgaussian_l1_shell_unit_l1_centered_quadratic_deviation_tail** (theorem) `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:2470` · topic `HighDim`
Closure: 39 declarations across 10 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasMean` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:83`  _(also used by 133: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, coord_mul_integral_eq_zero_of_indep, …)_
  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 129: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 184: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 221: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 227: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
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
  ★ `subgaussian_l1_quadratic_rsc_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:2370`  _(also used by 2: subgaussian_random_design_lasso_oracle, subgaussian_design_l1RSE)_
★ `subgaussian_l1_shell_unit_l1_centered_quadratic_deviation_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess/UniformQuadraticDeviation.lean:2470` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasMean"]
  n1["▣ HasCovarianceMatrix"]
  n2["▣ IsSubGaussianVector"]
  n3["◆ l1Norm"]
  n4["◆ l2NormSq"]
  n5["◆ toEuclidean"]
  n6["· inner_eq_sum"]
  n7["★ subgaussian_variance_le"]
  n8["★ subgaussian_cov_quadratic_unit_le_sigma_sq"]
  n9["· matrix_mulVec_l2NormSq_eq_sum_row_dot_sq"]
  n10["◆ sampleSecondMoment"]
  n11["· matrix_quadratic_eq_sum"]
  n12["· fin_sum_comm_three"]
  n13["· sampleSecondMoment_quadratic_eq_projection_sum"]
  n14["· matrix_mulVec_l2NormSq_eq_sum_inner_sq"]
  n15["· sampleSecondMoment_quadratic_eq_l2NormSq_div"]
  n16["· centered_quadratic_sampleSecondMoment_representation"]
  n17["· abs_sum_mul_le_l1Norm_mul_coord_bound"]
  n18["· l1_quadratic_form_entrywise_bound"]
  n19["· projection_sq_integral_eq_cov_quadratic"]
  n20["· projection_second_moment_and_sample_mean"]
  n21["· subgaussian_projection_even_moments"]
  n22["· subgaussian_projection_centered_square_mgf"]
  n23["· subgaussian_quadratic_fixed_direction_tail"]
  n24["· subgaussian_quadratic_deviation_small_sample"]
  n25["◆ IsSparse"]
  n26["◆ F"]
  n27["★ covering_number_euclidean_ball"]
  n28["· euclidean_norm_sq"]
  n29["· euclidean_norm_eq"]
  n30["★ covering_number_sparse_ball"]
  n31["· sample_quadratic_l2NormSq_div_scaled_vector_eq"]
  n32["· cov_quadratic_form_scaled_vector_eq"]
  n33["· quadratic_bound_of_support_net"]
  n34["· subgaussian_sparse_quadratic_deviation_tail"]
  n35["· sparse_quadratic_bound_to_l1_bound"]
  n36["★ subgaussian_l1_unit_l2_quadratic_rsc_tail"]
  n37["★ subgaussian_l1_quadratic_rsc_tail"]
  n38["★ subgaussian_l1_shell_unit_l1_centered_quadratic_deviation_tail"]
  n8 --> n2
  n8 --> n1
  n8 --> n6
  n8 --> n7
  n9 --> n4
  n11 --> n5
  n11 --> n6
  n13 --> n5
  n13 --> n10
  n13 --> n11
  n13 --> n12
  n13 --> n6
  n14 --> n4
  n15 --> n10
  n15 --> n4
  n15 --> n5
  n15 --> n11
  n15 --> n13
  n15 --> n14
  n16 --> n4
  n16 --> n10
  n16 --> n15
  n17 --> n3
  n18 --> n3
  n18 --> n17
  n19 --> n1
  n19 --> n6
  n20 --> n0
  n20 --> n1
  n20 --> n6
  n20 --> n19
  n21 --> n0
  n21 --> n2
  n21 --> n5
  n21 --> n6
  n22 --> n0
  n22 --> n2
  n22 --> n5
  n22 --> n6
  n23 --> n0
  n23 --> n1
  n23 --> n2
  n23 --> n6
  n23 --> n20
  n23 --> n21
  n23 --> n22
  n24 --> n0
  n24 --> n1
  n24 --> n2
  n24 --> n10
  n24 --> n16
  n24 --> n4
  n24 --> n9
  n24 --> n3
  n24 --> n18
  n24 --> n23
  n27 --> n26
  n28 --> n4
  n29 --> n4
  n29 --> n28
  n30 --> n25
  n30 --> n27
  n30 --> n4
  n30 --> n29
  n31 --> n4
  n34 --> n0
  n34 --> n1
  n34 --> n2
  n34 --> n10
  n34 --> n4
  n34 --> n9
  n34 --> n15
  n34 --> n16
  n34 --> n30
  n34 --> n31
  n34 --> n32
  n34 --> n23
  n34 --> n33
  n35 --> n26
  n36 --> n0
  n36 --> n1
  n36 --> n2
  n36 --> n4
  n36 --> n3
  n36 --> n5
  n36 --> n8
  n36 --> n9
  n36 --> n10
  n36 --> n16
  n36 --> n24
  n36 --> n34
  n36 --> n35
  n37 --> n0
  n37 --> n1
  n37 --> n2
  n37 --> n3
  n37 --> n4
  n37 --> n36
  n37 --> n32
  n37 --> n31
  n38 --> n0
  n38 --> n1
  n38 --> n2
  n38 --> n3
  n38 --> n4
  n38 --> n37
  class n38 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
