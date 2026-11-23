# Proof narrative — reluApprox_flatFineGrid_hstate_from_per_block_evaluator_exists_and_component_rates

Root: **reluApprox_flatFineGrid_hstate_from_per_block_evaluator_exists_and_component_rates** (private theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31646` · topic `Nonparametric`
Closure: 33 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 134: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 138: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
  ◆ `shallowReLUResolutionRate` — noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30698`  _(also used by 28: reluApprox_flatFineGrid_hstate_from_variable_coarse_block_witnesses, reluApproxTaylorCoeffRecursionCertificate, reluApprox_final_hstate_from_common_block_component_schedule, …)_
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 105: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 32: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 73: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 150: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
      ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 223: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 125: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 97: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 15: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_flatFineGrid_hstate_from_variable_coarse_block_witnesses, …)_
      ◆ `coordinateTentReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:339`  _(also used by 15: coordinateTentReLUNet_realize, coordinateTentReLUFunction_mem_reluNetworkClass_with_parameter_bound, axisAlignedBoxTentWeight_bounds_and_support, …)_
  ◆ `axisAlignedBoxTentWeight` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:379`  _(also used by 64: axisAlignedBoxTentWeight_bounds_and_support, axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, …)_
    · `reluApproxDecodedTaylorTerm` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30736`  _(also used by 6: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApproxFineGridDecodedTaylorSum_eq_flat_sum_of_block_equiv, …)_
  · `reluApproxCoarseBlockTarget` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30744`  _(also used by 7: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApproxFineGridDecodedTaylorSum_eq_flat_sum_of_block_equiv, …)_
  · `reluApproxFineGridDecodedTaylorSum` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30752`  _(also used by 7: reluApproxFineGridDecodedTaylorSum_eq_flat_sum_of_block_equiv, reluApprox_final_hstate_from_common_block_component_schedule, reluApprox_common_block_component_schedule_from_per_block_evaluator_schedule, …)_
  ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 55: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ★ `reluApprox_common_depth_blockApprox_from_per_block_evaluator_exists` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31183`  _(also used by 1: reluApprox_common_block_component_schedule_from_per_block_evaluator_schedule)_
    · `reluApproxBlockDeltaSum` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30758`
      ★ `reluApprox_blockDeltaSum_rate_from_component_rates` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30763`
    ★ `reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31024`
          ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 43: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
          ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 57: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
          ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 56: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
        ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20624`  _(also used by 2: exists_reluApproxBoxGateScanNet, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
      ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22617`  _(also used by 9: finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound, twoScale_decoded_taylor_blockwise_serial_global_error_bound, …)_
      ★ `fixed_width_block_depth_padding_from_subblock_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:26367`  _(also used by 3: reluApprox_serial_stateBlock_hstate_from_block_errors, reluApprox_flatFineGrid_hstate_from_variable_coarse_block_witnesses, reluApprox_twoScale_hstate_from_coarse_block_witnesses)_
    ★ `reluApprox_blockwiseFineGrid_hstate_from_variable_block_witnesses` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31098`
  ★ `reluApprox_flatFineGrid_hstate_from_common_block_evaluator_errors_and_component_rates` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31341`  _(also used by 1: reluApprox_final_hstate_from_common_block_component_schedule)_
★ `reluApprox_flatFineGrid_hstate_from_per_block_evaluator_exists_and_component_rates` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31646` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fullyConnectedReLUParameterCount"]
  n1["◆ TaylorMultiindex"]
  n2["◆ shallowReLUResolutionRate"]
  n3["◆ bias"]
  n4["▣ DenseLayer"]
  n5["◆ parameterCount"]
  n6["◆ FunctionClass"]
  n7["▣ FullyConnectedReLUNet"]
  n8["▣ OneHiddenReLUNet"]
  n9["◆ relu"]
  n10["◆ apply"]
  n11["◆ realize"]
  n12["◆ reluNetworkClass"]
  n13["◆ unitCubeSet"]
  n14["◆ coordinateTentReLUFunction"]
  n15["◆ axisAlignedBoxTentWeight"]
  n16["· reluApproxDecodedTaylorTerm"]
  n17["· reluApproxCoarseBlockTarget"]
  n18["· reluApproxFineGridDecodedTaylorSum"]
  n19["◆ finiteLinearCombination"]
  n20["★ reluApprox_common_depth_blockApprox_from_per_block_evaluator_exists"]
  n21["· reluApproxBlockDeltaSum"]
  n22["★ reluApprox_blockDeltaSum_rate_from_component_rates"]
  n23["★ reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates"]
  n24["◆ reluVec"]
  n25["◆ reluApply"]
  n26["◆ hiddenState"]
  n27["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound"]
  n28["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound"]
  n29["★ fixed_width_block_depth_padding_from_subblock_depth_bound"]
  n30["★ reluApprox_blockwiseFineGrid_hstate_from_variable_block_witnesses"]
  n31["★ reluApprox_flatFineGrid_hstate_from_common_block_evaluator_errors_and_component_rates"]
  n32["★ reluApprox_flatFineGrid_hstate_from_per_block_evaluator_exists_and_component_rates"]
  n4 --> n3
  n5 --> n4
  n7 --> n4
  n8 --> n4
  n10 --> n4
  n10 --> n3
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n12 --> n5
  n12 --> n6
  n12 --> n7
  n12 --> n11
  n14 --> n9
  n15 --> n14
  n16 --> n1
  n17 --> n1
  n17 --> n15
  n17 --> n16
  n18 --> n1
  n18 --> n17
  n20 --> n0
  n20 --> n12
  n20 --> n5
  n22 --> n2
  n22 --> n21
  n23 --> n1
  n23 --> n2
  n23 --> n12
  n23 --> n13
  n23 --> n17
  n23 --> n21
  n23 --> n22
  n23 --> n10
  n24 --> n9
  n25 --> n4
  n25 --> n24
  n25 --> n10
  n26 --> n7
  n26 --> n25
  n27 --> n12
  n27 --> n7
  n27 --> n5
  n27 --> n0
  n27 --> n11
  n27 --> n9
  n27 --> n25
  n27 --> n26
  n27 --> n4
  n27 --> n3
  n27 --> n24
  n27 --> n10
  n28 --> n12
  n28 --> n0
  n28 --> n7
  n28 --> n5
  n28 --> n11
  n28 --> n27
  n28 --> n10
  n30 --> n1
  n30 --> n12
  n30 --> n13
  n30 --> n17
  n30 --> n2
  n30 --> n0
  n30 --> n18
  n30 --> n28
  n30 --> n29
  n30 --> n10
  n30 --> n5
  n31 --> n1
  n31 --> n2
  n31 --> n12
  n31 --> n13
  n31 --> n17
  n31 --> n18
  n31 --> n15
  n31 --> n19
  n31 --> n0
  n31 --> n23
  n31 --> n30
  n31 --> n21
  n32 --> n0
  n32 --> n1
  n32 --> n2
  n32 --> n12
  n32 --> n13
  n32 --> n17
  n32 --> n18
  n32 --> n15
  n32 --> n19
  n32 --> n20
  n32 --> n31
  class n32 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
