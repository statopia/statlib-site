# Proof narrative — empirical_localized_rademacher_le_gram_spectrum

Root: **empirical_localized_rademacher_le_gram_spectrum** (theorem) `Statlib/Nonparametric/Spectral/EmpiricalLocalizedRademacher.lean:14` · topic `Nonparametric`
Closure: 17 declarations across 9 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 129: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `sampleOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:370`  _(also used by 11: gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, sampleCovarianceOperator, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
  ◆ `rkhsBall` — def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:24`  _(also used by 20: rkhsBall_uniform_bound, rkhsBall_lipschitz, rkhsBall_kernelMetric_lipschitz, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 6: col_energy_eq_off_energy, hermitian_rayleigh_le_of_support_eigen_le, hermitian_rayleigh_gt_of_support_eigen_gt, …)_
  ◆ `sampleGramOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:379`  _(also used by 9: gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, sampleGramOperator_apply, …)_
  ★ `rkhsBall_sample_image_eq_ellipsoid` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:496`  _(also used by 1: gaussian_krr_empirical_prediction_risk)_
  · `localized_cs_finset` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:221`  _(also used by 2: localized_rademacher_cs, tsum_mul_sq_le)_
  · `finset_avg_sqrt_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:638`  _(also used by 1: empiricalRademacherComplexity_le_sqrt_spectral)_
    ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 38: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
      · `sum_prod_bool` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:50`
    · `rademacher_sign_sum_mul` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:55`
  · `rademacher_sum_sq_mean` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:96`  _(also used by 2: rademacher_weighted_second_moment_eq, tsum_rademacher_weighted_second_moment)_
★ `empirical_localized_rademacher_le_gram_spectrum` — theorem · `Statlib/Nonparametric/Spectral/EmpiricalLocalizedRademacher.lean:14` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ sampleOperator"]
  n2["◆ FunctionClass"]
  n3["◆ rkhsBall"]
  n4["◆ bias"]
  n5["▣ DenseLayer"]
  n6["◆ apply"]
  n7["· orthonormalBasis_norm_sq_eq_sum_repr_sq"]
  n8["◆ sampleGramOperator"]
  n9["★ rkhsBall_sample_image_eq_ellipsoid"]
  n10["· localized_cs_finset"]
  n11["· finset_avg_sqrt_le"]
  n12["◆ rademacherSign"]
  n13["· sum_prod_bool"]
  n14["· rademacher_sign_sum_mul"]
  n15["· rademacher_sum_sq_mean"]
  n16["★ empirical_localized_rademacher_le_gram_spectrum"]
  n1 --> n0
  n3 --> n0
  n3 --> n2
  n5 --> n4
  n6 --> n5
  n6 --> n4
  n8 --> n0
  n8 --> n1
  n9 --> n0
  n9 --> n8
  n9 --> n1
  n9 --> n6
  n14 --> n12
  n14 --> n13
  n15 --> n12
  n15 --> n14
  n16 --> n0
  n16 --> n1
  n16 --> n3
  n16 --> n6
  n16 --> n7
  n16 --> n9
  n16 --> n10
  n16 --> n8
  n16 --> n11
  n16 --> n15
  class n16 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
