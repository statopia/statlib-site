# Proof narrative — holderSmoothBall_unitCube_recursiveTaylorSum_error_rate

Root: **holderSmoothBall_unitCube_recursiveTaylorSum_error_rate** (theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:34245` · topic `Nonparametric`
Closure: 23 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 18: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 150: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `coordinateTentReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:339`  _(also used by 14: coordinateTentReLUNet_realize, coordinateTentReLUFunction_mem_reluNetworkClass_with_parameter_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, …)_
  ◆ `axisAlignedBoxTentWeight` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:379`  _(also used by 63: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, finite_axisAligned_tent_weighted_local_reluNetworkClass_global_error_bound, …)_
  ◆ `IsTwoScaleSerpentineLayout` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:389`  _(also used by 3: exists_unitCube_twoScale_serpentine_tent_layout, exists_unitCube_canonicalTwoScale_serpentine_tent_layout, IsCanonicalTwoScaleLayout)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 23: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 23: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 9: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, fixedDirectionalDerivative_isHolderSmooth, fixedDirectionalDerivative_taylor_remainder_bound_on_box, …)_
    ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
  ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 104: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, …)_
  ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 53: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 143: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxDecodedTaylorTerm, …)_
  · `reluApproxWeightedTaylorSum` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30703`
  ◆ `shallowReLUResolutionRate` — noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30698`  _(also used by 32: reluApprox_blockDeltaSum_rate_from_component_rates, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, reluApprox_blockwiseFineGrid_hstate_from_variable_block_witnesses, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 226: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ★ `isHolderSmoothFunction_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:2867`  _(also used by 1: fixedDirectionalDerivative_taylor_remainder_bound_on_box)_
    ★ `holderSmoothBall_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:3063`  _(also used by 4: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_and_domain_output_bound, …)_
    ★ `taylor_polynomial_as_finite_centered_coordinate_polynomial` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4667`  _(also used by 6: exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_depth_bound, …)_
  ★ `holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4804`  _(also used by 9: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, exists_reluNetworkClass_holderSmooth_local_approx_on_centered_box_with_symbolic_budget, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_bound, …)_
  ★ `axisAlignedBoxTentWeight_bounds_and_support` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:7140`  _(also used by 17: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_holderSmooth_axisAligned_tent_partition_approximation_on_domain_bound, exists_reluNetworkClass_axisAligned_tent_partition_approximation_from_bounded_local_table_on_domain, …)_
★ `holderSmoothBall_unitCube_recursiveTaylorSum_error_rate` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:34245` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ unitCubeSet"]
  n1["◆ relu"]
  n2["◆ coordinateTentReLUFunction"]
  n3["◆ axisAlignedBoxTentWeight"]
  n4["◆ IsTwoScaleSerpentineLayout"]
  n5["◆ FunctionClass"]
  n6["◆ IsHolderFunction"]
  n7["◆ IsHolderSmoothFunction"]
  n8["◆ holderBall"]
  n9["◆ holderSmoothBall"]
  n10["◆ finiteLinearCombination"]
  n11["◆ TaylorMultiindex"]
  n12["· reluApproxWeightedTaylorSum"]
  n13["◆ shallowReLUResolutionRate"]
  n14["◆ bias"]
  n15["▣ DenseLayer"]
  n16["◆ apply"]
  n17["★ isHolderSmoothFunction_taylor_remainder_bound_on_box"]
  n18["★ holderSmoothBall_taylor_remainder_bound_on_box"]
  n19["★ taylor_polynomial_as_finite_centered_coordinate_polynomial"]
  n20["★ holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball"]
  n21["★ axisAlignedBoxTentWeight_bounds_and_support"]
  n22["★ holderSmoothBall_unitCube_recursiveTaylorSum_error_rate"]
  n2 --> n1
  n3 --> n2
  n4 --> n0
  n4 --> n3
  n4 --> n1
  n7 --> n6
  n8 --> n5
  n8 --> n6
  n9 --> n5
  n9 --> n7
  n9 --> n6
  n9 --> n8
  n12 --> n3
  n12 --> n10
  n12 --> n11
  n15 --> n14
  n16 --> n15
  n16 --> n14
  n17 --> n7
  n17 --> n6
  n17 --> n16
  n18 --> n9
  n18 --> n7
  n18 --> n17
  n19 --> n10
  n19 --> n16
  n20 --> n9
  n20 --> n10
  n20 --> n18
  n20 --> n19
  n21 --> n3
  n21 --> n1
  n21 --> n2
  n22 --> n4
  n22 --> n9
  n22 --> n12
  n22 --> n13
  n22 --> n1
  n22 --> n16
  n22 --> n10
  n22 --> n11
  n22 --> n20
  n22 --> n3
  n22 --> n21
  class n22 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
