# Proof narrative — unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate

Root: **unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate** (theorem) `Statlib/Nonparametric/Approximation/Spline.lean:804` · topic `Nonparametric`
Closure: 59 declarations across 10 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
    ◆ `unitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:56`  _(also used by 11: unit_cube_dyadic_grid_finite_measurable_cover_basis_rate, unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate, unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate, …)_
  ◆ `splineUnitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/Spline.lean:170`  _(also used by 23: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 22: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 28: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 10: isHolderSmoothFunction_taylor_remainder_bound_on_box, holderSmoothBall_taylor_remainder_bound_on_box, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, …)_
      ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
    ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 106: holderSmoothBall_taylor_remainder_bound_on_box, holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, …)_
  ◆ `unitCubeTraceHolderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:177`  _(also used by 4: unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate_explicit, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate, unit_cube_bspline_high_order_holder_smooth_uniform_sieve_approximation_rate, …)_
    ◆ `integratedSquaredError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Risk.lean:60`  _(also used by 40: supNormBall_classApproximationError_self_le_zero, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 67: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
  ◆ `sieveApproximationError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:42`  _(also used by 62: selector_indicator_holder_sieve_approximation_error_le_of_net, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
    ▣ `TensorProductSplineSystem` — structure · `Statlib/Nonparametric/Vocabulary/Spline.lean:21`  _(also used by 19: tensor_product_spline_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_pointwise_approximation, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_resolution_rate, …)_
    ◆ `positiveDegreeCardinalBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:82`  _(also used by 9: positiveDegreeCardinalBSpline_continuous, positiveDegreeExtendedUniformBSpline_linearIndependent_on_Icc, positiveDegreeCardinalBSpline_marsdenIdentity, …)_
    ◆ `positiveDegreeUniformBSplineIntShift` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:113`  _(also used by 8: positiveDegreeUniformBSplineIntShift_continuous, positiveDegreeUniformBSplineIntShift_eq_zero_of_scaled_le_shift, positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled, …)_
      ◆ `positiveDegreeExtendedBSplineShift` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:120`  _(also used by 8: positiveDegreeExtendedUniformBSpline_continuous, positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, …)_
    ◆ `positiveDegreeExtendedUniformBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:126`  _(also used by 11: positiveDegreeExtendedUniformBSpline_continuous, positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, …)_
          ◆ `tensorProductGridEquiv` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:46`  _(also used by 8: unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim, unitCubeBSplineTensorDual_polynomialReproduction, unitCubeBSplineTensorDual_polynomialReproduction_degreeSucc, …)_
      ◆ `tensorProductGridIndex` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:52`  _(also used by 16: tensorProductLinearBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_eq_zero_of_exists_scaled_le_index, …)_
    ◆ `tensorProductPositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:133`  _(also used by 9: unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim, tensorProductPositiveDegreeExtendedBSplineBasis_continuous, tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo, …)_
    ◆ `unitCubePositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:187`  _(also used by 10: unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim, unitCubePositiveDegreeExtendedBSplineDual_polynomialEval_fin_linear, unitCubePositiveDegreeExtendedBSplineBasis_continuous, …)_
  ◆ `unitCubePositiveDegreeExtendedBSplineSystem` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:193`  _(also used by 22: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, …)_
  ◆ `tensorProductSplineSieve` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:158`  _(also used by 45: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, …)_
  ◆ `HasUnitCubePositiveDegreeExtendedBSplineTraceHolderSmoothProjectionRate` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:262`  _(also used by 3: unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate_explicit, unit_cube_bspline_holder_smooth_projection_rate, adaptive_dyadic_spline_gaussian_risk_rate)_
    ◆ `unitCubePositiveDegreeExtendedBSplineSupportNode` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:214`  _(also used by 3: unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability, unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
      ★ `splineUnitCubeDomain_dist_le_of_forall_coord_abs_sub_le` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2105`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
          ★ `positiveDegreeCardinalBSpline_eq_zero_of_nonpos` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:32`  _(also used by 3: positiveDegreeUniformBSpline_eq_zero_of_scaled_le_index, positiveDegreeUniformBSplineIntShift_eq_zero_of_scaled_le_shift, positiveDegreeCardinalBSpline_marsdenIdentity)_
        ★ `tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1165`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo)_
          ★ `positiveDegreeCardinalBSpline_eq_zero_of_ge_degree_plus_two` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:52`  _(also used by 3: positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeCardinalBSpline_marsdenIdentity)_
        ★ `tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1181`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo)_
      ★ `unitCubePositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2117`  _(also used by 2: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div, unitCubePositiveDegreeExtendedBSplineDual_exists_uniform_reproducing_degreeSucc_localStability)_
      ★ `abs_sub_unitInterval_clamp_left_div_le_of_scaled_mem_Ioo` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2048`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
    ★ `unitCubePositiveDegreeExtendedBSplineSystem_mesh_support_radius_degree_plus_two` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2198`  _(also used by 2: unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability)_
    ★ `partition_of_unity_series_pointwise_approximation_error_bound` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:29`  _(also used by 2: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, tensor_product_linear_bspline_holder_projection_rate_of_local_partition)_
            ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
            ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
      ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 244: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
            ★ `positiveDegreeCardinalBSpline_succ_eq_weighted_adjacent` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1228`  _(also used by 2: positiveDegreeCardinalBSpline_marsdenIdentity, positiveDegreeCardinalBSpline_ne_zero_of_pos)_
          ★ `positiveDegreeCardinalBSpline_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1937`  _(also used by 2: tensorProductPositiveDegreeBSplineBasis_nonneg, positiveDegreeCardinalBSpline_ne_zero_of_pos)_
        ★ `tensorProductPositiveDegreeExtendedBSplineBasis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2006`
      ★ `unitCubePositiveDegreeExtendedBSplineBasis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2146`
    ★ `unitCubePositiveDegreeExtendedBSplineSystem_basis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2247`  _(also used by 2: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability)_
          ★ `sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_prod_sum` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2016`
          ★ `sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1697`
        ★ `sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_one_of_mem_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2033`
      ★ `sum_unitCubePositiveDegreeExtendedBSplineBasis_eq_one` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2153`
    ★ `sum_unitCubePositiveDegreeExtendedBSplineSystem_basis_eq_one` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2256`  _(also used by 2: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability)_
  ★ `unit_cube_bspline_zero_order_holder_projection_rate_of_support_node` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:705`  _(also used by 2: unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate_explicit, unit_cube_bspline_holder_smooth_projection_rate)_
      ★ `series_function_measurable_of_basis_measurable` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:156`  _(also used by 2: wavelet_sieve_series_function_measurable_of_system, unit_cube_holder_regression_minimax_rate)_
        ★ `tensorProductSplineSieve_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1216`
      ★ `tensorProductSplineSieve_measurable` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1221`
    ★ `tensor_product_spline_sieve_series_function_measurable` — private theorem · `Statlib/Nonparametric/Approximation/Spline.lean:14`  _(also used by 2: unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_pointwise_approximation)_
      ★ `integratedSquaredError_le_of_pointwise_bound` — theorem · `Statlib/Nonparametric/Approximation/Metric.lean:10`  _(also used by 11: holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, selector_indicator_holder_series_integrated_squared_error_bound, …)_
      ★ `sieve_approximation_error_le_of_coefficients` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:165`  _(also used by 1: orthonormal_series_projection_ise_eq_sieveApproximationError)_
    ★ `sieve_approximation_error_le_of_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:306`  _(also used by 3: selector_indicator_holder_sieve_approximation_error_le_of_net, sieve_approximation_error_le_of_exists_pointwise_series_approximation, unit_cube_bspline_sieve_approximation_error_bound_of_local_error)_
    ★ `sieve_approximation_error_range_bddBelow` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:179`  _(also used by 3: orthonormal_series_projection_ise_eq_sieveApproximationError, sieve_approximation_error_le_of_exists_pointwise_series_approximation, unit_cube_bspline_sieve_approximation_error_bound_of_local_error)_
    ★ `unit_cube_bspline_basis_count_rate_factor_bound` — private theorem · `Statlib/Nonparametric/Approximation/Spline.lean:432`
  ★ `unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:604`  _(also used by 2: unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate_explicit, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate)_
★ `unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:804` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ unitCubeSet"]
  n1["◆ unitCubeDomain"]
  n2["◆ splineUnitCubeDomain"]
  n3["◆ FunctionClass"]
  n4["◆ IsHolderFunction"]
  n5["◆ IsHolderSmoothFunction"]
  n6["◆ holderBall"]
  n7["◆ holderSmoothBall"]
  n8["◆ unitCubeTraceHolderSmoothBall"]
  n9["◆ integratedSquaredError"]
  n10["◆ seriesFunction"]
  n11["◆ sieveApproximationError"]
  n12["▣ TensorProductSplineSystem"]
  n13["◆ positiveDegreeCardinalBSpline"]
  n14["◆ positiveDegreeUniformBSplineIntShift"]
  n15["◆ positiveDegreeExtendedBSplineShift"]
  n16["◆ positiveDegreeExtendedUniformBSpline"]
  n17["◆ tensorProductGridEquiv"]
  n18["◆ tensorProductGridIndex"]
  n19["◆ tensorProductPositiveDegreeExtendedBSplineBasis"]
  n20["◆ unitCubePositiveDegreeExtendedBSplineBasis"]
  n21["◆ unitCubePositiveDegreeExtendedBSplineSystem"]
  n22["◆ tensorProductSplineSieve"]
  n23["◆ HasUnitCubePositiveDegreeExtendedBSplineTraceHolderSmoothProjectionRate"]
  n24["◆ unitCubePositiveDegreeExtendedBSplineSupportNode"]
  n25["★ splineUnitCubeDomain_dist_le_of_forall_coord_abs_sub_le"]
  n26["★ positiveDegreeCardinalBSpline_eq_zero_of_nonpos"]
  n27["★ tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift"]
  n28["★ positiveDegreeCardinalBSpline_eq_zero_of_ge_degree_plus_two"]
  n29["★ tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled"]
  n30["★ unitCubePositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo"]
  n31["★ abs_sub_unitInterval_clamp_left_div_le_of_scaled_mem_Ioo"]
  n32["★ unitCubePositiveDegreeExtendedBSplineSystem_mesh_support_radius_degree_plus_two"]
  n33["★ partition_of_unity_series_pointwise_approximation_error_bound"]
  n34["◆ bias"]
  n35["▣ DenseLayer"]
  n36["◆ apply"]
  n37["★ positiveDegreeCardinalBSpline_succ_eq_weighted_adjacent"]
  n38["★ positiveDegreeCardinalBSpline_nonneg"]
  n39["★ tensorProductPositiveDegreeExtendedBSplineBasis_nonneg"]
  n40["★ unitCubePositiveDegreeExtendedBSplineBasis_nonneg"]
  n41["★ unitCubePositiveDegreeExtendedBSplineSystem_basis_nonneg"]
  n42["★ sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_prod_sum"]
  n43["★ sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc"]
  n44["★ sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_one_of_mem_Icc"]
  n45["★ sum_unitCubePositiveDegreeExtendedBSplineBasis_eq_one"]
  n46["★ sum_unitCubePositiveDegreeExtendedBSplineSystem_basis_eq_one"]
  n47["★ unit_cube_bspline_zero_order_holder_projection_rate_of_support_node"]
  n48["★ series_function_measurable_of_basis_measurable"]
  n49["★ tensorProductSplineSieve_continuous"]
  n50["★ tensorProductSplineSieve_measurable"]
  n51["★ tensor_product_spline_sieve_series_function_measurable"]
  n52["★ integratedSquaredError_le_of_pointwise_bound"]
  n53["★ sieve_approximation_error_le_of_coefficients"]
  n54["★ sieve_approximation_error_le_of_pointwise_series_approximation"]
  n55["★ sieve_approximation_error_range_bddBelow"]
  n56["★ unit_cube_bspline_basis_count_rate_factor_bound"]
  n57["★ unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate"]
  n58["★ unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate"]
  n1 --> n0
  n2 --> n1
  n5 --> n4
  n6 --> n3
  n6 --> n4
  n7 --> n3
  n7 --> n5
  n7 --> n4
  n7 --> n6
  n8 --> n3
  n8 --> n2
  n8 --> n7
  n11 --> n9
  n11 --> n10
  n14 --> n13
  n16 --> n14
  n16 --> n15
  n18 --> n17
  n19 --> n16
  n19 --> n18
  n20 --> n2
  n20 --> n19
  n21 --> n12
  n21 --> n2
  n21 --> n20
  n21 --> n19
  n21 --> n16
  n21 --> n14
  n21 --> n13
  n22 --> n12
  n23 --> n7
  n23 --> n21
  n23 --> n2
  n23 --> n10
  n23 --> n22
  n24 --> n21
  n24 --> n2
  n24 --> n15
  n24 --> n18
  n25 --> n2
  n26 --> n13
  n27 --> n15
  n27 --> n18
  n27 --> n19
  n27 --> n16
  n27 --> n14
  n27 --> n26
  n28 --> n13
  n29 --> n15
  n29 --> n18
  n29 --> n19
  n29 --> n16
  n29 --> n14
  n29 --> n28
  n30 --> n2
  n30 --> n20
  n30 --> n15
  n30 --> n18
  n30 --> n27
  n30 --> n29
  n32 --> n21
  n32 --> n2
  n32 --> n22
  n32 --> n24
  n32 --> n20
  n32 --> n25
  n32 --> n15
  n32 --> n18
  n32 --> n30
  n32 --> n31
  n33 --> n10
  n35 --> n34
  n36 --> n35
  n36 --> n34
  n37 --> n13
  n37 --> n26
  n37 --> n36
  n37 --> n28
  n38 --> n13
  n38 --> n26
  n38 --> n28
  n38 --> n37
  n39 --> n19
  n39 --> n16
  n39 --> n14
  n39 --> n38
  n40 --> n2
  n40 --> n20
  n40 --> n39
  n41 --> n21
  n41 --> n2
  n41 --> n22
  n41 --> n40
  n42 --> n19
  n42 --> n16
  n42 --> n17
  n42 --> n18
  n43 --> n16
  n43 --> n13
  n43 --> n14
  n43 --> n15
  n43 --> n26
  n43 --> n28
  n43 --> n37
  n44 --> n19
  n44 --> n42
  n44 --> n16
  n44 --> n43
  n45 --> n2
  n45 --> n20
  n45 --> n44
  n46 --> n2
  n46 --> n21
  n46 --> n22
  n46 --> n45
  n47 --> n23
  n47 --> n24
  n47 --> n4
  n47 --> n5
  n47 --> n21
  n47 --> n2
  n47 --> n22
  n47 --> n32
  n47 --> n33
  n47 --> n41
  n47 --> n46
  n48 --> n10
  n49 --> n12
  n49 --> n22
  n50 --> n12
  n50 --> n22
  n50 --> n49
  n51 --> n12
  n51 --> n10
  n51 --> n22
  n51 --> n48
  n51 --> n50
  n52 --> n9
  n53 --> n9
  n53 --> n10
  n53 --> n11
  n54 --> n10
  n54 --> n9
  n54 --> n11
  n54 --> n52
  n54 --> n53
  n55 --> n9
  n55 --> n10
  n55 --> n36
  n56 --> n21
  n56 --> n36
  n57 --> n2
  n57 --> n8
  n57 --> n23
  n57 --> n11
  n57 --> n21
  n57 --> n22
  n57 --> n10
  n57 --> n51
  n57 --> n54
  n57 --> n55
  n57 --> n56
  n58 --> n2
  n58 --> n8
  n58 --> n11
  n58 --> n21
  n58 --> n22
  n58 --> n23
  n58 --> n47
  n58 --> n57
  class n58 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
