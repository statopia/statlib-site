# Proof narrative — unit_cube_bspline_zero_order_holder_uniform_sieve_approximation_rate

Root: **unit_cube_bspline_zero_order_holder_uniform_sieve_approximation_rate** (theorem) `Statlib/Nonparametric/Approximation/Spline.lean:226` · topic `Nonparametric`
Closure: 55 declarations across 10 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
    ◆ `unitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:56`  _(also used by 11: unit_cube_dyadic_grid_finite_measurable_cover_basis_rate, unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate, unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate, …)_
  ◆ `splineUnitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/Spline.lean:170`  _(also used by 24: unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 31: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 12: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
    ◆ `integratedSquaredError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Risk.lean:60`  _(also used by 40: supNormBall_classApproximationError_self_le_zero, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 67: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
  ◆ `sieveApproximationError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:42`  _(also used by 60: selector_indicator_holder_sieve_approximation_error_le_of_net, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
    ▣ `TensorProductSplineSystem` — structure · `Statlib/Nonparametric/Vocabulary/Spline.lean:21`  _(also used by 19: tensor_product_spline_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_pointwise_approximation, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_resolution_rate, …)_
    ◆ `positiveDegreeCardinalBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:82`  _(also used by 9: positiveDegreeCardinalBSpline_continuous, positiveDegreeExtendedUniformBSpline_linearIndependent_on_Icc, positiveDegreeCardinalBSpline_marsdenIdentity, …)_
    ◆ `positiveDegreeUniformBSplineIntShift` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:113`  _(also used by 8: positiveDegreeUniformBSplineIntShift_continuous, positiveDegreeUniformBSplineIntShift_eq_zero_of_scaled_le_shift, positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled, …)_
      ◆ `positiveDegreeExtendedBSplineShift` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:120`  _(also used by 8: positiveDegreeExtendedUniformBSpline_continuous, positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, …)_
    ◆ `positiveDegreeExtendedUniformBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:126`  _(also used by 11: positiveDegreeExtendedUniformBSpline_continuous, positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, …)_
          ◆ `tensorProductGridEquiv` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:46`  _(also used by 8: unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim, unitCubeBSplineTensorDual_polynomialReproduction, unitCubeBSplineTensorDual_polynomialReproduction_degreeSucc, …)_
      ◆ `tensorProductGridIndex` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:52`  _(also used by 16: tensorProductLinearBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_eq_zero_of_exists_scaled_le_index, …)_
    ◆ `tensorProductPositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:133`  _(also used by 9: unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim, tensorProductPositiveDegreeExtendedBSplineBasis_continuous, tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo, …)_
    ◆ `unitCubePositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:187`  _(also used by 10: unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim, unitCubePositiveDegreeExtendedBSplineDual_polynomialEval_fin_linear, unitCubePositiveDegreeExtendedBSplineBasis_continuous, …)_
  ◆ `unitCubePositiveDegreeExtendedBSplineSystem` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:193`  _(also used by 23: unit_cube_bspline_basis_count_rate_factor_bound, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, …)_
  ◆ `tensorProductSplineSieve` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:158`  _(also used by 45: unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, unit_cube_bspline_trace_zero_order_holder_uniform_sieve_approximation_rate, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 244: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
        ★ `partition_of_unity_series_pointwise_approximation_error_bound` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:29`  _(also used by 2: unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, tensor_product_linear_bspline_holder_projection_rate_of_local_partition)_
          ★ `positiveDegreeCardinalBSpline_eq_zero_of_nonpos` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:32`  _(also used by 3: positiveDegreeUniformBSpline_eq_zero_of_scaled_le_index, positiveDegreeUniformBSplineIntShift_eq_zero_of_scaled_le_shift, positiveDegreeCardinalBSpline_marsdenIdentity)_
          ★ `positiveDegreeCardinalBSpline_eq_zero_of_ge_degree_plus_two` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:52`  _(also used by 3: positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled, positiveDegreeCardinalBSpline_marsdenIdentity)_
            ★ `positiveDegreeCardinalBSpline_succ_eq_weighted_adjacent` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1228`  _(also used by 2: positiveDegreeCardinalBSpline_marsdenIdentity, positiveDegreeCardinalBSpline_ne_zero_of_pos)_
            ★ `positiveDegreeCardinalBSpline_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1937`  _(also used by 2: tensorProductPositiveDegreeBSplineBasis_nonneg, positiveDegreeCardinalBSpline_ne_zero_of_pos)_
            ★ `tensorProductPositiveDegreeExtendedBSplineBasis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2006`
          ★ `unitCubePositiveDegreeExtendedBSplineBasis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2146`
        ★ `unitCubePositiveDegreeExtendedBSplineSystem_basis_nonneg` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2247`  _(also used by 2: unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability)_
            ★ `sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_prod_sum` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2016`
            ★ `sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1697`
            ★ `sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_one_of_mem_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2033`
          ★ `sum_unitCubePositiveDegreeExtendedBSplineBasis_eq_one` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2153`
        ★ `sum_unitCubePositiveDegreeExtendedBSplineSystem_basis_eq_one` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2256`  _(also used by 2: unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability)_
          ★ `integratedSquaredError_le_of_pointwise_bound` — theorem · `Statlib/Nonparametric/Approximation/Metric.lean:10`  _(also used by 11: holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, selector_indicator_holder_series_integrated_squared_error_bound, …)_
          ★ `sieve_approximation_error_le_of_coefficients` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:165`  _(also used by 1: orthonormal_series_projection_ise_eq_sieveApproximationError)_
        ★ `sieve_approximation_error_le_of_pointwise_series_approximation` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:306`  _(also used by 3: selector_indicator_holder_sieve_approximation_error_le_of_net, sieve_approximation_error_le_of_exists_pointwise_series_approximation, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate)_
        ★ `sieve_approximation_error_range_bddBelow` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:179`  _(also used by 3: orthonormal_series_projection_ise_eq_sieveApproximationError, sieve_approximation_error_le_of_exists_pointwise_series_approximation, unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate)_
      ★ `unit_cube_bspline_sieve_approximation_error_bound_of_local_error` — private theorem · `Statlib/Nonparametric/Approximation/Spline.lean:28`
    ★ `unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error` — private theorem · `Statlib/Nonparametric/Approximation/Spline.lean:86`
    ◆ `unitCubePositiveDegreeExtendedBSplineSupportNode` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:214`  _(also used by 3: unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability, unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
      ★ `series_function_measurable_of_basis_measurable` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:156`  _(also used by 2: wavelet_sieve_series_function_measurable_of_system, unit_cube_holder_regression_minimax_rate)_
        ★ `tensorProductSplineSieve_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1216`
      ★ `tensorProductSplineSieve_measurable` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1221`
    ★ `tensor_product_spline_sieve_series_function_measurable` — private theorem · `Statlib/Nonparametric/Approximation/Spline.lean:14`  _(also used by 2: unit_cube_bspline_trace_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_pointwise_approximation)_
      ★ `splineUnitCubeDomain_dist_le_of_forall_coord_abs_sub_le` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2105`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
        ★ `tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1165`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo)_
        ★ `tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1181`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo)_
      ★ `unitCubePositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2117`  _(also used by 2: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div, unitCubePositiveDegreeExtendedBSplineDual_exists_uniform_reproducing_degreeSucc_localStability)_
      ★ `abs_sub_unitInterval_clamp_left_div_le_of_scaled_mem_Ioo` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2048`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineSystem_support_radius_degree_plus_two_div)_
    ★ `unitCubePositiveDegreeExtendedBSplineSystem_mesh_support_radius_degree_plus_two` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2198`  _(also used by 2: unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, unit_cube_bspline_quasi_interpolant_certificate_of_taylor_stability)_
  ★ `unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate` — private theorem · `Statlib/Nonparametric/Approximation/Spline.lean:125`
★ `unit_cube_bspline_zero_order_holder_uniform_sieve_approximation_rate` — theorem · `Statlib/Nonparametric/Approximation/Spline.lean:226` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ unitCubeSet"]
  n1["◆ unitCubeDomain"]
  n2["◆ splineUnitCubeDomain"]
  n3["◆ FunctionClass"]
  n4["◆ IsHolderFunction"]
  n5["◆ holderBall"]
  n6["◆ integratedSquaredError"]
  n7["◆ seriesFunction"]
  n8["◆ sieveApproximationError"]
  n9["▣ TensorProductSplineSystem"]
  n10["◆ positiveDegreeCardinalBSpline"]
  n11["◆ positiveDegreeUniformBSplineIntShift"]
  n12["◆ positiveDegreeExtendedBSplineShift"]
  n13["◆ positiveDegreeExtendedUniformBSpline"]
  n14["◆ tensorProductGridEquiv"]
  n15["◆ tensorProductGridIndex"]
  n16["◆ tensorProductPositiveDegreeExtendedBSplineBasis"]
  n17["◆ unitCubePositiveDegreeExtendedBSplineBasis"]
  n18["◆ unitCubePositiveDegreeExtendedBSplineSystem"]
  n19["◆ tensorProductSplineSieve"]
  n20["◆ bias"]
  n21["▣ DenseLayer"]
  n22["◆ apply"]
  n23["★ partition_of_unity_series_pointwise_approximation_error_bound"]
  n24["★ positiveDegreeCardinalBSpline_eq_zero_of_nonpos"]
  n25["★ positiveDegreeCardinalBSpline_eq_zero_of_ge_degree_plus_two"]
  n26["★ positiveDegreeCardinalBSpline_succ_eq_weighted_adjacent"]
  n27["★ positiveDegreeCardinalBSpline_nonneg"]
  n28["★ tensorProductPositiveDegreeExtendedBSplineBasis_nonneg"]
  n29["★ unitCubePositiveDegreeExtendedBSplineBasis_nonneg"]
  n30["★ unitCubePositiveDegreeExtendedBSplineSystem_basis_nonneg"]
  n31["★ sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_prod_sum"]
  n32["★ sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc"]
  n33["★ sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_one_of_mem_Icc"]
  n34["★ sum_unitCubePositiveDegreeExtendedBSplineBasis_eq_one"]
  n35["★ sum_unitCubePositiveDegreeExtendedBSplineSystem_basis_eq_one"]
  n36["★ integratedSquaredError_le_of_pointwise_bound"]
  n37["★ sieve_approximation_error_le_of_coefficients"]
  n38["★ sieve_approximation_error_le_of_pointwise_series_approximation"]
  n39["★ sieve_approximation_error_range_bddBelow"]
  n40["★ unit_cube_bspline_sieve_approximation_error_bound_of_local_error"]
  n41["★ unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error"]
  n42["◆ unitCubePositiveDegreeExtendedBSplineSupportNode"]
  n43["★ series_function_measurable_of_basis_measurable"]
  n44["★ tensorProductSplineSieve_continuous"]
  n45["★ tensorProductSplineSieve_measurable"]
  n46["★ tensor_product_spline_sieve_series_function_measurable"]
  n47["★ splineUnitCubeDomain_dist_le_of_forall_coord_abs_sub_le"]
  n48["★ tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift"]
  n49["★ tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled"]
  n50["★ unitCubePositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo"]
  n51["★ abs_sub_unitInterval_clamp_left_div_le_of_scaled_mem_Ioo"]
  n52["★ unitCubePositiveDegreeExtendedBSplineSystem_mesh_support_radius_degree_plus_two"]
  n53["★ unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate"]
  n54["★ unit_cube_bspline_zero_order_holder_uniform_sieve_approximation_rate"]
  n1 --> n0
  n2 --> n1
  n5 --> n3
  n5 --> n4
  n8 --> n6
  n8 --> n7
  n11 --> n10
  n13 --> n11
  n13 --> n12
  n15 --> n14
  n16 --> n13
  n16 --> n15
  n17 --> n2
  n17 --> n16
  n18 --> n9
  n18 --> n2
  n18 --> n17
  n18 --> n16
  n18 --> n13
  n18 --> n11
  n18 --> n10
  n19 --> n9
  n21 --> n20
  n22 --> n21
  n22 --> n20
  n23 --> n7
  n24 --> n10
  n25 --> n10
  n26 --> n10
  n26 --> n24
  n26 --> n22
  n26 --> n25
  n27 --> n10
  n27 --> n24
  n27 --> n25
  n27 --> n26
  n28 --> n16
  n28 --> n13
  n28 --> n11
  n28 --> n27
  n29 --> n2
  n29 --> n17
  n29 --> n28
  n30 --> n18
  n30 --> n2
  n30 --> n19
  n30 --> n29
  n31 --> n16
  n31 --> n13
  n31 --> n14
  n31 --> n15
  n32 --> n13
  n32 --> n10
  n32 --> n11
  n32 --> n12
  n32 --> n24
  n32 --> n25
  n32 --> n26
  n33 --> n16
  n33 --> n31
  n33 --> n13
  n33 --> n32
  n34 --> n2
  n34 --> n17
  n34 --> n33
  n35 --> n2
  n35 --> n18
  n35 --> n19
  n35 --> n34
  n36 --> n6
  n37 --> n6
  n37 --> n7
  n37 --> n8
  n38 --> n7
  n38 --> n6
  n38 --> n8
  n38 --> n36
  n38 --> n37
  n39 --> n6
  n39 --> n7
  n39 --> n22
  n40 --> n2
  n40 --> n18
  n40 --> n7
  n40 --> n19
  n40 --> n8
  n40 --> n23
  n40 --> n30
  n40 --> n35
  n40 --> n38
  n40 --> n39
  n41 --> n2
  n41 --> n5
  n41 --> n18
  n41 --> n7
  n41 --> n19
  n41 --> n8
  n41 --> n40
  n42 --> n18
  n42 --> n2
  n42 --> n12
  n42 --> n15
  n43 --> n7
  n44 --> n9
  n44 --> n19
  n45 --> n9
  n45 --> n19
  n45 --> n44
  n46 --> n9
  n46 --> n7
  n46 --> n19
  n46 --> n43
  n46 --> n45
  n47 --> n2
  n48 --> n12
  n48 --> n15
  n48 --> n16
  n48 --> n13
  n48 --> n11
  n48 --> n24
  n49 --> n12
  n49 --> n15
  n49 --> n16
  n49 --> n13
  n49 --> n11
  n49 --> n25
  n50 --> n2
  n50 --> n17
  n50 --> n12
  n50 --> n15
  n50 --> n48
  n50 --> n49
  n52 --> n18
  n52 --> n2
  n52 --> n19
  n52 --> n42
  n52 --> n17
  n52 --> n47
  n52 --> n12
  n52 --> n15
  n52 --> n50
  n52 --> n51
  n53 --> n2
  n53 --> n5
  n53 --> n8
  n53 --> n18
  n53 --> n19
  n53 --> n41
  n53 --> n42
  n53 --> n46
  n53 --> n52
  n54 --> n2
  n54 --> n5
  n54 --> n8
  n54 --> n18
  n54 --> n19
  n54 --> n22
  n54 --> n53
  class n54 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
