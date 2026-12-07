# Proof narrative — wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate

Root: **wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate** (theorem) `Statlib/Nonparametric/Approximation/Wavelet.lean:424` · topic `Nonparametric`
Closure: 40 declarations across 10 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `WaveletSystem` — structure · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:16`  _(also used by 6: wavelet_sieve_holder_smooth_approximation_exact_basis_count_of_projection_certificate, waveletSieve_continuous_of_system, dyadicWaveletSystemOfBasis, …)_
  ◆ `IsMeasurableWaveletSystem` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:82`  _(also used by 4: wavelet_sieve_holder_smooth_approximation_exact_basis_count_of_projection_certificate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_error, …)_
        ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 23: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
        ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 29: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
        ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 11: isHolderSmoothFunction_taylor_remainder_bound_on_box, holderSmoothBall_taylor_remainder_bound_on_box, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, …)_
        ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
  ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 93: holderSmoothBall_taylor_remainder_bound_on_box, holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, …)_
    ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 61: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
  ◆ `waveletSieve` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:72`  _(also used by 12: wavelet_sieve_holder_smooth_approximation_exact_basis_count_of_projection_certificate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate, …)_
    ◆ `HasWaveletHolderSmoothProjectionRate` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:110`  _(also used by 3: dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, dyadic_wavelet_holder_smooth_approximation_bound_of_projection_rate, haar_wavelet_zero_order_holder_projection_rate_of_cell_selector)_
  ◆ `HasWaveletHolderSmoothUniformProjectionRate` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:124`  _(also used by 1: dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate)_
    ◆ `integratedSquaredError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Risk.lean:60`  _(also used by 40: supNormBall_classApproximationError_self_le_zero, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `sieveApproximationError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:42`  _(also used by 50: selector_indicator_holder_sieve_approximation_error_le_of_net, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
    ▣ `WaveletProjectionCertificate` — structure · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:133`  _(also used by 5: wavelet_sieve_holder_smooth_approximation_exact_basis_count_of_projection_certificate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, dyadic_wavelet_holder_smooth_approximation_bound_of_projection_certificate, …)_
      ◆ `IsWaveletHolderSmoothApproximationSieve` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:149`  _(also used by 2: dyadic_wavelet_holder_smooth_approximation_bound_of_projection_rate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_certificate)_
            ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
            ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
          ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 244: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
            ◆ `HasWaveletHolderSmoothPointwiseRate` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:96`
            ★ `integratedSquaredError_le_of_pointwise_bound` — theorem · `Statlib/Nonparametric/Approximation/Metric.lean:10`  _(also used by 11: holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, selector_indicator_holder_series_integrated_squared_error_bound, …)_
            ★ `sieve_approximation_error_le_of_coefficients` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:165`  _(also used by 1: orthonormal_series_projection_ise_eq_sieveApproximationError)_
            ★ `sieve_approximation_error_le_of_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:306`  _(also used by 3: selector_indicator_holder_sieve_approximation_error_le_of_net, unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate)_
            ★ `sieve_approximation_error_range_bddBelow` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:179`  _(also used by 3: orthonormal_series_projection_ise_eq_sieveApproximationError, unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate)_
            ★ `sieve_approximation_error_le_of_exists_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:327`
            ★ `uniform_sieve_approximation_error_bound_of_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:343`  _(also used by 3: selector_indicator_uniform_sieve_holder_approximation_bound, exists_uniform_sieve_approximation_error_bound_of_pointwise_series_approximation, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series)_
            ★ `wavelet_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:25`
            ★ `series_function_measurable_of_basis_measurable` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:156`  _(also used by 2: tensor_product_spline_sieve_series_function_measurable, unit_cube_holder_regression_minimax_rate)_
            ★ `waveletSieve_measurable_of_system` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:38`
            ★ `wavelet_sieve_series_function_measurable_of_system` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:14`
            ★ `wavelet_sieve_holder_smooth_approximation_bound_of_pointwise_approximation` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:45`
            ★ `wavelet_sieve_holder_smooth_approximation_bound_of_level_rate` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:68`
            ★ `wavelet_sieve_holder_smooth_approximation_bound_of_pointwise_rate` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:92`
            ★ `wavelet_sieve_holder_smooth_approximation_basis_count_rate` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:110`
            ★ `wavelet_sieve_holder_smooth_approximation_exact_basis_count` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:138`
          ★ `wavelet_sieve_holder_smooth_approximation_exact_basis_count_of_projection_rate` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:251`  _(also used by 1: wavelet_sieve_holder_smooth_approximation_exact_basis_count_of_projection_certificate)_
        ★ `wavelet_sieve_holder_smooth_approximation_bound_of_approximation_sieve` — private theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:301`  _(also used by 1: dyadic_wavelet_holder_smooth_approximation_bound_of_projection_rate)_
      ★ `wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_approximation_sieve` — theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:325`  _(also used by 1: dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_certificate)_
    ★ `wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_certificate` — theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:357`  _(also used by 2: dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_error)_
  ★ `wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate` — theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:395`
★ `wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate` — theorem · `Statlib/Nonparametric/Approximation/Wavelet.lean:424` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ WaveletSystem"]
  n1["◆ IsMeasurableWaveletSystem"]
  n2["◆ FunctionClass"]
  n3["◆ IsHolderFunction"]
  n4["◆ IsHolderSmoothFunction"]
  n5["◆ holderBall"]
  n6["◆ holderSmoothBall"]
  n7["◆ seriesFunction"]
  n8["◆ waveletSieve"]
  n9["◆ HasWaveletHolderSmoothProjectionRate"]
  n10["◆ HasWaveletHolderSmoothUniformProjectionRate"]
  n11["◆ integratedSquaredError"]
  n12["◆ sieveApproximationError"]
  n13["▣ WaveletProjectionCertificate"]
  n14["◆ IsWaveletHolderSmoothApproximationSieve"]
  n15["◆ bias"]
  n16["▣ DenseLayer"]
  n17["◆ apply"]
  n18["◆ HasWaveletHolderSmoothPointwiseRate"]
  n19["★ integratedSquaredError_le_of_pointwise_bound"]
  n20["★ sieve_approximation_error_le_of_coefficients"]
  n21["★ sieve_approximation_error_le_of_pointwise_series_approximation"]
  n22["★ sieve_approximation_error_range_bddBelow"]
  n23["★ sieve_approximation_error_le_of_exists_pointwise_series_approximation"]
  n24["★ uniform_sieve_approximation_error_bound_of_pointwise_series_approximation"]
  n25["★ wavelet_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series"]
  n26["★ series_function_measurable_of_basis_measurable"]
  n27["★ waveletSieve_measurable_of_system"]
  n28["★ wavelet_sieve_series_function_measurable_of_system"]
  n29["★ wavelet_sieve_holder_smooth_approximation_bound_of_pointwise_approximation"]
  n30["★ wavelet_sieve_holder_smooth_approximation_bound_of_level_rate"]
  n31["★ wavelet_sieve_holder_smooth_approximation_bound_of_pointwise_rate"]
  n32["★ wavelet_sieve_holder_smooth_approximation_basis_count_rate"]
  n33["★ wavelet_sieve_holder_smooth_approximation_exact_basis_count"]
  n34["★ wavelet_sieve_holder_smooth_approximation_exact_basis_count_of_projection_rate"]
  n35["★ wavelet_sieve_holder_smooth_approximation_bound_of_approximation_sieve"]
  n36["★ wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_approximation_sieve"]
  n37["★ wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_certificate"]
  n38["★ wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate"]
  n39["★ wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate"]
  n1 --> n0
  n4 --> n3
  n5 --> n2
  n5 --> n3
  n6 --> n2
  n6 --> n4
  n6 --> n3
  n6 --> n5
  n8 --> n0
  n9 --> n0
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n10 --> n0
  n10 --> n9
  n12 --> n11
  n12 --> n7
  n13 --> n0
  n13 --> n6
  n13 --> n7
  n13 --> n8
  n14 --> n0
  n14 --> n1
  n14 --> n9
  n16 --> n15
  n17 --> n16
  n17 --> n15
  n18 --> n0
  n18 --> n6
  n18 --> n7
  n18 --> n8
  n19 --> n11
  n20 --> n11
  n20 --> n7
  n20 --> n12
  n21 --> n7
  n21 --> n11
  n21 --> n12
  n21 --> n19
  n21 --> n20
  n22 --> n11
  n22 --> n7
  n22 --> n17
  n23 --> n7
  n23 --> n12
  n23 --> n21
  n23 --> n22
  n24 --> n7
  n24 --> n12
  n24 --> n23
  n25 --> n0
  n25 --> n6
  n25 --> n7
  n25 --> n8
  n25 --> n12
  n25 --> n24
  n26 --> n7
  n27 --> n0
  n27 --> n1
  n27 --> n8
  n28 --> n0
  n28 --> n1
  n28 --> n7
  n28 --> n8
  n28 --> n26
  n28 --> n27
  n29 --> n0
  n29 --> n1
  n29 --> n6
  n29 --> n7
  n29 --> n8
  n29 --> n12
  n29 --> n25
  n29 --> n28
  n30 --> n0
  n30 --> n1
  n30 --> n6
  n30 --> n7
  n30 --> n8
  n30 --> n12
  n30 --> n29
  n31 --> n0
  n31 --> n1
  n31 --> n6
  n31 --> n18
  n31 --> n12
  n31 --> n8
  n31 --> n30
  n32 --> n0
  n32 --> n1
  n32 --> n6
  n32 --> n18
  n32 --> n12
  n32 --> n8
  n32 --> n31
  n33 --> n0
  n33 --> n1
  n33 --> n6
  n33 --> n18
  n33 --> n12
  n33 --> n8
  n33 --> n17
  n33 --> n32
  n34 --> n0
  n34 --> n1
  n34 --> n6
  n34 --> n9
  n34 --> n12
  n34 --> n8
  n34 --> n33
  n35 --> n0
  n35 --> n14
  n35 --> n6
  n35 --> n12
  n35 --> n8
  n35 --> n17
  n35 --> n34
  n36 --> n0
  n36 --> n14
  n36 --> n6
  n36 --> n12
  n36 --> n8
  n36 --> n35
  n37 --> n0
  n37 --> n1
  n37 --> n13
  n37 --> n6
  n37 --> n12
  n37 --> n8
  n37 --> n7
  n37 --> n14
  n37 --> n36
  n38 --> n0
  n38 --> n1
  n38 --> n9
  n38 --> n6
  n38 --> n12
  n38 --> n8
  n38 --> n13
  n38 --> n37
  n39 --> n0
  n39 --> n1
  n39 --> n10
  n39 --> n6
  n39 --> n12
  n39 --> n8
  n39 --> n38
  class n39 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
