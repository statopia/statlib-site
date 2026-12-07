# Proof narrative — orthonormal_series_projection_ise_eq_sieveApproximationError

Root: **orthonormal_series_projection_ise_eq_sieveApproximationError** (theorem) `Statlib/Nonparametric/Approximation/OrthogonalSieve.lean:14` · topic `Nonparametric`
Closure: 15 declarations across 9 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `integratedSquaredError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Risk.lean:60`  _(also used by 40: supNormBall_classApproximationError_self_le_zero, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 72: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
  ◆ `sieveApproximationError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:42`  _(also used by 64: selector_indicator_holder_sieve_approximation_error_le_of_net, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 5: kernel_density_l1_error_concentration, tendsto_semicircle_of_moments, klDiv_conditional_pi_chain_step_3, …)_
  ★ `integratedSquaredError_eq_norm_toLp_sub_sq` — theorem · `Statlib/Nonparametric/Risk/L2Bridge.lean:11`  _(also used by 5: unit_cube_holder_density_minimax_lower_bound, unit_cube_holder_density_minimax_rate, bernoulli_holder_regression_minimax_lower_bound, …)_
      ★ `finite_orthonormal_norm_sq` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:10`
    ★ `finite_orthonormal_error_decomposition` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:31`
    ★ `coordinate_errors_integrable` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:75`
  ★ `orthonormal_series_expected_squared_error` — theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:94`  _(also used by 2: unit_cube_holder_regression_minimax_rate, orthogonal_series_density_risk_le)_
  ★ `sieve_approximation_error_le_of_coefficients` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:165`  _(also used by 1: sieve_approximation_error_le_of_pointwise_series_approximation)_
  ★ `sieve_approximation_error_range_bddBelow` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:179`  _(also used by 3: sieve_approximation_error_le_of_exists_pointwise_series_approximation, unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate)_
★ `orthonormal_series_projection_ise_eq_sieveApproximationError` — theorem · `Statlib/Nonparametric/Approximation/OrthogonalSieve.lean:14` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ integratedSquaredError"]
  n1["◆ seriesFunction"]
  n2["◆ sieveApproximationError"]
  n3["◆ bias"]
  n4["▣ DenseLayer"]
  n5["◆ apply"]
  n6["· integral_eq_lintegral_toReal_of_nonneg"]
  n7["★ integratedSquaredError_eq_norm_toLp_sub_sq"]
  n8["★ finite_orthonormal_norm_sq"]
  n9["★ finite_orthonormal_error_decomposition"]
  n10["★ coordinate_errors_integrable"]
  n11["★ orthonormal_series_expected_squared_error"]
  n12["★ sieve_approximation_error_le_of_coefficients"]
  n13["★ sieve_approximation_error_range_bddBelow"]
  n14["★ orthonormal_series_projection_ise_eq_sieveApproximationError"]
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n5 --> n4
  n5 --> n3
  n7 --> n0
  n7 --> n5
  n7 --> n6
  n9 --> n8
  n11 --> n9
  n11 --> n10
  n12 --> n0
  n12 --> n1
  n12 --> n2
  n13 --> n0
  n13 --> n1
  n13 --> n5
  n14 --> n0
  n14 --> n1
  n14 --> n2
  n14 --> n7
  n14 --> n11
  n14 --> n12
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
