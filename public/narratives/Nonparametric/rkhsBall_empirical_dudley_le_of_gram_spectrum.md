# Proof narrative — rkhsBall_empirical_dudley_le_of_gram_spectrum

Root: **rkhsBall_empirical_dudley_le_of_gram_spectrum** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:1615` · topic `Nonparametric`
Closure: 24 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 126: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
    ◆ `sampleOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:370`  _(also used by 9: gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, sampleCovarianceOperator, …)_
  ◆ `sampleGramOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:379`  _(also used by 6: gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, sampleGramOperator_apply, …)_
    ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 22: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 13: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
  ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 19: rkhsBall_logEntropy_L2_le, rkhsBall_logEntropyIntegral_truncated_le, rkhsBall_logEntropy_L2_le_of_range, …)_
  ◆ `dudleyEntropyIntegral` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:101`  _(also used by 7: rkhsBall_dudleyEntropyIntegral_le, dudleyEntropyIntegral_embedded_subset_le_two, rkhsBall_rademacher_complexity_dudley_le, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
  ◆ `rkhsBall` — def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:24`  _(also used by 19: rkhsBall_uniform_bound, rkhsBall_lipschitz, rkhsBall_kernelMetric_lipschitz, …)_
    ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 236: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 7: covering_number_sparse_ball, log_covering_number_sparse, extendByEquiv_norm, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      · `adjoint_eigen_norm_sq` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:850`
    · `coord_bound_of_eigen` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:881`
      ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 27: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
      · `exists_grid_close_endpoint` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:975`
      · `norm_le_of_axis_abs_bound` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:1045`
      · `orthonormalBasis_repr_norm_sub` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:960`
    · `grid_cover_of_tight_bound` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:1090`
  ★ `rkhsBall_empirical_logEntropy_le_of_gram_spectrum` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:1343`
★ `rkhsBall_empirical_dudley_le_of_gram_spectrum` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:1615` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ sampleOperator"]
  n2["◆ sampleGramOperator"]
  n3["◆ IsCover"]
  n4["◆ coveringNumber"]
  n5["◆ logEntropy"]
  n6["◆ dudleyEntropyIntegral"]
  n7["◆ FunctionClass"]
  n8["◆ rkhsBall"]
  n9["◆ l2NormSq"]
  n10["· euclidean_norm_sq"]
  n11["· euclidean_norm_eq"]
  n12["◆ bias"]
  n13["▣ DenseLayer"]
  n14["◆ apply"]
  n15["· adjoint_eigen_norm_sq"]
  n16["· coord_bound_of_eigen"]
  n17["◆ toEuclidean"]
  n18["· exists_grid_close_endpoint"]
  n19["· norm_le_of_axis_abs_bound"]
  n20["· orthonormalBasis_repr_norm_sub"]
  n21["· grid_cover_of_tight_bound"]
  n22["★ rkhsBall_empirical_logEntropy_le_of_gram_spectrum"]
  n23["★ rkhsBall_empirical_dudley_le_of_gram_spectrum"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n5 --> n4
  n6 --> n5
  n8 --> n0
  n8 --> n7
  n10 --> n9
  n11 --> n9
  n11 --> n10
  n13 --> n12
  n14 --> n13
  n14 --> n12
  n15 --> n0
  n15 --> n2
  n15 --> n1
  n16 --> n0
  n16 --> n2
  n16 --> n1
  n16 --> n15
  n19 --> n9
  n19 --> n11
  n20 --> n17
  n21 --> n0
  n21 --> n2
  n21 --> n1
  n21 --> n17
  n21 --> n15
  n21 --> n14
  n21 --> n18
  n21 --> n19
  n21 --> n20
  n22 --> n0
  n22 --> n2
  n22 --> n5
  n22 --> n8
  n22 --> n1
  n22 --> n9
  n22 --> n11
  n22 --> n14
  n22 --> n16
  n22 --> n21
  n22 --> n3
  n22 --> n4
  n23 --> n0
  n23 --> n2
  n23 --> n6
  n23 --> n8
  n23 --> n5
  n23 --> n22
  class n23 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
