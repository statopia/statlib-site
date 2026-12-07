# Proof narrative — reluApproxFloorAffineMacro_eq_of_bounded_baseTail

Root: **reluApproxFloorAffineMacro_eq_of_bounded_baseTail** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4188` · topic `Nonparametric`
Closure: 31 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 100: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 75: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
      ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
  ◆ `reluApproxFloorAffineUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3787`  _(also used by 9: reluApproxFloorAffineRecursionNet, reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineRecursionNet_hiddenState_even, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 144: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxFloorAffineFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3769`  _(also used by 9: reluApproxFloorAffineRecursionNet, reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineRecursionNet_hiddenState_even, …)_
  ◆ `reluApproxFloorAffineFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3780`  _(also used by 9: reluApproxFloorAffineRecursionNet, reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineRecursionNet_hiddenState_even, …)_
    ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
      ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`
    ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 36: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
      ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
        ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 240: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 124: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 102: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 138: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 41: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 54: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, …)_
  ★ `reluApprox_recursiveBaseTail_floorDigit_exact_on_gap` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30119`  _(also used by 5: reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_digitBaseTail, …)_
  ◆ `reluApproxFloorAffineState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3798`  _(also used by 7: reluApproxFloorAffineRecursion, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineRecursion_eq_ideal_on_gap, …)_
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 17: reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, …)_
    ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
      ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
    ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 2: reluApproxSignedMacroFeatureLayer_reluApply, reluApproxSignedMacroRecursionNet_realize)_
  ★ `reluApproxFloorAffineMacro_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3808`  _(also used by 3: reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxMacroRecursionFrom_floorAffine)_
★ `reluApproxFloorAffineMacro_eq_of_bounded_baseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4188` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["◆ reluApproxFiniteAffineMap"]
  n2["▣ DenseLayer"]
  n3["▣ FullyConnectedReLUNet"]
  n4["◆ reluApproxTruncatedFloorNet"]
  n5["◆ reluApproxFloorAffineUpdateMatrix"]
  n6["◆ relu"]
  n7["◆ reluApproxFloorAffineFeatureMatrix"]
  n8["◆ reluApproxFloorAffineFeatureBias"]
  n9["◆ awayFromFiniteIntegerGrid"]
  n10["◆ reluStepFunctionApprox"]
  n11["◆ truncatedFloorReLUFunction"]
  n12["◆ parameterCount"]
  n13["◆ FunctionClass"]
  n14["▣ OneHiddenReLUNet"]
  n15["◆ apply"]
  n16["◆ realize"]
  n17["◆ reluNetworkClass"]
  n18["◆ fullyConnectedReLUParameterCount"]
  n19["◆ reluVec"]
  n20["◆ reluApply"]
  n21["◆ hiddenState"]
  n22["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n23["★ reluApprox_recursiveBaseTail_floorDigit_exact_on_gap"]
  n24["◆ reluApproxFloorAffineState"]
  n25["· reluApproxSignedEncode"]
  n26["★ reluApproxTruncatedFloorNet_realize"]
  n27["★ reluApproxSignedEncode_sub"]
  n28["★ reluApprox_sum_signedEncode"]
  n29["★ reluApproxFloorAffineMacro_exact"]
  n30["★ reluApproxFloorAffineMacro_eq_of_bounded_baseTail"]
  n2 --> n0
  n3 --> n2
  n4 --> n3
  n4 --> n0
  n5 --> n4
  n8 --> n4
  n8 --> n0
  n10 --> n6
  n11 --> n10
  n12 --> n2
  n14 --> n2
  n15 --> n2
  n15 --> n0
  n16 --> n14
  n16 --> n6
  n16 --> n15
  n17 --> n12
  n17 --> n13
  n17 --> n3
  n17 --> n16
  n19 --> n6
  n20 --> n2
  n20 --> n19
  n20 --> n15
  n21 --> n3
  n21 --> n20
  n22 --> n11
  n22 --> n17
  n22 --> n18
  n22 --> n9
  n22 --> n3
  n22 --> n12
  n22 --> n16
  n22 --> n0
  n22 --> n6
  n22 --> n21
  n22 --> n20
  n22 --> n19
  n22 --> n15
  n22 --> n10
  n23 --> n9
  n23 --> n11
  n23 --> n17
  n23 --> n18
  n23 --> n22
  n23 --> n15
  n24 --> n0
  n24 --> n1
  n24 --> n11
  n25 --> n6
  n26 --> n4
  n26 --> n16
  n26 --> n11
  n26 --> n6
  n26 --> n21
  n26 --> n20
  n26 --> n19
  n26 --> n15
  n26 --> n10
  n27 --> n6
  n28 --> n25
  n28 --> n15
  n28 --> n6
  n28 --> n27
  n29 --> n0
  n29 --> n1
  n29 --> n5
  n29 --> n6
  n29 --> n7
  n29 --> n8
  n29 --> n24
  n29 --> n25
  n29 --> n4
  n29 --> n11
  n29 --> n26
  n29 --> n16
  n29 --> n21
  n29 --> n20
  n29 --> n19
  n29 --> n15
  n29 --> n28
  n30 --> n0
  n30 --> n1
  n30 --> n5
  n30 --> n6
  n30 --> n7
  n30 --> n8
  n30 --> n23
  n30 --> n29
  n30 --> n24
  class n30 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
