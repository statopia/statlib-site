# Proof narrative — rkhsBall_uniform_deviation_dudley_le_of_separable

Root: **rkhsBall_uniform_deviation_dudley_le_of_separable** (theorem) `Statlib/Nonparametric/Approximation/RKHSSeparable.lean:13` · topic `Nonparametric`
Closure: 48 declarations across 18 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 120: rkhsBall_lipschitz, kernelMetricSq_eq_norm_sub_sq, evaluationFunctional_apply, …)_
    ◆ `kernelMetricSq` — def · `Statlib/Nonparametric/Vocabulary/KernelMethods.lean:58`  _(also used by 1: kernelMetricSq_eq_norm_sub_sq)_
  ◆ `kernelMetric` — noncomputable def · `Statlib/Nonparametric/Vocabulary/KernelMethods.lean:67`  _(also used by 2: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 23: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
  ◆ `rkhsBall` — def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:24`  _(also used by 9: rkhsBall_lipschitz, rkhsBall_classApproximationError_le_of_exists, rkhsBall_classApproximationError_le_of_pointwise_candidate, …)_
    ◆ `empiricalAverage` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:35`  _(also used by 10: empirical_process_bounded_difference, weighted_empirical_sup_symmetrization, rademacher_generalization_bound, …)_
    ◆ `uniformDeviation` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:43`  _(also used by 7: empirical_process_bounded_difference, empirical_process_dudley_bound, weighted_empirical_sup_symmetrization, …)_
    ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 33: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
    ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 22: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound, …)_
  ★ `empirical_process_measurable_integrable_of_separable` — theorem · `Statlib/StatFoundation/EmpiricalProcess/Separable.lean:11`
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 240: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 14: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_empirical_logEntropy_le_of_gram_spectrum, …)_
    ◆ `rademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:67`  _(also used by 19: rademacher_l1_sample_envelope_square_complexity_bound, rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability, rademacher_l1_coordinate_entrywise_square_bound_probability, …)_
      ◆ `IsUniformlyBoundedClass` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:32`
    ★ `rkhsBall_uniform_bound` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:27`  _(also used by 1: rkhsBall_exists_sup_cover_le_of_domainCover)_
      ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
      ★ `rkhs_eval_bound` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:21`  _(also used by 7: covariance_eigenvalues_summable_trace_le, conditional_mean_square_loss_moments, square_loss_excess_moment_budget, …)_
        ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 7: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_empirical_logEntropy_le_of_gram_spectrum, coveringNumber_Ell_le, …)_
        ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 15: rkhsBall_empirical_logEntropy_le_of_gram_spectrum, rkhsBall_empirical_dudley_le_of_gram_spectrum, rkhsBall_L2_logEntropy_le_of_eigenvalues, …)_
      ◆ `dudleyEntropyIntegral` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:101`  _(also used by 4: rkhsBall_empirical_dudley_le_of_gram_spectrum, rademacher_complexity_dudley_bound, empirical_process_dudley_bound, …)_
            ★ `rkhsBall_kernelMetric_lipschitz` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:92`  _(also used by 1: rkhsBall_exists_sup_cover_le_of_domainCover)_
            ★ `coveringNumber_subtype_le_external` — theorem · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:170`
          ★ `rkhsBall_coveringNumber_le_of_L2_internal` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:451`
        ★ `rkhsBall_logEntropy_L2_le` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:902`
        ★ `rkhsBall_logEntropy_L2_le_of_range` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:1157`
        ★ `rkhsBall_logEntropyIntegral_truncated_le` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:996`
      ★ `rkhsBall_dudleyEntropyIntegral_le` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:1490`
      ◆ `finsetNth` — noncomputable def · `Statlib/Nonparametric/Approximation/RKHS.lean:2266`
      ◆ `symmetricClosure` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:101`  _(also used by 2: rademacher_complexity_dudley_bound, empirical_process_dudley_bound)_
        · `dudley_exists_minimal_covering_number` — lemma · `Statlib/StatFoundation/EmpiricalProcess/DudleyEntropyIntegral.lean:13`  _(also used by 1: dudley_entropy_integral)_
          · `rademacher_sign_sum_exp_eq_prod` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:11`
          · `cosh_le_exp_half_sq_bound` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:37`
        · `rademacher_sign_mgf_bound` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:41`  _(also used by 1: finite_class_rademacher_complexity)_
          · `subgaussian_integral_eq_zero` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_integral_eq_zero.lean:12`  _(also used by 5: cov_trace_concentration, subgaussianVector_hasMean_zero, subgaussian_random_design_score_tail, …)_
          · `subgaussian_mgf_mono_param` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_mgf_mono_param.lean:10`  _(also used by 5: decoupledOffDiagQuadForm_const_right_abs_tail_real_spectral, decoupledOffDiagQuadForm_const_right_abs_tail_real_frobenius, decoupledOffDiagQuadForm_const_right_abs_tail_real_of_coeff_norm_sq_le, …)_
          ★ `subgaussian_max_expectation_le` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/subgaussian_max_expectation_le.lean:13`  _(also used by 3: dudley_exists_subgaussian_max_bound, dudley_entropy_integral, finite_class_rademacher_complexity)_
        · `dudley_exists_chaining_increment_bound` — lemma · `Statlib/StatFoundation/EmpiricalProcess/DudleyEntropyIntegral.lean:215`  _(also used by 1: dudley_entropy_integral)_
      ★ `empirical_rademacher_complexity_dudley_bound_of_abs_le` — theorem · `Statlib/StatFoundation/EmpiricalProcess/DudleyRademacher.lean:1132`
        ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 237: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
          · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
        · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 8: covering_number_sparse_ball, log_covering_number_sparse, extendByEquiv_norm, …)_
      ★ `dudleyEntropyIntegral_embedded_subset_le_two` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:2269`
      ★ `rkhsBall_exists_finite_internal_L2_net` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:2057`
    ★ `rkhsBall_rademacher_complexity_dudley_le` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:3126`
  ★ `rkhsBall_uniform_deviation_dudley_le` — theorem · `Statlib/Nonparametric/Approximation/RKHS.lean:3450`
★ `rkhsBall_uniform_deviation_dudley_le_of_separable` — theorem · `Statlib/Nonparametric/Approximation/RKHSSeparable.lean:13` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ kernelMetricSq"]
  n2["◆ kernelMetric"]
  n3["◆ FunctionClass"]
  n4["◆ rkhsBall"]
  n5["◆ empiricalAverage"]
  n6["◆ uniformDeviation"]
  n7["◆ rademacherSign"]
  n8["◆ empiricalRademacherComplexity"]
  n9["★ empirical_process_measurable_integrable_of_separable"]
  n10["◆ bias"]
  n11["▣ DenseLayer"]
  n12["◆ apply"]
  n13["◆ IsCover"]
  n14["◆ rademacherComplexity"]
  n15["◆ IsUniformlyBoundedClass"]
  n16["★ rkhsBall_uniform_bound"]
  n17["◆ F"]
  n18["★ rkhs_eval_bound"]
  n19["◆ coveringNumber"]
  n20["◆ logEntropy"]
  n21["◆ dudleyEntropyIntegral"]
  n22["★ rkhsBall_kernelMetric_lipschitz"]
  n23["★ coveringNumber_subtype_le_external"]
  n24["★ rkhsBall_coveringNumber_le_of_L2_internal"]
  n25["★ rkhsBall_logEntropy_L2_le"]
  n26["★ rkhsBall_logEntropy_L2_le_of_range"]
  n27["★ rkhsBall_logEntropyIntegral_truncated_le"]
  n28["★ rkhsBall_dudleyEntropyIntegral_le"]
  n29["◆ finsetNth"]
  n30["◆ symmetricClosure"]
  n31["· dudley_exists_minimal_covering_number"]
  n32["· rademacher_sign_sum_exp_eq_prod"]
  n33["· cosh_le_exp_half_sq_bound"]
  n34["· rademacher_sign_mgf_bound"]
  n35["· subgaussian_integral_eq_zero"]
  n36["· subgaussian_mgf_mono_param"]
  n37["★ subgaussian_max_expectation_le"]
  n38["· dudley_exists_chaining_increment_bound"]
  n39["★ empirical_rademacher_complexity_dudley_bound_of_abs_le"]
  n40["◆ l2NormSq"]
  n41["· euclidean_norm_sq"]
  n42["· euclidean_norm_eq"]
  n43["★ dudleyEntropyIntegral_embedded_subset_le_two"]
  n44["★ rkhsBall_exists_finite_internal_L2_net"]
  n45["★ rkhsBall_rademacher_complexity_dudley_le"]
  n46["★ rkhsBall_uniform_deviation_dudley_le"]
  n47["★ rkhsBall_uniform_deviation_dudley_le_of_separable"]
  n2 --> n1
  n4 --> n0
  n4 --> n3
  n6 --> n5
  n8 --> n7
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n9 --> n5
  n11 --> n10
  n12 --> n11
  n12 --> n10
  n14 --> n8
  n15 --> n3
  n16 --> n0
  n16 --> n15
  n16 --> n4
  n18 --> n0
  n19 --> n13
  n20 --> n19
  n21 --> n20
  n22 --> n0
  n22 --> n4
  n22 --> n2
  n22 --> n1
  n23 --> n13
  n23 --> n19
  n24 --> n0
  n24 --> n13
  n24 --> n2
  n24 --> n19
  n24 --> n4
  n24 --> n12
  n24 --> n16
  n24 --> n22
  n24 --> n23
  n25 --> n0
  n25 --> n13
  n25 --> n2
  n25 --> n20
  n25 --> n4
  n25 --> n19
  n25 --> n24
  n25 --> n12
  n26 --> n0
  n26 --> n20
  n26 --> n4
  n26 --> n16
  n26 --> n17
  n26 --> n19
  n27 --> n0
  n27 --> n13
  n27 --> n2
  n27 --> n20
  n27 --> n4
  n27 --> n25
  n27 --> n12
  n28 --> n0
  n28 --> n13
  n28 --> n2
  n28 --> n21
  n28 --> n4
  n28 --> n20
  n28 --> n25
  n28 --> n12
  n28 --> n19
  n28 --> n26
  n28 --> n27
  n32 --> n7
  n34 --> n7
  n34 --> n32
  n34 --> n33
  n38 --> n35
  n38 --> n36
  n38 --> n37
  n39 --> n8
  n39 --> n21
  n39 --> n30
  n39 --> n7
  n39 --> n31
  n39 --> n34
  n39 --> n38
  n39 --> n19
  n39 --> n13
  n39 --> n20
  n41 --> n40
  n42 --> n40
  n42 --> n41
  n43 --> n0
  n43 --> n4
  n43 --> n21
  n43 --> n30
  n43 --> n29
  n43 --> n20
  n43 --> n17
  n43 --> n12
  n43 --> n42
  n43 --> n40
  n43 --> n19
  n43 --> n13
  n43 --> n26
  n44 --> n0
  n44 --> n4
  n44 --> n16
  n44 --> n15
  n45 --> n0
  n45 --> n13
  n45 --> n2
  n45 --> n8
  n45 --> n4
  n45 --> n14
  n45 --> n17
  n45 --> n18
  n45 --> n21
  n45 --> n28
  n45 --> n29
  n45 --> n30
  n45 --> n39
  n45 --> n43
  n45 --> n44
  n45 --> n12
  n45 --> n7
  n46 --> n0
  n46 --> n13
  n46 --> n2
  n46 --> n8
  n46 --> n4
  n46 --> n6
  n46 --> n7
  n46 --> n14
  n46 --> n16
  n46 --> n45
  n47 --> n0
  n47 --> n2
  n47 --> n4
  n47 --> n9
  n47 --> n12
  n47 --> n46
  class n47 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
