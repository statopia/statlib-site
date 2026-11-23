# Proof narrative — sample_cov_max_eig_upper

Root: **sample_cov_max_eig_upper** (theorem) `Statlib/HighDim/CovarianceMatrix/SampleCovEigenvalueUpper.lean:22` · topic `HighDim`
Closure: 26 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasMean` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:83`  _(also used by 139: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, coord_mul_integral_eq_zero_of_indep, …)_
  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 131: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 190: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
  ◆ `sampleSecondMoment` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:199`  _(also used by 61: empiricalCovarianceGap, abs_sampleSecondMoment_sub_population_le_gap, empiricalCovarianceGap_measurable, …)_
      · `covariance_isSymm_of_hasCovariance` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:237`
      · `sampleSecondMoment_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:223`  _(also used by 2: subgaussian_rip_tail, pca_eigvec_perturbation)_
      · `real_isHermitian_of_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:187`  _(also used by 3: subgaussian_rip_tail, pca_eigvec_perturbation, centeredGaussianVector_symmetrizedCovariance_posSemidef_aux)_
      ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 24: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
          · `hermitian_norm_eq_diagonal_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:42`
          · `pi_real_norm_eq_sup_abs` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:62`
        · `hermitian_norm_eq_sup_abs_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:72`  _(also used by 9: matrix_norm_le_of_spectrum_eq, k3_cordes_one_third_posdef_product, norm_weighted_resolvent_le, …)_
      · `hermitian_norm_le_two_net_sup` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:81`  _(also used by 1: subgaussian_rip_tail)_
        · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 23: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_vector_coord, …)_
        · `matrix_quadratic_eq_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:342`  _(also used by 5: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
        · `projection_sq_integral_eq_cov_quadratic` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:274`  _(also used by 4: coordinate_product_tail_from_fixed_direction_quadratic_deviation, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, projection_second_moment_and_sample_mean, …)_
          · `fin_sum_comm_three` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:354`
        · `sampleSecondMoment_quadratic_eq_projection_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:364`  _(also used by 5: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
      · `sample_covariance_quadratic_eq_centered_projection_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:389`
      · `projection_measurable` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:249`
      · `projection_sq_integrable` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:323`  _(also used by 1: coordinate_product_tail_from_fixed_direction_quadratic_deviation)_
      ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
        ▣ `HasSubexponentialMGF` — structure · `Statlib/StatFoundation/Vocabulary/RandomVariable.lean:74`  _(also used by 32: coord_mul_subexponential_exists_of_indep, subexponential_mgf_const_mul_relaxed, coord_mul_scaled_subexponential_exists_of_indep, …)_
      ★ `bernstein_sum_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/bernstein_sum_meas_abs_ge_le_two_exp.lean:13`  _(also used by 5: weighted_coord_sq_centered_sum_tail_explicit, diag_hanson_wright_tail_high, cov_trace_concentration, …)_
    ★ `sampleCovariance_concentration` — theorem · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:473`
  ★ `sampleCovariance_confidence` — theorem · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:1277`  _(also used by 2: sample_cov_min_eig_lower, pca_eigvec_perturbation)_
★ `sample_cov_max_eig_upper` — theorem · `Statlib/HighDim/CovarianceMatrix/SampleCovEigenvalueUpper.lean:22` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasMean"]
  n1["▣ HasCovarianceMatrix"]
  n2["▣ IsSubGaussianVector"]
  n3["◆ sampleSecondMoment"]
  n4["· covariance_isSymm_of_hasCovariance"]
  n5["· sampleSecondMoment_isSymm"]
  n6["· real_isHermitian_of_isSymm"]
  n7["◆ toEuclidean"]
  n8["· hermitian_norm_eq_diagonal_eigenvalues"]
  n9["· pi_real_norm_eq_sup_abs"]
  n10["· hermitian_norm_eq_sup_abs_eigenvalues"]
  n11["· hermitian_norm_le_two_net_sup"]
  n12["· inner_eq_sum"]
  n13["· matrix_quadratic_eq_sum"]
  n14["· projection_sq_integral_eq_cov_quadratic"]
  n15["· fin_sum_comm_three"]
  n16["· sampleSecondMoment_quadratic_eq_projection_sum"]
  n17["· sample_covariance_quadratic_eq_centered_projection_sum"]
  n18["· projection_measurable"]
  n19["· projection_sq_integrable"]
  n20["◆ F"]
  n21["▣ HasSubexponentialMGF"]
  n22["★ bernstein_sum_meas_abs_ge_le_two_exp"]
  n23["★ sampleCovariance_concentration"]
  n24["★ sampleCovariance_confidence"]
  n25["★ sample_cov_max_eig_upper"]
  n4 --> n1
  n5 --> n3
  n10 --> n8
  n10 --> n9
  n11 --> n7
  n11 --> n10
  n13 --> n7
  n13 --> n12
  n14 --> n1
  n14 --> n12
  n16 --> n7
  n16 --> n3
  n16 --> n13
  n16 --> n15
  n16 --> n12
  n17 --> n1
  n17 --> n7
  n17 --> n3
  n17 --> n13
  n17 --> n14
  n17 --> n16
  n19 --> n1
  n19 --> n12
  n22 --> n21
  n23 --> n0
  n23 --> n1
  n23 --> n2
  n23 --> n3
  n23 --> n4
  n23 --> n5
  n23 --> n6
  n23 --> n11
  n23 --> n7
  n23 --> n17
  n23 --> n18
  n23 --> n19
  n23 --> n20
  n23 --> n22
  n24 --> n0
  n24 --> n1
  n24 --> n2
  n24 --> n3
  n24 --> n23
  n25 --> n0
  n25 --> n1
  n25 --> n2
  n25 --> n3
  n25 --> n24
  class n25 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
