# Proof narrative — reluApproxFloorAffineMacro_eq_ideal_on_gap

Root: **reluApproxFloorAffineMacro_eq_ideal_on_gap** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4161` · topic `Nonparametric`
Closure: 31 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 99: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
  ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 74: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
  ◆ `reluApproxFloorAffineUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3787`  _(also used by 9: reluApproxFloorAffineRecursionNet, reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineRecursionNet_hiddenState_even, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 144: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxFloorAffineFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3769`  _(also used by 9: reluApproxFloorAffineRecursionNet, reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineRecursionNet_hiddenState_even, …)_
  ◆ `reluApproxFloorAffineFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3780`  _(also used by 9: reluApproxFloorAffineRecursionNet, reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineRecursionNet_hiddenState_even, …)_
  · `reluApproxFloorAffineIdealState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4152`  _(also used by 2: reluApproxFloorAffineIdealRecursion, reluApproxFloorAffineRecursion_eq_ideal_on_gap)_
    ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`
  ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 36: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
  ◆ `reluApproxFloorAffineState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3798`  _(also used by 7: reluApproxFloorAffineRecursion, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_ideal_on_gap, …)_
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 17: reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, …)_
        ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 241: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 124: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 41: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 54: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
      ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
    ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 2: reluApproxSignedMacroFeatureLayer_reluApply, reluApproxSignedMacroRecursionNet_realize)_
  ★ `reluApproxFloorAffineMacro_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3808`  _(also used by 3: reluApproxFloorAffineMacroRecursion_eq, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxMacroRecursionFrom_floorAffine)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 103: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 139: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApprox_recursiveBaseTail_floorDigit_exact_on_gap, …)_
★ `reluApproxFloorAffineMacro_eq_ideal_on_gap` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4161` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["◆ awayFromFiniteIntegerGrid"]
  n2["◆ reluApproxFiniteAffineMap"]
  n3["▣ DenseLayer"]
  n4["▣ FullyConnectedReLUNet"]
  n5["◆ reluApproxTruncatedFloorNet"]
  n6["◆ reluApproxFloorAffineUpdateMatrix"]
  n7["◆ relu"]
  n8["◆ reluApproxFloorAffineFeatureMatrix"]
  n9["◆ reluApproxFloorAffineFeatureBias"]
  n10["· reluApproxFloorAffineIdealState"]
  n11["◆ reluStepFunctionApprox"]
  n12["◆ truncatedFloorReLUFunction"]
  n13["◆ reluApproxFloorAffineState"]
  n14["· reluApproxSignedEncode"]
  n15["▣ OneHiddenReLUNet"]
  n16["◆ apply"]
  n17["◆ realize"]
  n18["◆ reluVec"]
  n19["◆ reluApply"]
  n20["◆ hiddenState"]
  n21["★ reluApproxTruncatedFloorNet_realize"]
  n22["★ reluApproxSignedEncode_sub"]
  n23["★ reluApprox_sum_signedEncode"]
  n24["★ reluApproxFloorAffineMacro_exact"]
  n25["◆ parameterCount"]
  n26["◆ FunctionClass"]
  n27["◆ reluNetworkClass"]
  n28["◆ fullyConnectedReLUParameterCount"]
  n29["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n30["★ reluApproxFloorAffineMacro_eq_ideal_on_gap"]
  n3 --> n0
  n4 --> n3
  n5 --> n4
  n5 --> n0
  n6 --> n5
  n9 --> n5
  n9 --> n0
  n10 --> n0
  n10 --> n2
  n11 --> n7
  n12 --> n11
  n13 --> n0
  n13 --> n2
  n13 --> n12
  n14 --> n7
  n15 --> n3
  n16 --> n3
  n16 --> n0
  n17 --> n15
  n17 --> n7
  n17 --> n16
  n18 --> n7
  n19 --> n3
  n19 --> n18
  n19 --> n16
  n20 --> n4
  n20 --> n19
  n21 --> n5
  n21 --> n17
  n21 --> n12
  n21 --> n7
  n21 --> n20
  n21 --> n19
  n21 --> n18
  n21 --> n16
  n21 --> n11
  n22 --> n7
  n23 --> n14
  n23 --> n16
  n23 --> n7
  n23 --> n22
  n24 --> n0
  n24 --> n2
  n24 --> n6
  n24 --> n7
  n24 --> n8
  n24 --> n9
  n24 --> n13
  n24 --> n14
  n24 --> n5
  n24 --> n12
  n24 --> n21
  n24 --> n17
  n24 --> n20
  n24 --> n19
  n24 --> n18
  n24 --> n16
  n24 --> n23
  n25 --> n3
  n27 --> n25
  n27 --> n26
  n27 --> n4
  n27 --> n17
  n29 --> n12
  n29 --> n27
  n29 --> n28
  n29 --> n1
  n29 --> n4
  n29 --> n25
  n29 --> n17
  n29 --> n0
  n29 --> n7
  n29 --> n20
  n29 --> n19
  n29 --> n18
  n29 --> n16
  n29 --> n11
  n30 --> n0
  n30 --> n1
  n30 --> n2
  n30 --> n6
  n30 --> n7
  n30 --> n8
  n30 --> n9
  n30 --> n10
  n30 --> n24
  n30 --> n12
  n30 --> n29
  n30 --> n13
  class n30 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
