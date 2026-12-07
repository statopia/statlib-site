# Proof narrative — reluApproxFloorTailMacro_eq_floor_on_gap

Root: **reluApproxFloorTailMacro_eq_floor_on_gap** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3364` · topic `Nonparametric`
Closure: 28 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 76: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 103: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxTaylorCorrectionFeatureBias, reluApproxTaylorCorrectionUpdateMatrix, …)_
  · `reluApproxFloorTailUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3290`  _(also used by 2: reluApproxFloorTailDecoderNet, reluApproxFloorTailMacroRecursion_eq)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 146: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  · `reluApproxFloorTailFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3274`  _(also used by 2: reluApproxFloorTailDecoderNet, reluApproxFloorTailMacroRecursion_eq)_
  · `reluApproxFloorTailFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3283`  _(also used by 2: reluApproxFloorTailDecoderNet, reluApproxFloorTailMacroRecursion_eq)_
    ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`
  ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 36: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
  · `reluApproxFloorTailState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3303`  _(also used by 1: reluApproxFloorTailRecursion)_
        ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 242: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 124: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 41: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 54: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxTaylorCorrectionMacro_exact, reluApproxFloorAffineMacro_exact, …)_
    ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
  ★ `reluApproxFloorTailMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3311`  _(also used by 1: reluApproxFloorTailMacroRecursion_eq)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 103: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 139: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApprox_recursiveBaseTail_floorDigit_exact_on_gap, …)_
★ `reluApproxFloorTailMacro_eq_floor_on_gap` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3364` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ awayFromFiniteIntegerGrid"]
  n1["◆ reluApproxFiniteAffineMap"]
  n2["◆ bias"]
  n3["▣ DenseLayer"]
  n4["▣ FullyConnectedReLUNet"]
  n5["◆ reluApproxTruncatedFloorNet"]
  n6["· reluApproxFloorTailUpdateMatrix"]
  n7["◆ relu"]
  n8["· reluApproxFloorTailFeatureMatrix"]
  n9["· reluApproxFloorTailFeatureBias"]
  n10["◆ reluStepFunctionApprox"]
  n11["◆ truncatedFloorReLUFunction"]
  n12["· reluApproxFloorTailState"]
  n13["▣ OneHiddenReLUNet"]
  n14["◆ apply"]
  n15["◆ realize"]
  n16["◆ reluVec"]
  n17["◆ reluApply"]
  n18["◆ hiddenState"]
  n19["★ reluApproxTruncatedFloorNet_realize"]
  n20["★ reluApproxSignedEncode_sub"]
  n21["★ reluApproxFloorTailMacro_exact"]
  n22["◆ parameterCount"]
  n23["◆ FunctionClass"]
  n24["◆ reluNetworkClass"]
  n25["◆ fullyConnectedReLUParameterCount"]
  n26["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n27["★ reluApproxFloorTailMacro_eq_floor_on_gap"]
  n3 --> n2
  n4 --> n3
  n5 --> n4
  n5 --> n2
  n6 --> n5
  n9 --> n5
  n9 --> n2
  n10 --> n7
  n11 --> n10
  n12 --> n11
  n13 --> n3
  n14 --> n3
  n14 --> n2
  n15 --> n13
  n15 --> n7
  n15 --> n14
  n16 --> n7
  n17 --> n3
  n17 --> n16
  n17 --> n14
  n18 --> n4
  n18 --> n17
  n19 --> n5
  n19 --> n15
  n19 --> n11
  n19 --> n7
  n19 --> n18
  n19 --> n17
  n19 --> n16
  n19 --> n14
  n19 --> n10
  n20 --> n7
  n21 --> n1
  n21 --> n6
  n21 --> n7
  n21 --> n8
  n21 --> n9
  n21 --> n12
  n21 --> n19
  n21 --> n5
  n21 --> n15
  n21 --> n18
  n21 --> n17
  n21 --> n16
  n21 --> n14
  n21 --> n11
  n21 --> n20
  n22 --> n3
  n24 --> n22
  n24 --> n23
  n24 --> n4
  n24 --> n15
  n26 --> n11
  n26 --> n24
  n26 --> n25
  n26 --> n0
  n26 --> n4
  n26 --> n22
  n26 --> n15
  n26 --> n2
  n26 --> n7
  n26 --> n18
  n26 --> n17
  n26 --> n16
  n26 --> n14
  n26 --> n10
  n27 --> n0
  n27 --> n1
  n27 --> n6
  n27 --> n7
  n27 --> n8
  n27 --> n9
  n27 --> n21
  n27 --> n11
  n27 --> n26
  n27 --> n12
  class n27 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
