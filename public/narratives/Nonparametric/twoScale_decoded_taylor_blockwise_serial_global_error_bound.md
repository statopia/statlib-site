# Proof narrative — twoScale_decoded_taylor_blockwise_serial_global_error_bound

Root: **twoScale_decoded_taylor_blockwise_serial_global_error_bound** (theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30027` · topic `Nonparametric`
Closure: 17 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 105: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 32: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 75: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 151: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 243: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 125: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 101: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 137: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 43: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 57: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 56: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20624`  _(also used by 2: exists_reluApproxBoxGateScanNet, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
  ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22617`  _(also used by 9: finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound, reluApprox_serial_stateBlock_hstate_from_block_errors, …)_
★ `twoScale_decoded_taylor_blockwise_serial_global_error_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30027` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["◆ parameterCount"]
  n3["◆ FunctionClass"]
  n4["▣ FullyConnectedReLUNet"]
  n5["▣ OneHiddenReLUNet"]
  n6["◆ relu"]
  n7["◆ apply"]
  n8["◆ realize"]
  n9["◆ reluNetworkClass"]
  n10["◆ fullyConnectedReLUParameterCount"]
  n11["◆ reluVec"]
  n12["◆ reluApply"]
  n13["◆ hiddenState"]
  n14["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound"]
  n15["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound"]
  n16["★ twoScale_decoded_taylor_blockwise_serial_global_error_bound"]
  n1 --> n0
  n2 --> n1
  n4 --> n1
  n5 --> n1
  n7 --> n1
  n7 --> n0
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n9 --> n2
  n9 --> n3
  n9 --> n4
  n9 --> n8
  n11 --> n6
  n12 --> n1
  n12 --> n11
  n12 --> n7
  n13 --> n4
  n13 --> n12
  n14 --> n9
  n14 --> n4
  n14 --> n2
  n14 --> n10
  n14 --> n8
  n14 --> n6
  n14 --> n12
  n14 --> n13
  n14 --> n1
  n14 --> n0
  n14 --> n11
  n14 --> n7
  n15 --> n9
  n15 --> n10
  n15 --> n4
  n15 --> n2
  n15 --> n8
  n15 --> n14
  n15 --> n7
  n16 --> n9
  n16 --> n10
  n16 --> n15
  class n16 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
