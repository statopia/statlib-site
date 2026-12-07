# Proof narrative — truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code

Root: **truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code** (theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:28734` · topic `Nonparametric`
Closure: 19 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 150: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`  _(also used by 1: reluApproxTruncatedFloorNet_realize)_
  ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 39: finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, unitCube_twoScale_decoded_taylor_table_global_error_from_quantization, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 105: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 144: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 244: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 126: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 102: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 138: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 43: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 57: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 56: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: finite_bounded_real_table_gap_decoder_network_code_package, reluApprox_recursiveBaseTail_floorDigit_exact_on_gap, reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, …)_
★ `truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:28734` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ awayFromFiniteIntegerGrid"]
  n1["◆ relu"]
  n2["◆ reluStepFunctionApprox"]
  n3["◆ truncatedFloorReLUFunction"]
  n4["◆ bias"]
  n5["▣ DenseLayer"]
  n6["◆ parameterCount"]
  n7["◆ FunctionClass"]
  n8["▣ FullyConnectedReLUNet"]
  n9["▣ OneHiddenReLUNet"]
  n10["◆ apply"]
  n11["◆ realize"]
  n12["◆ reluNetworkClass"]
  n13["◆ fullyConnectedReLUParameterCount"]
  n14["◆ reluVec"]
  n15["◆ reluApply"]
  n16["◆ hiddenState"]
  n17["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n18["★ truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code"]
  n2 --> n1
  n3 --> n2
  n5 --> n4
  n6 --> n5
  n8 --> n5
  n9 --> n5
  n10 --> n5
  n10 --> n4
  n11 --> n9
  n11 --> n1
  n11 --> n10
  n12 --> n6
  n12 --> n7
  n12 --> n8
  n12 --> n11
  n14 --> n1
  n15 --> n5
  n15 --> n14
  n15 --> n10
  n16 --> n8
  n16 --> n15
  n17 --> n3
  n17 --> n12
  n17 --> n13
  n17 --> n0
  n17 --> n8
  n17 --> n6
  n17 --> n11
  n17 --> n4
  n17 --> n1
  n17 --> n16
  n17 --> n15
  n17 --> n14
  n17 --> n10
  n17 --> n2
  n18 --> n0
  n18 --> n3
  n18 --> n12
  n18 --> n13
  n18 --> n17
  class n18 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
