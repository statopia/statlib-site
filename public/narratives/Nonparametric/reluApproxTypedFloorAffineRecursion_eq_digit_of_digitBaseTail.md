# Proof narrative — reluApproxTypedFloorAffineRecursion_eq_digit_of_digitBaseTail

Root: **reluApproxTypedFloorAffineRecursion_eq_digit_of_digitBaseTail** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2010` · topic `Nonparametric`
Closure: 32 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 96: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 16: reluApproxTypedMacroRecursion, reluApproxTypedMacroRecursionFrom, reluApproxTypedMacroRecursion_reindex, …)_
    · `reluApproxTypedFloorAffineDigitState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1948`
  · `reluApproxTypedFloorAffineDigitRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1954`
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 75: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
        ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 150: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
        ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`  _(also used by 1: reluApproxTruncatedFloorNet_realize)_
      ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 38: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
    ◆ `reluApproxFloorAffineState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3798`  _(also used by 7: reluApproxFloorAffineMacro_exact, reluApproxFloorAffineRecursion, reluApproxFloorAffineMacro_eq_ideal_on_gap, …)_
  · `reluApproxFloorAffineRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1338`  _(also used by 5: reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail, reluApproxMacroRecursionFrom_floorAffine, reluApproxVectorBoxScan_then_floorAffine, …)_
  · `reluApproxTypedUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1800`  _(also used by 3: reluApproxTypedMacroRecursion_reindex, reluApproxTypedMacroRecursionFrom_reindex, exists_reluApproxTypedMacroRecursionNet_exactDepth)_
  · `reluApproxTypedUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1808`  _(also used by 3: reluApproxTypedMacroRecursion_reindex, reluApproxTypedMacroRecursionFrom_reindex, exists_reluApproxTypedMacroRecursionNet_exactDepth)_
    ◆ `reluApproxFloorAffineDigitState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4294`  _(also used by 3: reluApproxFloorAffineDigitRecursion, reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail)_
  · `reluApproxFloorAffineDigitRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1355`  _(also used by 1: reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 242: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ★ `reluApproxTypedFloorAffineDigitRecursionFrom_reindex` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1972`
      ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
        ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
        ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 144: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
          ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
        ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 126: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 102: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 138: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
        ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 43: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
        ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 57: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
        ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 56: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, …)_
    ★ `reluApprox_recursiveBaseTail_floorDigit_exact_on_gap` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30119`  _(also used by 5: reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail, …)_
  ★ `reluApproxFloorAffineRecursionFrom_eq_digit_of_digitBaseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1437`
★ `reluApproxTypedFloorAffineRecursion_eq_digit_of_digitBaseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2010` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["· reluApproxTypedAffineMap"]
  n2["· reluApproxTypedFloorAffineDigitState"]
  n3["· reluApproxTypedFloorAffineDigitRecursionFrom"]
  n4["◆ reluApproxFiniteAffineMap"]
  n5["◆ relu"]
  n6["◆ reluStepFunctionApprox"]
  n7["◆ truncatedFloorReLUFunction"]
  n8["◆ reluApproxFloorAffineState"]
  n9["· reluApproxFloorAffineRecursionFrom"]
  n10["· reluApproxTypedUpdateMatrix"]
  n11["· reluApproxTypedUpdateBias"]
  n12["◆ reluApproxFloorAffineDigitState"]
  n13["· reluApproxFloorAffineDigitRecursionFrom"]
  n14["▣ DenseLayer"]
  n15["◆ apply"]
  n16["★ reluApproxTypedFloorAffineDigitRecursionFrom_reindex"]
  n17["◆ awayFromFiniteIntegerGrid"]
  n18["◆ parameterCount"]
  n19["◆ FunctionClass"]
  n20["▣ FullyConnectedReLUNet"]
  n21["▣ OneHiddenReLUNet"]
  n22["◆ realize"]
  n23["◆ reluNetworkClass"]
  n24["◆ fullyConnectedReLUParameterCount"]
  n25["◆ reluVec"]
  n26["◆ reluApply"]
  n27["◆ hiddenState"]
  n28["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n29["★ reluApprox_recursiveBaseTail_floorDigit_exact_on_gap"]
  n30["★ reluApproxFloorAffineRecursionFrom_eq_digit_of_digitBaseTail"]
  n31["★ reluApproxTypedFloorAffineRecursion_eq_digit_of_digitBaseTail"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n6 --> n5
  n7 --> n6
  n8 --> n0
  n8 --> n4
  n8 --> n7
  n9 --> n0
  n9 --> n8
  n12 --> n0
  n12 --> n4
  n13 --> n0
  n13 --> n12
  n14 --> n0
  n15 --> n14
  n15 --> n0
  n16 --> n0
  n16 --> n13
  n16 --> n10
  n16 --> n11
  n16 --> n3
  n16 --> n12
  n16 --> n2
  n16 --> n4
  n16 --> n1
  n16 --> n15
  n18 --> n14
  n20 --> n14
  n21 --> n14
  n22 --> n21
  n22 --> n5
  n22 --> n15
  n23 --> n18
  n23 --> n19
  n23 --> n20
  n23 --> n22
  n25 --> n5
  n26 --> n14
  n26 --> n25
  n26 --> n15
  n27 --> n20
  n27 --> n26
  n28 --> n7
  n28 --> n23
  n28 --> n24
  n28 --> n17
  n28 --> n20
  n28 --> n18
  n28 --> n22
  n28 --> n0
  n28 --> n5
  n28 --> n27
  n28 --> n26
  n28 --> n25
  n28 --> n15
  n28 --> n6
  n29 --> n17
  n29 --> n7
  n29 --> n23
  n29 --> n24
  n29 --> n28
  n29 --> n15
  n30 --> n0
  n30 --> n13
  n30 --> n9
  n30 --> n29
  n30 --> n8
  n30 --> n12
  n31 --> n0
  n31 --> n3
  n31 --> n9
  n31 --> n10
  n31 --> n11
  n31 --> n13
  n31 --> n16
  n31 --> n30
  class n31 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
