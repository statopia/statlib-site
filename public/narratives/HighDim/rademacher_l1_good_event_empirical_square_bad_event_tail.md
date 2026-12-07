# Proof narrative — rademacher_l1_good_event_empirical_square_bad_event_tail

Root: **rademacher_l1_good_event_empirical_square_bad_event_tail** (theorem) `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:9026` · topic `HighDim`
Closure: 55 declarations across 15 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasMean` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:83`  _(also used by 133: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, coord_mul_integral_eq_zero_of_indep, …)_
  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 125: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_unit_lower_tail, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 182: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 219: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
    ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 32: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 20: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_unclipped_quadratic_residual_sample_channel_bound, rademacher_l1_sample_envelope_square_complexity_bound, …)_
      ◆ `sampleSecondMoment` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:199`  _(also used by 58: empiricalCovarianceGap, abs_sampleSecondMoment_sub_population_le_gap, empiricalCovarianceGap_measurable, …)_
          · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 22: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_norm_sq_mean_le_dim, …)_
            ▣ `HasSubexponentialMGF` — structure · `Statlib/StatFoundation/Vocabulary/RandomVariable.lean:74`  _(also used by 31: coord_mul_subexponential_exists_of_indep, subexponential_mgf_const_mul_relaxed, coord_mul_scaled_subexponential_exists_of_indep, …)_
            · `subexponential_mgf_mono_b` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:1916`  _(also used by 1: cov_quadratic_deviation)_
            ★ `subexp_mean_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/subexp_mean_meas_ge_le_exp.lean:11`  _(also used by 1: cov_quadratic_deviation)_
            ★ `cov_quadratic_deviation_uniform_const` — theorem · `Statlib/HighDim/CovarianceMatrix/CovQuadraticDeviation.lean:459`  _(also used by 3: cov_diagonal_concentration, cov_quadratic_deviation_unit_lower_tail, cov_quadratic_deviation_unit_shifted_lower_tail)_
            · `projection_sq_integral_eq_cov_quadratic` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:274`  _(also used by 4: subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, projection_second_moment_and_sample_mean, sample_covariance_quadratic_eq_centered_projection_sum, …)_
            ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 238: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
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
      · `sample_covariance_centered_entrywise_good_profile_tail` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2459`  _(also used by 2: finite_l1_quadratic_rademacher_entrywise_good_profile_tail, subgaussian_l1_shell_centered_quadratic_deviation_tail_from_centered_entry_rate_profile)_
        · `subgaussian_vector_coord` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:1341`  _(also used by 19: coord_mul_subexponential_exists_of_indep, coord_sq_centered_mgf_bound, coord_sq_centered_mgf_bound_explicit, …)_
        ★ `subgaussian_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_meas_abs_ge_le_two_exp.lean:9`  _(also used by 6: subgaussian_linf_tail, lasso_noise_condition, subgaussian_abs_tail_of_hasSubgaussianMGF, …)_
      · `coordinate_sample_envelope_good_profile_tail` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:2511`  _(also used by 1: finite_l1_quadratic_rademacher_entrywise_coordinate_good_profile_tail)_
    ★ `rademacher_l1_sample_energy_inputs_good_event_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8775`
          · `rademacher_contraction_with_offset` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:19`  _(also used by 1: empirical_rademacher_contraction_coordinatewise_countable)_
        ★ `rademacher_contraction` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:772`  _(also used by 1: localized_square_rademacher_contraction_div)_
        · `finset_range_bddAbove` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7375`
          · `abs_sup_mul_eq_sup_abs_mul` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7382`
        · `sum_sup_abs_mul_eq` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7417`
        ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, sparse_quadratic_bound_to_l1_bound, sampleCovariance_concentration, …)_
        · `finset_sup'_univ_eq_iSup` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7469`
        · `sum_aug_sup_le_iSup_abs_sum` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7522`
        · `sum_le_sum_of_expect_le` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7447`
          · `abs_le_max_add_max` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7432`
        · `abs_sup_le_sup_add_sup_neg` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7492`
        · `iSup_abs_nonneg` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7483`
        · `abs_sum_mul_le_l1Norm_mul_coord_bound` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:38`  _(also used by 8: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_sample_envelope_entrywise_good_bound, …)_
      ★ `deterministic_l1_lipschitz_profile_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7564`
          · `quadratic_residual_clipped_lipschitz` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8029`
        ★ `deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8156`  _(also used by 1: deterministic_l1_unclipped_quadratic_residual_sample_channel_bound)_
      ★ `deterministic_l1_square_residual_decomposition_sample_channel_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8241`
    ★ `deterministic_l1_sample_bounded_square_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8360`  _(also used by 1: rademacher_l1_sample_envelope_square_complexity_bound)_
        · `rademacher_sign_sum_exp_eq_prod` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:11`
        · `cosh_le_exp_half_sq_bound` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:37`
      · `rademacher_sign_mgf_bound` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:41`  _(also used by 1: empirical_rademacher_complexity_dudley_bound_of_abs_le)_
      ★ `subgaussian_max_expectation_le` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/subgaussian_max_expectation_le.lean:13`  _(also used by 3: dudley_exists_subgaussian_max_bound, dudley_exists_chaining_increment_bound, dudley_entropy_integral)_
    ★ `finite_class_rademacher_complexity` — theorem · `Statlib/StatFoundation/EmpiricalProcess/FiniteClassRademacherComplexity.lean:13`  _(also used by 2: finite_l1_quadratic_rademacher_coord_energy_bound, rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability)_
  ★ `rademacher_l1_good_event_empirical_square_bound_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8932`
★ `rademacher_l1_good_event_empirical_square_bad_event_tail` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:9026` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasMean"]
  n1["▣ HasCovarianceMatrix"]
  n2["▣ IsSubGaussianVector"]
  n3["◆ l1Norm"]
  n4["◆ rademacherSign"]
  n5["◆ empiricalRademacherComplexity"]
  n6["◆ sampleSecondMoment"]
  n7["· inner_eq_sum"]
  n8["▣ HasSubexponentialMGF"]
  n9["· subexponential_mgf_mono_b"]
  n10["★ subexp_mean_meas_ge_le_exp"]
  n11["★ cov_quadratic_deviation_uniform_const"]
  n12["· projection_sq_integral_eq_cov_quadratic"]
  n13["◆ l2NormSq"]
  n14["· euclidean_norm_sq"]
  n15["· projection_sq_integrable"]
  n16["· coordinate_product_tail_from_fixed_direction_quadratic_deviation"]
  n17["· finite_coordinate_pair_tail_union"]
  n18["· sample_covariance_entry_centered_representation"]
  n19["· sample_covariance_entry_bad_event_eq_centered_product_event"]
  n20["· sample_covariance_coordinate_tail_union"]
  n21["· sample_covariance_coordinate_tail_union_absorbed"]
  n22["· sample_covariance_centered_entrywise_good_compl_tail_absorbed"]
  n23["· sampleSecondMoment_entry_measurable"]
  n24["· sample_covariance_centered_entrywise_good_measurable"]
  n25["· sample_covariance_centered_entrywise_good_profile_tail"]
  n26["· subgaussian_vector_coord"]
  n27["★ subgaussian_meas_abs_ge_le_two_exp"]
  n28["· coordinate_sample_envelope_good_profile_tail"]
  n29["★ rademacher_l1_sample_energy_inputs_good_event_tail"]
  n30["· rademacher_contraction_with_offset"]
  n31["★ rademacher_contraction"]
  n32["· finset_range_bddAbove"]
  n33["· abs_sup_mul_eq_sup_abs_mul"]
  n34["· sum_sup_abs_mul_eq"]
  n35["◆ F"]
  n36["· finset_sup'_univ_eq_iSup"]
  n37["· sum_aug_sup_le_iSup_abs_sum"]
  n38["· sum_le_sum_of_expect_le"]
  n39["· abs_le_max_add_max"]
  n40["· abs_sup_le_sup_add_sup_neg"]
  n41["· iSup_abs_nonneg"]
  n42["· abs_sum_mul_le_l1Norm_mul_coord_bound"]
  n43["★ deterministic_l1_lipschitz_profile_rademacher_complexity_bound"]
  n44["· quadratic_residual_clipped_lipschitz"]
  n45["★ deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound"]
  n46["★ deterministic_l1_square_residual_decomposition_sample_channel_bound"]
  n47["★ deterministic_l1_sample_bounded_square_rademacher_complexity_bound"]
  n48["· rademacher_sign_sum_exp_eq_prod"]
  n49["· cosh_le_exp_half_sq_bound"]
  n50["· rademacher_sign_mgf_bound"]
  n51["★ subgaussian_max_expectation_le"]
  n52["★ finite_class_rademacher_complexity"]
  n53["★ rademacher_l1_good_event_empirical_square_bound_tail"]
  n54["★ rademacher_l1_good_event_empirical_square_bad_event_tail"]
  n5 --> n4
  n9 --> n8
  n10 --> n8
  n11 --> n0
  n11 --> n1
  n11 --> n2
  n11 --> n7
  n11 --> n9
  n11 --> n10
  n12 --> n1
  n12 --> n7
  n14 --> n13
  n15 --> n1
  n15 --> n7
  n16 --> n0
  n16 --> n1
  n16 --> n2
  n16 --> n11
  n16 --> n12
  n16 --> n7
  n16 --> n14
  n16 --> n13
  n16 --> n15
  n18 --> n1
  n18 --> n6
  n19 --> n1
  n19 --> n6
  n19 --> n18
  n20 --> n0
  n20 --> n1
  n20 --> n2
  n20 --> n6
  n20 --> n16
  n20 --> n17
  n20 --> n19
  n21 --> n0
  n21 --> n1
  n21 --> n2
  n21 --> n6
  n21 --> n20
  n22 --> n0
  n22 --> n1
  n22 --> n2
  n22 --> n6
  n22 --> n21
  n23 --> n6
  n24 --> n6
  n24 --> n23
  n25 --> n0
  n25 --> n1
  n25 --> n2
  n25 --> n6
  n25 --> n22
  n25 --> n24
  n26 --> n2
  n26 --> n7
  n28 --> n2
  n28 --> n26
  n28 --> n27
  n29 --> n0
  n29 --> n1
  n29 --> n2
  n29 --> n3
  n29 --> n25
  n29 --> n6
  n29 --> n28
  n30 --> n4
  n31 --> n4
  n31 --> n30
  n33 --> n32
  n34 --> n33
  n36 --> n32
  n37 --> n32
  n40 --> n32
  n40 --> n39
  n41 --> n32
  n42 --> n3
  n43 --> n3
  n43 --> n5
  n43 --> n31
  n43 --> n4
  n43 --> n34
  n43 --> n35
  n43 --> n36
  n43 --> n37
  n43 --> n38
  n43 --> n40
  n43 --> n32
  n43 --> n41
  n43 --> n42
  n45 --> n3
  n45 --> n5
  n45 --> n44
  n45 --> n43
  n46 --> n3
  n46 --> n5
  n46 --> n35
  n46 --> n4
  n46 --> n45
  n47 --> n3
  n47 --> n5
  n47 --> n43
  n47 --> n46
  n48 --> n4
  n50 --> n4
  n50 --> n48
  n50 --> n49
  n52 --> n5
  n52 --> n4
  n52 --> n50
  n52 --> n51
  n53 --> n0
  n53 --> n1
  n53 --> n2
  n53 --> n3
  n53 --> n5
  n53 --> n29
  n53 --> n47
  n53 --> n52
  n54 --> n0
  n54 --> n1
  n54 --> n2
  n54 --> n3
  n54 --> n5
  n54 --> n53
  class n54 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
