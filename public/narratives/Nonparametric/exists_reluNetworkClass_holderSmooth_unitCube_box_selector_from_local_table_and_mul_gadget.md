# Proof narrative — exists_reluNetworkClass_holderSmooth_unitCube_box_selector_from_local_table_and_mul_gadget

Root: **exists_reluNetworkClass_holderSmooth_unitCube_box_selector_from_local_table_and_mul_gadget** (theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:26067` · topic `Nonparametric`
Closure: 41 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 126: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 101: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 28: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 71: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 22: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 137: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 143: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 216: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 119: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 91: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `centeredMonomialFixedWidthBound` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:115`  _(also used by 1: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit)_
  ◆ `finiteCenteredMonomialPolynomialFixedWidthBound` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:124`  _(also used by 15: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget, exists_block_schedule_from_box_selector_budget_schedule, …)_
  ◆ `centeredMonomialFixedWidthApproxError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:94`  _(also used by 13: exists_centeredMonomialFixedWidthApproxError_unit_radius_sigma_sum_le, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit, exists_centeredMonomialFixedWidthApproxError_unit_radius_sigma_sum_quadratic_bound, …)_
    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 23: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 9: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, fixedDirectionalDerivative_isHolderSmooth, fixedDirectionalDerivative_taylor_remainder_bound_on_box, …)_
    ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
  ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 103: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, …)_
  ◆ `axisAlignedBoxIndicatorRamp` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:254`  _(also used by 7: exists_block_schedule_from_box_selector_budget_schedule, holderSmoothBall_unitCube_LW2_rate_from_box_selector_budget_schedule, exists_unitCube_two_scale_box_selector_budget_schedule_from_geometry_and_scalar_budgets, …)_
    ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 50: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 38: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 52: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 51: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ★ `exists_reluNetworkClass_product_two_fixed_width_from_mul_gadget_depth_sum_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:16756`  _(also used by 4: exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_depth_rate_from_mul_gadget, finite_axisAligned_tent_weighted_local_products_fixed_width_depth_sum_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_rate, …)_
        ★ `exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget_explicit` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22948`  _(also used by 1: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit)_
      ★ `exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:23313`
          ★ `exists_fullyConnectedReLUNet_finite_linear_combination_same_depth_approx` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:6779`
        ★ `finite_linear_combination_same_depth_reluNetworkClass_approximation_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:7999`  _(also used by 1: finite_axisAligned_tent_weighted_local_reluNetworkClass_global_error_bound)_
      ★ `finite_linear_combination_reluNetworkClass_approximation_bound_from_class_members` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:8611`  _(also used by 4: exists_reluNetworkClass_holderSmooth_axisAligned_tent_partition_approximation_on_domain_bound, exists_reluNetworkClass_axisAligned_tent_partition_approximation_from_bounded_local_table_on_domain, exists_reluNetworkClass_mul_fixed_width_depth_rate_on_box, …)_
    ★ `exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_uniform_coeff_bound_from_mul_gadget` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:23806`  _(also used by 2: exists_block_schedule_from_box_selector_budget_schedule, finite_decoded_local_table_reluNetworkClass_fixed_width_domain_output_bound_from_mul_gadget)_
        ★ `isHolderSmoothFunction_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:2867`  _(also used by 1: fixedDirectionalDerivative_taylor_remainder_bound_on_box)_
      ★ `holderSmoothBall_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:3063`  _(also used by 4: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_and_domain_output_bound, …)_
      ★ `taylor_polynomial_as_finite_centered_coordinate_polynomial` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4667`  _(also used by 6: exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_depth_bound, …)_
    ★ `holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4804`  _(also used by 9: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, exists_reluNetworkClass_holderSmooth_local_approx_on_centered_box_with_symbolic_budget, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_bound, …)_
  ★ `finite_holderSmooth_local_table_reluNetworkClass_fixed_width_active_cell_error_and_domain_output_bound_from_mul_gadget` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24145`  _(also used by 1: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule)_
    ★ `axisAlignedBoxIndicatorRamp_reluNetworkClass_and_exact_on_margin` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24958`
  ★ `finite_axisAlignedBoxIndicatorRamp_local_products_fixed_width_depth_sum_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:25687`  _(also used by 2: exists_block_schedule_from_box_selector_budget_schedule, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule)_
      ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20624`  _(also used by 2: exists_reluApproxBoxGateScanNet, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
    ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22617`  _(also used by 9: finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, twoScale_decoded_taylor_blockwise_serial_global_error_bound, reluApprox_serial_stateBlock_hstate_from_block_errors, …)_
  ★ `finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:25936`  _(also used by 2: exists_block_schedule_from_box_selector_budget_schedule, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule)_
★ `exists_reluNetworkClass_holderSmooth_unitCube_box_selector_from_local_table_and_mul_gadget` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:26067` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fullyConnectedReLUParameterCount"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["◆ parameterCount"]
  n4["◆ FunctionClass"]
  n5["▣ FullyConnectedReLUNet"]
  n6["▣ OneHiddenReLUNet"]
  n7["◆ relu"]
  n8["◆ apply"]
  n9["◆ realize"]
  n10["◆ reluNetworkClass"]
  n11["◆ centeredMonomialFixedWidthBound"]
  n12["◆ finiteCenteredMonomialPolynomialFixedWidthBound"]
  n13["◆ centeredMonomialFixedWidthApproxError"]
  n14["◆ IsHolderFunction"]
  n15["◆ IsHolderSmoothFunction"]
  n16["◆ holderBall"]
  n17["◆ holderSmoothBall"]
  n18["◆ axisAlignedBoxIndicatorRamp"]
  n19["◆ finiteLinearCombination"]
  n20["◆ reluVec"]
  n21["◆ reluApply"]
  n22["◆ hiddenState"]
  n23["★ exists_reluNetworkClass_product_two_fixed_width_from_mul_gadget_depth_sum_bound"]
  n24["★ exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget_explicit"]
  n25["★ exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget"]
  n26["★ exists_fullyConnectedReLUNet_finite_linear_combination_same_depth_approx"]
  n27["★ finite_linear_combination_same_depth_reluNetworkClass_approximation_bound"]
  n28["★ finite_linear_combination_reluNetworkClass_approximation_bound_from_class_members"]
  n29["★ exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_uniform_coeff_bound_from_mul_gadget"]
  n30["★ isHolderSmoothFunction_taylor_remainder_bound_on_box"]
  n31["★ holderSmoothBall_taylor_remainder_bound_on_box"]
  n32["★ taylor_polynomial_as_finite_centered_coordinate_polynomial"]
  n33["★ holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball"]
  n34["★ finite_holderSmooth_local_table_reluNetworkClass_fixed_width_active_cell_error_and_domain_output_bound_from_mul_gadget"]
  n35["★ axisAlignedBoxIndicatorRamp_reluNetworkClass_and_exact_on_margin"]
  n36["★ finite_axisAlignedBoxIndicatorRamp_local_products_fixed_width_depth_sum_bound"]
  n37["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound"]
  n38["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound"]
  n39["★ finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound"]
  n40["★ exists_reluNetworkClass_holderSmooth_unitCube_box_selector_from_local_table_and_mul_gadget"]
  n2 --> n1
  n3 --> n2
  n5 --> n2
  n6 --> n2
  n8 --> n2
  n8 --> n1
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n10 --> n3
  n10 --> n4
  n10 --> n5
  n10 --> n9
  n12 --> n11
  n15 --> n14
  n16 --> n4
  n16 --> n14
  n17 --> n4
  n17 --> n15
  n17 --> n14
  n17 --> n16
  n18 --> n7
  n20 --> n7
  n21 --> n2
  n21 --> n20
  n21 --> n8
  n22 --> n5
  n22 --> n21
  n23 --> n0
  n23 --> n10
  n23 --> n5
  n23 --> n3
  n23 --> n9
  n23 --> n2
  n23 --> n1
  n23 --> n8
  n23 --> n7
  n23 --> n21
  n23 --> n20
  n23 --> n22
  n24 --> n0
  n24 --> n10
  n24 --> n11
  n24 --> n13
  n24 --> n7
  n24 --> n5
  n24 --> n1
  n24 --> n9
  n24 --> n22
  n24 --> n21
  n24 --> n8
  n24 --> n20
  n24 --> n23
  n25 --> n0
  n25 --> n10
  n25 --> n11
  n25 --> n13
  n25 --> n24
  n26 --> n5
  n26 --> n9
  n26 --> n3
  n26 --> n0
  n26 --> n19
  n26 --> n2
  n26 --> n1
  n26 --> n21
  n26 --> n8
  n26 --> n20
  n26 --> n22
  n27 --> n5
  n27 --> n0
  n27 --> n9
  n27 --> n10
  n27 --> n19
  n27 --> n26
  n28 --> n10
  n28 --> n0
  n28 --> n19
  n28 --> n5
  n28 --> n9
  n28 --> n2
  n28 --> n21
  n28 --> n20
  n28 --> n7
  n28 --> n8
  n28 --> n22
  n28 --> n3
  n28 --> n27
  n29 --> n0
  n29 --> n10
  n29 --> n12
  n29 --> n19
  n29 --> n13
  n29 --> n11
  n29 --> n25
  n29 --> n8
  n29 --> n28
  n30 --> n15
  n30 --> n14
  n30 --> n8
  n31 --> n17
  n31 --> n15
  n31 --> n30
  n32 --> n19
  n32 --> n8
  n33 --> n17
  n33 --> n19
  n33 --> n31
  n33 --> n32
  n34 --> n0
  n34 --> n10
  n34 --> n12
  n34 --> n17
  n34 --> n13
  n34 --> n7
  n34 --> n19
  n34 --> n29
  n34 --> n33
  n35 --> n18
  n35 --> n10
  n35 --> n0
  n35 --> n2
  n35 --> n1
  n35 --> n5
  n35 --> n3
  n35 --> n9
  n35 --> n8
  n35 --> n7
  n35 --> n21
  n35 --> n20
  n35 --> n22
  n36 --> n0
  n36 --> n10
  n36 --> n18
  n36 --> n35
  n36 --> n7
  n36 --> n23
  n36 --> n8
  n37 --> n10
  n37 --> n5
  n37 --> n3
  n37 --> n0
  n37 --> n9
  n37 --> n7
  n37 --> n21
  n37 --> n22
  n37 --> n2
  n37 --> n1
  n37 --> n20
  n37 --> n8
  n38 --> n10
  n38 --> n0
  n38 --> n5
  n38 --> n3
  n38 --> n9
  n38 --> n37
  n38 --> n8
  n39 --> n10
  n39 --> n18
  n39 --> n0
  n39 --> n38
  n40 --> n0
  n40 --> n10
  n40 --> n12
  n40 --> n13
  n40 --> n17
  n40 --> n7
  n40 --> n18
  n40 --> n34
  n40 --> n36
  n40 --> n39
  class n40 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
