# Proof narrative — holderSmoothBall_unitCube_LW2_rate_from_scalar_budget_and_geometry

Root: **holderSmoothBall_unitCube_LW2_rate_from_scalar_budget_and_geometry** (theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:27268` · topic `Nonparametric`
Closure: 57 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `centeredMonomialFixedWidthBound` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:115`  _(also used by 1: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit)_
  ◆ `finiteCenteredMonomialPolynomialFixedWidthBound` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:124`  _(also used by 13: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget, finite_holderSmooth_local_table_reluNetworkClass_fixed_width_active_cell_error_and_domain_output_bound_from_mul_gadget, …)_
  ◆ `centeredMonomialFixedWidthApproxError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:94`  _(also used by 11: exists_centeredMonomialFixedWidthApproxError_unit_radius_sigma_sum_le, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit, exists_centeredMonomialFixedWidthApproxError_unit_radius_sigma_sum_quadratic_bound, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 137: unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ◆ `axisAlignedBoxIndicatorRamp` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:254`  _(also used by 4: exists_reluNetworkClass_holderSmooth_unitCube_box_selector_from_local_table_and_mul_gadget, holderSmoothBall_unitCube_LW2_rate_from_universal_box_selector_budget_schedule, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 120: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 22: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 28: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 9: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, fixedDirectionalDerivative_isHolderSmooth, fixedDirectionalDerivative_taylor_remainder_bound_on_box, …)_
    ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
  ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 98: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 99: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 28: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 68: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 135: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 117: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 85: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `squareReLUHingeInterpolant` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:270`  _(also used by 3: unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, intervalSquareReLUHingeInterpolant)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 36: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 50: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 49: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
          ◆ `squareSecantInterpolant` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:260`
          ◆ `squareCellInterpolant` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:265`
        ★ `squareReLUHingeInterpolant_error_le_of_mem_cell` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:352`
      ★ `squareReLUHingeInterpolant_error_le_of_mem_unitInterval` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:525`  _(also used by 2: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx)_
    ★ `exists_reluNetworkClass_unitInterval_square_fixed_width_depth_rate` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:14074`
    ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 48: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ★ `exists_fullyConnectedReLUNet_finite_linear_combination_same_depth_approx` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:6779`
      ★ `finite_linear_combination_same_depth_reluNetworkClass_approximation_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:7999`  _(also used by 1: finite_axisAligned_tent_weighted_local_reluNetworkClass_global_error_bound)_
    ★ `finite_linear_combination_reluNetworkClass_approximation_bound_from_class_members` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:8611`  _(also used by 3: exists_reluNetworkClass_holderSmooth_axisAligned_tent_partition_approximation_on_domain_bound, exists_reluNetworkClass_axisAligned_tent_partition_approximation_from_bounded_local_table_on_domain, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit)_
  ★ `exists_reluNetworkClass_mul_fixed_width_depth_rate_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:15844`  _(also used by 2: holderSmoothBall_unitCube_LW2_rate_from_universal_box_selector_budget_schedule, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule)_
  ★ `exists_unitCube_two_scale_box_selector_budget_schedule_from_geometry_and_scalar_budgets` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:26952`
        ★ `exists_reluNetworkClass_product_two_fixed_width_from_mul_gadget_depth_sum_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:16756`  _(also used by 4: exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_depth_rate_from_mul_gadget, finite_axisAligned_tent_weighted_local_products_fixed_width_depth_sum_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_rate, …)_
          ★ `exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget_explicit` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22948`  _(also used by 1: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit)_
        ★ `exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:23313`
      ★ `exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_uniform_coeff_bound_from_mul_gadget` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:23806`  _(also used by 2: finite_holderSmooth_local_table_reluNetworkClass_fixed_width_active_cell_error_and_domain_output_bound_from_mul_gadget, finite_decoded_local_table_reluNetworkClass_fixed_width_domain_output_bound_from_mul_gadget)_
            ★ `isHolderSmoothFunction_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:2867`  _(also used by 1: fixedDirectionalDerivative_taylor_remainder_bound_on_box)_
      ★ `holderSmoothBall_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:3063`  _(also used by 3: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_and_domain_output_bound)_
      ★ `taylor_polynomial_as_finite_centered_coordinate_polynomial` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4667`  _(also used by 5: exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_depth_bound, …)_
          ★ `holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4804`  _(also used by 9: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, exists_reluNetworkClass_holderSmooth_local_approx_on_centered_box_with_symbolic_budget, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_bound, …)_
            · `succAbove_predAbove_zero` — private lemma · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:11646`
          · `iteratedFDeriv_perm_symm` — private lemma · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:11652`
        ★ `holderSmoothBall_taylor_coefficients_admit_uniform_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:12100`  _(also used by 1: holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
      ★ `holderSmoothBall_unitCube_taylor_coefficients_admit_uniform_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:12783`  _(also used by 4: exists_reluNetworkClass_holderSmoothBall_unitCube_uniform_architecture, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, holderSmoothBall_unitCube_ReLUApprox_LW2_rate_from_exact_component_schedule_family, …)_
        ★ `axisAlignedBoxIndicatorRamp_reluNetworkClass_and_exact_on_margin` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24958`
      ★ `finite_axisAlignedBoxIndicatorRamp_local_products_fixed_width_depth_sum_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:25687`  _(also used by 2: exists_reluNetworkClass_holderSmooth_unitCube_box_selector_from_local_table_and_mul_gadget, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule)_
          ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20624`  _(also used by 2: exists_reluApproxBoxGateScanNet, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
        ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22617`  _(also used by 9: finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, twoScale_decoded_taylor_blockwise_serial_global_error_bound, reluApprox_serial_stateBlock_hstate_from_block_errors, …)_
      ★ `finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:25936`  _(also used by 2: exists_reluNetworkClass_holderSmooth_unitCube_box_selector_from_local_table_and_mul_gadget, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule)_
    ★ `exists_block_schedule_from_box_selector_budget_schedule` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:26389`
        ★ `holderSmoothBall_unitCube_LW2_rate_from_depth_width_scale_rate` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20525`
      ★ `holderSmoothBall_unitCube_LW2_rate_from_fixed_width_M_rate` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22886`  _(also used by 2: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, holderSmoothBall_unitCube_ReLUApprox_LW2_rate_from_state_block)_
    ★ `holder_smooth_ball_unit_cube_lw2_rate_from_block_schedule` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:26231`
  ★ `holderSmoothBall_unitCube_LW2_rate_from_box_selector_budget_schedule` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:26821`  _(also used by 1: holderSmoothBall_unitCube_LW2_rate_from_universal_box_selector_budget_schedule)_
★ `holderSmoothBall_unitCube_LW2_rate_from_scalar_budget_and_geometry` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:27268` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ centeredMonomialFixedWidthBound"]
  n1["◆ finiteCenteredMonomialPolynomialFixedWidthBound"]
  n2["◆ centeredMonomialFixedWidthApproxError"]
  n3["◆ relu"]
  n4["◆ axisAlignedBoxIndicatorRamp"]
  n5["◆ fullyConnectedReLUParameterCount"]
  n6["◆ FunctionClass"]
  n7["◆ IsHolderFunction"]
  n8["◆ IsHolderSmoothFunction"]
  n9["◆ holderBall"]
  n10["◆ holderSmoothBall"]
  n11["◆ bias"]
  n12["▣ DenseLayer"]
  n13["◆ parameterCount"]
  n14["▣ FullyConnectedReLUNet"]
  n15["▣ OneHiddenReLUNet"]
  n16["◆ apply"]
  n17["◆ realize"]
  n18["◆ reluNetworkClass"]
  n19["◆ squareReLUHingeInterpolant"]
  n20["◆ reluVec"]
  n21["◆ reluApply"]
  n22["◆ hiddenState"]
  n23["◆ squareSecantInterpolant"]
  n24["◆ squareCellInterpolant"]
  n25["★ squareReLUHingeInterpolant_error_le_of_mem_cell"]
  n26["★ squareReLUHingeInterpolant_error_le_of_mem_unitInterval"]
  n27["★ exists_reluNetworkClass_unitInterval_square_fixed_width_depth_rate"]
  n28["◆ finiteLinearCombination"]
  n29["★ exists_fullyConnectedReLUNet_finite_linear_combination_same_depth_approx"]
  n30["★ finite_linear_combination_same_depth_reluNetworkClass_approximation_bound"]
  n31["★ finite_linear_combination_reluNetworkClass_approximation_bound_from_class_members"]
  n32["★ exists_reluNetworkClass_mul_fixed_width_depth_rate_on_box"]
  n33["★ exists_unitCube_two_scale_box_selector_budget_schedule_from_geometry_and_scalar_budgets"]
  n34["★ exists_reluNetworkClass_product_two_fixed_width_from_mul_gadget_depth_sum_bound"]
  n35["★ exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget_explicit"]
  n36["★ exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget"]
  n37["★ exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_uniform_coeff_bound_from_mul_gadget"]
  n38["★ isHolderSmoothFunction_taylor_remainder_bound_on_box"]
  n39["★ holderSmoothBall_taylor_remainder_bound_on_box"]
  n40["★ taylor_polynomial_as_finite_centered_coordinate_polynomial"]
  n41["★ holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball"]
  n42["· succAbove_predAbove_zero"]
  n43["· iteratedFDeriv_perm_symm"]
  n44["★ holderSmoothBall_taylor_coefficients_admit_uniform_bound"]
  n45["★ holderSmoothBall_unitCube_taylor_coefficients_admit_uniform_bound"]
  n46["★ axisAlignedBoxIndicatorRamp_reluNetworkClass_and_exact_on_margin"]
  n47["★ finite_axisAlignedBoxIndicatorRamp_local_products_fixed_width_depth_sum_bound"]
  n48["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound"]
  n49["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound"]
  n50["★ finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound"]
  n51["★ exists_block_schedule_from_box_selector_budget_schedule"]
  n52["★ holderSmoothBall_unitCube_LW2_rate_from_depth_width_scale_rate"]
  n53["★ holderSmoothBall_unitCube_LW2_rate_from_fixed_width_M_rate"]
  n54["★ holder_smooth_ball_unit_cube_lw2_rate_from_block_schedule"]
  n55["★ holderSmoothBall_unitCube_LW2_rate_from_box_selector_budget_schedule"]
  n56["★ holderSmoothBall_unitCube_LW2_rate_from_scalar_budget_and_geometry"]
  n1 --> n0
  n4 --> n3
  n8 --> n7
  n9 --> n6
  n9 --> n7
  n10 --> n6
  n10 --> n8
  n10 --> n7
  n10 --> n9
  n12 --> n11
  n13 --> n12
  n14 --> n12
  n15 --> n12
  n16 --> n12
  n16 --> n11
  n17 --> n15
  n17 --> n3
  n17 --> n16
  n18 --> n13
  n18 --> n6
  n18 --> n14
  n18 --> n17
  n19 --> n3
  n20 --> n3
  n21 --> n12
  n21 --> n20
  n21 --> n16
  n22 --> n14
  n22 --> n21
  n24 --> n23
  n25 --> n19
  n25 --> n24
  n25 --> n3
  n25 --> n16
  n25 --> n23
  n26 --> n19
  n26 --> n25
  n27 --> n5
  n27 --> n18
  n27 --> n14
  n27 --> n13
  n27 --> n17
  n27 --> n19
  n27 --> n11
  n27 --> n22
  n27 --> n3
  n27 --> n21
  n27 --> n16
  n27 --> n20
  n27 --> n26
  n29 --> n14
  n29 --> n17
  n29 --> n13
  n29 --> n5
  n29 --> n28
  n29 --> n12
  n29 --> n11
  n29 --> n21
  n29 --> n16
  n29 --> n20
  n29 --> n22
  n30 --> n14
  n30 --> n5
  n30 --> n17
  n30 --> n18
  n30 --> n28
  n30 --> n29
  n31 --> n18
  n31 --> n5
  n31 --> n28
  n31 --> n14
  n31 --> n17
  n31 --> n12
  n31 --> n21
  n31 --> n20
  n31 --> n3
  n31 --> n16
  n31 --> n22
  n31 --> n13
  n31 --> n30
  n32 --> n5
  n32 --> n18
  n32 --> n27
  n32 --> n3
  n32 --> n14
  n32 --> n11
  n32 --> n13
  n32 --> n22
  n32 --> n21
  n32 --> n20
  n32 --> n16
  n32 --> n17
  n32 --> n31
  n32 --> n28
  n33 --> n1
  n33 --> n2
  n33 --> n3
  n33 --> n4
  n34 --> n5
  n34 --> n18
  n34 --> n14
  n34 --> n13
  n34 --> n17
  n34 --> n12
  n34 --> n11
  n34 --> n16
  n34 --> n3
  n34 --> n21
  n34 --> n20
  n34 --> n22
  n35 --> n5
  n35 --> n18
  n35 --> n0
  n35 --> n2
  n35 --> n3
  n35 --> n14
  n35 --> n11
  n35 --> n17
  n35 --> n22
  n35 --> n21
  n35 --> n16
  n35 --> n20
  n35 --> n34
  n36 --> n5
  n36 --> n18
  n36 --> n0
  n36 --> n2
  n36 --> n35
  n37 --> n5
  n37 --> n18
  n37 --> n1
  n37 --> n28
  n37 --> n2
  n37 --> n0
  n37 --> n36
  n37 --> n16
  n37 --> n31
  n38 --> n8
  n38 --> n7
  n38 --> n16
  n39 --> n10
  n39 --> n8
  n39 --> n38
  n40 --> n28
  n40 --> n16
  n41 --> n10
  n41 --> n28
  n41 --> n39
  n41 --> n40
  n43 --> n16
  n43 --> n42
  n44 --> n10
  n44 --> n16
  n44 --> n41
  n44 --> n28
  n44 --> n43
  n45 --> n10
  n45 --> n44
  n46 --> n4
  n46 --> n18
  n46 --> n5
  n46 --> n12
  n46 --> n11
  n46 --> n14
  n46 --> n13
  n46 --> n17
  n46 --> n16
  n46 --> n3
  n46 --> n21
  n46 --> n20
  n46 --> n22
  n47 --> n5
  n47 --> n18
  n47 --> n4
  n47 --> n46
  n47 --> n3
  n47 --> n34
  n47 --> n16
  n48 --> n18
  n48 --> n14
  n48 --> n13
  n48 --> n5
  n48 --> n17
  n48 --> n3
  n48 --> n21
  n48 --> n22
  n48 --> n12
  n48 --> n11
  n48 --> n20
  n48 --> n16
  n49 --> n18
  n49 --> n5
  n49 --> n14
  n49 --> n13
  n49 --> n17
  n49 --> n48
  n49 --> n16
  n50 --> n18
  n50 --> n4
  n50 --> n5
  n50 --> n49
  n51 --> n5
  n51 --> n18
  n51 --> n1
  n51 --> n2
  n51 --> n3
  n51 --> n4
  n51 --> n10
  n51 --> n37
  n51 --> n45
  n51 --> n28
  n51 --> n13
  n51 --> n16
  n51 --> n39
  n51 --> n40
  n51 --> n47
  n51 --> n50
  n52 --> n5
  n52 --> n10
  n52 --> n18
  n53 --> n5
  n53 --> n10
  n53 --> n18
  n53 --> n52
  n54 --> n5
  n54 --> n10
  n54 --> n18
  n54 --> n53
  n55 --> n5
  n55 --> n18
  n55 --> n1
  n55 --> n2
  n55 --> n3
  n55 --> n4
  n55 --> n10
  n55 --> n51
  n55 --> n54
  n56 --> n1
  n56 --> n2
  n56 --> n3
  n56 --> n4
  n56 --> n5
  n56 --> n10
  n56 --> n18
  n56 --> n32
  n56 --> n33
  n56 --> n55
  class n56 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
