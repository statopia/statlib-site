# Proof narrative — unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate

Root: **unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate** (theorem) `Statlib/Nonparametric/Approximation/Wavelet.lean:939` · topic `Nonparametric`
Closure: 32 declarations across 10 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
  ◆ `unitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:56`  _(also used by 8: exists_unit_cube_holder_density_hypercube, unit_cube_holder_density_minimax_lower_bound, unit_cube_holder_density_minimax_rate, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
  ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 29: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 9: holder_ball_class_approximation_error_self_le_zero, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_measurable_cover, exists_selector_indicator_sieve_holder_approximation_bound, …)_
    ◆ `integratedSquaredError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Risk.lean:60`  _(also used by 40: supNormBall_classApproximationError_self_le_zero, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 66: selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, selector_indicator_holder_sieve_approximation_error_le_of_net, …)_
  ◆ `sieveApproximationError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:42`  _(also used by 56: selector_indicator_holder_sieve_approximation_error_le_of_net, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_measurable_cover, exists_selector_indicator_sieve_holder_approximation_bound, …)_
  ◆ `unitCubeHaarSelectorSieve` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:65`
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 244: dyadic_piecewise_affine_hierarchical_decomposition, mixedCenteredDifference_le_of_memCubeHolder_step_13, mixedCenteredDifference_le_of_memCubeHolder_step_16, …)_
      ★ `unit_cube_grid_finite_measurable_cover` — theorem · `Statlib/Nonparametric/Approximation/Holder.lean:551`  _(also used by 1: unit_cube_selector_indicator_uniform_sieve_holder_approximation_grid_rate)_
    ★ `unit_cube_dyadic_grid_finite_measurable_cover_basis_rate` — theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:828`
    ◆ `selectorIndicatorSieve` — def · `Statlib/Nonparametric/Approximation/Sieve.lean:459`  _(also used by 10: selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, selector_indicator_holder_sieve_approximation_error_le_of_net, …)_
      ★ `finite_measurable_cover_exists_measurable_selector` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:379`  _(also used by 1: exists_selector_indicator_sieve_holder_approximation_bound_of_finite_measurable_cover)_
            ★ `integratedSquaredError_le_of_pointwise_bound` — theorem · `Statlib/Nonparametric/Approximation/Metric.lean:10`  _(also used by 11: holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, selector_indicator_holder_series_integrated_squared_error_bound, …)_
            ★ `sieve_approximation_error_le_of_coefficients` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:165`  _(also used by 1: orthonormal_series_projection_ise_eq_sieveApproximationError)_
            ★ `sieve_approximation_error_le_of_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:306`  _(also used by 3: selector_indicator_holder_sieve_approximation_error_le_of_net, unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate)_
            ★ `sieve_approximation_error_range_bddBelow` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:179`  _(also used by 3: orthonormal_series_projection_ise_eq_sieveApproximationError, unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate)_
            ★ `sieve_approximation_error_le_of_exists_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:327`
            ★ `uniform_sieve_approximation_error_bound_of_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:343`  _(also used by 3: exists_uniform_sieve_approximation_error_bound_of_pointwise_series_approximation, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series, wavelet_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series)_
            ★ `selector_indicator_basis_series_function_measurable` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:463`
            ★ `selector_indicator_sieve_series_function_measurable` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:480`
            ★ `selector_indicator_sieve_series_function_eq` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:486`  _(also used by 4: selector_indicator_holder_class_approximation_error_le_of_net, selector_indicator_holder_sieve_approximation_error_le_of_net, selector_indicator_basis_series_function_eq, …)_
            ★ `selector_indicator_holder_series_pointwise_approximation_bound` — theorem · `Statlib/Nonparametric/Approximation/Holder.lean:116`  _(also used by 1: selector_indicator_holder_series_integrated_squared_error_bound)_
          ★ `selector_indicator_uniform_sieve_holder_approximation_bound` — theorem · `Statlib/Nonparametric/Approximation/Holder.lean:271`
        ★ `exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net` — theorem · `Statlib/Nonparametric/Approximation/Holder.lean:299`  _(also used by 2: exists_selector_indicator_sieve_holder_approximation_bound_of_finite_measurable_cover, exists_selector_indicator_sieve_holder_approximation_bound)_
      ★ `exists_selector_indicator_sieve_uniform_holder_approximation_rate_of_cover` — theorem · `Statlib/Nonparametric/Approximation/Holder.lean:372`  _(also used by 1: selector_indicator_uniform_sieve_holder_approximation_rate_of_cover)_
    ★ `exists_selector_indicator_sieve_uniform_holder_approximation_rate_of_finite_measurable_cover` — theorem · `Statlib/Nonparametric/Approximation/Holder.lean:463`
  ★ `unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate` — theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:885`
★ `unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate` — theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:939` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ unitCubeSet"]
  n1["◆ unitCubeDomain"]
  n2["◆ FunctionClass"]
  n3["◆ IsHolderFunction"]
  n4["◆ holderBall"]
  n5["◆ integratedSquaredError"]
  n6["◆ seriesFunction"]
  n7["◆ sieveApproximationError"]
  n8["◆ unitCubeHaarSelectorSieve"]
  n9["◆ bias"]
  n10["▣ DenseLayer"]
  n11["◆ apply"]
  n12["★ unit_cube_grid_finite_measurable_cover"]
  n13["★ unit_cube_dyadic_grid_finite_measurable_cover_basis_rate"]
  n14["◆ selectorIndicatorSieve"]
  n15["★ finite_measurable_cover_exists_measurable_selector"]
  n16["★ integratedSquaredError_le_of_pointwise_bound"]
  n17["★ sieve_approximation_error_le_of_coefficients"]
  n18["★ sieve_approximation_error_le_of_pointwise_series_approximation"]
  n19["★ sieve_approximation_error_range_bddBelow"]
  n20["★ sieve_approximation_error_le_of_exists_pointwise_series_approximation"]
  n21["★ uniform_sieve_approximation_error_bound_of_pointwise_series_approximation"]
  n22["★ selector_indicator_basis_series_function_measurable"]
  n23["★ selector_indicator_sieve_series_function_measurable"]
  n24["★ selector_indicator_sieve_series_function_eq"]
  n25["★ selector_indicator_holder_series_pointwise_approximation_bound"]
  n26["★ selector_indicator_uniform_sieve_holder_approximation_bound"]
  n27["★ exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net"]
  n28["★ exists_selector_indicator_sieve_uniform_holder_approximation_rate_of_cover"]
  n29["★ exists_selector_indicator_sieve_uniform_holder_approximation_rate_of_finite_measurable_cover"]
  n30["★ unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate"]
  n31["★ unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate"]
  n1 --> n0
  n4 --> n2
  n4 --> n3
  n7 --> n5
  n7 --> n6
  n8 --> n1
  n10 --> n9
  n11 --> n10
  n11 --> n9
  n12 --> n11
  n13 --> n1
  n13 --> n12
  n16 --> n5
  n17 --> n5
  n17 --> n6
  n17 --> n7
  n18 --> n6
  n18 --> n5
  n18 --> n7
  n18 --> n16
  n18 --> n17
  n19 --> n5
  n19 --> n6
  n19 --> n11
  n20 --> n6
  n20 --> n7
  n20 --> n18
  n20 --> n19
  n21 --> n6
  n21 --> n7
  n21 --> n20
  n22 --> n6
  n22 --> n11
  n23 --> n6
  n23 --> n14
  n23 --> n22
  n24 --> n6
  n24 --> n14
  n25 --> n3
  n25 --> n6
  n25 --> n14
  n25 --> n24
  n26 --> n4
  n26 --> n7
  n26 --> n14
  n26 --> n21
  n26 --> n23
  n26 --> n25
  n27 --> n4
  n27 --> n7
  n27 --> n14
  n27 --> n26
  n28 --> n4
  n28 --> n7
  n28 --> n14
  n28 --> n27
  n29 --> n4
  n29 --> n7
  n29 --> n14
  n29 --> n15
  n29 --> n28
  n30 --> n1
  n30 --> n4
  n30 --> n7
  n30 --> n8
  n30 --> n13
  n30 --> n29
  n30 --> n14
  n31 --> n1
  n31 --> n4
  n31 --> n7
  n31 --> n8
  n31 --> n3
  n31 --> n30
  class n31 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
