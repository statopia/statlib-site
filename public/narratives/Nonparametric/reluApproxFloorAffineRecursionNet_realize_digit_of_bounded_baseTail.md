# Proof narrative — reluApproxFloorAffineRecursionNet_realize_digit_of_bounded_baseTail

Root: **reluApproxFloorAffineRecursionNet_realize_digit_of_bounded_baseTail** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4383` · topic `Nonparametric`
Closure: 55 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 87: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 67: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 138: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
        ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`
      ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 36: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
    ◆ `reluApproxFloorAffineState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3798`  _(also used by 6: reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_ideal_on_gap, …)_
  · `reluApproxFloorAffineRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3937`  _(also used by 5: reluApproxFloorAffineRecursionNet_hiddenState_even, exists_reluApproxFloorAffineRecursionNet_exactDepth, exists_reluApproxFloorAffineBlockScheduleNet, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 29: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 141: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 2: reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
      · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`
      · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 1: reluApproxSignedMacroStep_exact)_
        · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
        · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
        · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
      · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 1: reluApproxSignedMacroStep_exact)_
    · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 6: reluApproxSignedMacroRecursionNet_depth, reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_parameterCount, …)_
    ◆ `reluApproxFloorAffineFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3769`  _(also used by 8: reluApproxFloorAffineRecursionNet_hiddenState_even, exists_reluApproxFloorAffineRecursionNet_exactDepth, reluApproxFloorAffineMacro_eq_ideal_on_gap, …)_
      ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
    ◆ `reluApproxFloorAffineFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3780`  _(also used by 8: reluApproxFloorAffineRecursionNet_hiddenState_even, exists_reluApproxFloorAffineRecursionNet_exactDepth, reluApproxFloorAffineMacro_eq_ideal_on_gap, …)_
    ◆ `reluApproxFloorAffineUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3787`  _(also used by 8: reluApproxFloorAffineRecursionNet_hiddenState_even, exists_reluApproxFloorAffineRecursionNet_exactDepth, reluApproxFloorAffineMacro_eq_ideal_on_gap, …)_
  · `reluApproxFloorAffineRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3957`  _(also used by 3: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_parameterCount, reluApproxFloorAffineRecursionNet_realize_ideal_on_gap)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 218: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 121: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxFloorAffineDigitState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4294`  _(also used by 4: reluApproxFloorAffineDigitRecursionFrom, reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_digitBaseTail, …)_
  · `reluApproxFloorAffineDigitRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4301`
      ◆ `reluApproxSignedMacroRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1598`  _(also used by 20: exists_reluApproxSignedMacroRecursionNet_exactDepth, exists_reluApproxSignedMacroBlockScheduleNet, reluApproxFloorTailMacroRecursion_eq, …)_
        ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 38: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
        ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 50: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 52: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
        · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 14: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, reluApproxSignedAffineRecursionNet_realize, …)_
      · `reluApproxSignedWorkspaceEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1284`  _(also used by 4: reluApproxSignedMacroStep_exact, reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, …)_
          ★ `reluApproxSignedAffineInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:984`  _(also used by 1: reluApproxSignedAffineRecursionNet_hiddenState)_
        ★ `reluApproxSignedMacroInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1580`
        · `reluApproxFeatureWorkspace` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1289`
            ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
      ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`
        ★ `reluApproxSignedMacroFeatureLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1464`  _(also used by 1: reluApproxSignedMacroStep_exact)_
        ★ `reluApproxSignedMacroUpdateLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1493`  _(also used by 1: reluApproxSignedMacroStep_exact)_
      ★ `reluApproxSignedMacroRecursionNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1654`  _(also used by 3: reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_hiddenState_even)_
    ★ `reluApproxSignedMacroRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1728`  _(also used by 3: exists_reluApproxSignedMacroRecursionNet_exactDepth, reluApproxFloorTailDecoderNet_realize, reluApproxTaylorCorrectionRecursionNet_realize)_
        ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
      ★ `reluApproxFloorAffineMacro_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3808`  _(also used by 3: reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxMacroRecursionFrom_floorAffine)_
    ★ `reluApproxFloorAffineMacroRecursion_eq` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3972`  _(also used by 2: reluApproxFloorAffineRecursionNet_hiddenState_even, exists_reluApproxFloorAffineRecursionNet_exactDepth)_
  ★ `reluApproxFloorAffineRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4050`  _(also used by 1: reluApproxFloorAffineRecursionNet_realize_ideal_on_gap)_
      ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
        ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
      ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 102: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 138: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, …)_
    ★ `reluApprox_recursiveBaseTail_floorDigit_exact_on_gap` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30119`  _(also used by 5: reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_digitBaseTail, …)_
  ★ `reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4320`
★ `reluApproxFloorAffineRecursionNet_realize_digit_of_bounded_baseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4383` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["◆ reluApproxFiniteAffineMap"]
  n2["◆ relu"]
  n3["◆ reluStepFunctionApprox"]
  n4["◆ truncatedFloorReLUFunction"]
  n5["◆ reluApproxFloorAffineState"]
  n6["· reluApproxFloorAffineRecursion"]
  n7["▣ DenseLayer"]
  n8["▣ FullyConnectedReLUNet"]
  n9["· reluApproxSignedAffineInputLayer"]
  n10["· reluApproxSignedMacroInputLayer"]
  n11["· reluApproxSignedMacroFeatureLayer"]
  n12["· reluApproxSignedMacroUpdatePosRow"]
  n13["· reluApproxSignedMacroUpdateNegRow"]
  n14["· reluApproxSignedMacroUpdateStateRows"]
  n15["· reluApproxSignedMacroUpdateLayer"]
  n16["· reluApproxSignedMacroRecursionNet"]
  n17["◆ reluApproxFloorAffineFeatureMatrix"]
  n18["◆ reluApproxTruncatedFloorNet"]
  n19["◆ reluApproxFloorAffineFeatureBias"]
  n20["◆ reluApproxFloorAffineUpdateMatrix"]
  n21["· reluApproxFloorAffineRecursionNet"]
  n22["▣ OneHiddenReLUNet"]
  n23["◆ apply"]
  n24["◆ realize"]
  n25["◆ reluApproxFloorAffineDigitState"]
  n26["· reluApproxFloorAffineDigitRecursion"]
  n27["◆ reluApproxSignedMacroRecursion"]
  n28["◆ reluVec"]
  n29["◆ reluApply"]
  n30["◆ hiddenState"]
  n31["· reluApproxSignedEncode"]
  n32["· reluApproxSignedWorkspaceEncode"]
  n33["★ reluApproxSignedAffineInputLayer_reluApply"]
  n34["★ reluApproxSignedMacroInputLayer_reluApply"]
  n35["· reluApproxFeatureWorkspace"]
  n36["★ reluApproxSignedEncode_sub"]
  n37["★ reluApprox_sum_signedEncode"]
  n38["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n39["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n40["★ reluApproxSignedMacroRecursionNet_hiddenState_even"]
  n41["★ reluApproxSignedMacroRecursionNet_realize"]
  n42["★ reluApproxTruncatedFloorNet_realize"]
  n43["★ reluApproxFloorAffineMacro_exact"]
  n44["★ reluApproxFloorAffineMacroRecursion_eq"]
  n45["★ reluApproxFloorAffineRecursionNet_realize"]
  n46["◆ awayFromFiniteIntegerGrid"]
  n47["◆ parameterCount"]
  n48["◆ FunctionClass"]
  n49["◆ reluNetworkClass"]
  n50["◆ fullyConnectedReLUParameterCount"]
  n51["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n52["★ reluApprox_recursiveBaseTail_floorDigit_exact_on_gap"]
  n53["★ reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail"]
  n54["★ reluApproxFloorAffineRecursionNet_realize_digit_of_bounded_baseTail"]
  n3 --> n2
  n4 --> n3
  n5 --> n0
  n5 --> n1
  n5 --> n4
  n6 --> n0
  n6 --> n1
  n6 --> n5
  n7 --> n0
  n8 --> n7
  n9 --> n7
  n9 --> n0
  n10 --> n7
  n10 --> n9
  n10 --> n0
  n11 --> n7
  n11 --> n0
  n14 --> n12
  n14 --> n13
  n15 --> n7
  n15 --> n14
  n15 --> n0
  n15 --> n12
  n15 --> n13
  n16 --> n8
  n16 --> n10
  n16 --> n11
  n16 --> n15
  n18 --> n8
  n18 --> n0
  n19 --> n18
  n19 --> n0
  n20 --> n18
  n21 --> n0
  n21 --> n8
  n21 --> n16
  n21 --> n17
  n21 --> n19
  n21 --> n20
  n22 --> n7
  n23 --> n7
  n23 --> n0
  n24 --> n22
  n24 --> n2
  n24 --> n23
  n25 --> n0
  n25 --> n1
  n26 --> n0
  n26 --> n1
  n26 --> n25
  n27 --> n1
  n27 --> n2
  n28 --> n2
  n29 --> n7
  n29 --> n28
  n29 --> n23
  n30 --> n8
  n30 --> n29
  n31 --> n2
  n32 --> n31
  n33 --> n9
  n33 --> n29
  n33 --> n31
  n33 --> n1
  n33 --> n23
  n33 --> n28
  n33 --> n2
  n34 --> n10
  n34 --> n29
  n34 --> n32
  n34 --> n1
  n34 --> n33
  n34 --> n23
  n34 --> n28
  n34 --> n2
  n35 --> n2
  n35 --> n32
  n35 --> n31
  n36 --> n2
  n37 --> n31
  n37 --> n23
  n37 --> n2
  n37 --> n36
  n38 --> n11
  n38 --> n29
  n38 --> n32
  n38 --> n35
  n38 --> n1
  n38 --> n23
  n38 --> n28
  n38 --> n2
  n38 --> n0
  n38 --> n37
  n39 --> n15
  n39 --> n29
  n39 --> n35
  n39 --> n32
  n39 --> n1
  n39 --> n2
  n39 --> n0
  n39 --> n23
  n40 --> n16
  n40 --> n30
  n40 --> n32
  n40 --> n27
  n40 --> n10
  n40 --> n29
  n40 --> n1
  n40 --> n34
  n40 --> n11
  n40 --> n15
  n40 --> n35
  n40 --> n38
  n40 --> n2
  n40 --> n39
  n41 --> n16
  n41 --> n24
  n41 --> n27
  n41 --> n30
  n41 --> n32
  n41 --> n40
  n41 --> n37
  n42 --> n18
  n42 --> n24
  n42 --> n4
  n42 --> n2
  n42 --> n30
  n42 --> n29
  n42 --> n28
  n42 --> n23
  n42 --> n3
  n43 --> n0
  n43 --> n1
  n43 --> n20
  n43 --> n2
  n43 --> n17
  n43 --> n19
  n43 --> n5
  n43 --> n31
  n43 --> n18
  n43 --> n4
  n43 --> n42
  n43 --> n24
  n43 --> n30
  n43 --> n29
  n43 --> n28
  n43 --> n23
  n43 --> n37
  n44 --> n0
  n44 --> n27
  n44 --> n17
  n44 --> n19
  n44 --> n20
  n44 --> n6
  n44 --> n43
  n44 --> n21
  n45 --> n0
  n45 --> n21
  n45 --> n24
  n45 --> n6
  n45 --> n41
  n45 --> n44
  n47 --> n7
  n49 --> n47
  n49 --> n48
  n49 --> n8
  n49 --> n24
  n51 --> n4
  n51 --> n49
  n51 --> n50
  n51 --> n46
  n51 --> n8
  n51 --> n47
  n51 --> n24
  n51 --> n0
  n51 --> n2
  n51 --> n30
  n51 --> n29
  n51 --> n28
  n51 --> n23
  n51 --> n3
  n52 --> n46
  n52 --> n4
  n52 --> n49
  n52 --> n50
  n52 --> n51
  n52 --> n23
  n53 --> n0
  n53 --> n6
  n53 --> n26
  n53 --> n52
  n53 --> n5
  n53 --> n25
  n54 --> n0
  n54 --> n6
  n54 --> n21
  n54 --> n24
  n54 --> n26
  n54 --> n45
  n54 --> n53
  class n54 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
