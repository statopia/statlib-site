# Proof narrative — reluApproxFloorAffineRecursionNet_realize_ideal_on_gap

Root: **reluApproxFloorAffineRecursionNet_realize_ideal_on_gap** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4425` · topic `Nonparametric`
Closure: 54 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 87: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 67: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 138: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
      ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`
    ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 36: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
    ◆ `reluApproxFloorAffineState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3798`  _(also used by 6: reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail, …)_
  · `reluApproxFloorAffineRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3937`  _(also used by 5: reluApproxFloorAffineRecursionNet_hiddenState_even, exists_reluApproxFloorAffineRecursionNet_exactDepth, exists_reluApproxFloorAffineBlockScheduleNet, …)_
  ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 17: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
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
  · `reluApproxFloorAffineRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3957`  _(also used by 3: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_parameterCount, reluApproxFloorAffineRecursionNet_realize_digit_of_bounded_baseTail)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 219: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 121: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    · `reluApproxFloorAffineIdealState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4152`  _(also used by 1: reluApproxFloorAffineMacro_eq_ideal_on_gap)_
  · `reluApproxFloorAffineIdealRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4230`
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
  ★ `reluApproxFloorAffineRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4050`  _(also used by 1: reluApproxFloorAffineRecursionNet_realize_digit_of_bounded_baseTail)_
      ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
      ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 103: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 139: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApprox_recursiveBaseTail_floorDigit_exact_on_gap, …)_
  ★ `reluApproxFloorAffineRecursion_eq_ideal_on_gap` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4250`
★ `reluApproxFloorAffineRecursionNet_realize_ideal_on_gap` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4425` **← headline**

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
  n7["◆ awayFromFiniteIntegerGrid"]
  n8["▣ DenseLayer"]
  n9["▣ FullyConnectedReLUNet"]
  n10["· reluApproxSignedAffineInputLayer"]
  n11["· reluApproxSignedMacroInputLayer"]
  n12["· reluApproxSignedMacroFeatureLayer"]
  n13["· reluApproxSignedMacroUpdatePosRow"]
  n14["· reluApproxSignedMacroUpdateNegRow"]
  n15["· reluApproxSignedMacroUpdateStateRows"]
  n16["· reluApproxSignedMacroUpdateLayer"]
  n17["· reluApproxSignedMacroRecursionNet"]
  n18["◆ reluApproxFloorAffineFeatureMatrix"]
  n19["◆ reluApproxTruncatedFloorNet"]
  n20["◆ reluApproxFloorAffineFeatureBias"]
  n21["◆ reluApproxFloorAffineUpdateMatrix"]
  n22["· reluApproxFloorAffineRecursionNet"]
  n23["▣ OneHiddenReLUNet"]
  n24["◆ apply"]
  n25["◆ realize"]
  n26["· reluApproxFloorAffineIdealState"]
  n27["· reluApproxFloorAffineIdealRecursion"]
  n28["◆ reluApproxSignedMacroRecursion"]
  n29["◆ reluVec"]
  n30["◆ reluApply"]
  n31["◆ hiddenState"]
  n32["· reluApproxSignedEncode"]
  n33["· reluApproxSignedWorkspaceEncode"]
  n34["★ reluApproxSignedAffineInputLayer_reluApply"]
  n35["★ reluApproxSignedMacroInputLayer_reluApply"]
  n36["· reluApproxFeatureWorkspace"]
  n37["★ reluApproxSignedEncode_sub"]
  n38["★ reluApprox_sum_signedEncode"]
  n39["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n40["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n41["★ reluApproxSignedMacroRecursionNet_hiddenState_even"]
  n42["★ reluApproxSignedMacroRecursionNet_realize"]
  n43["★ reluApproxTruncatedFloorNet_realize"]
  n44["★ reluApproxFloorAffineMacro_exact"]
  n45["★ reluApproxFloorAffineMacroRecursion_eq"]
  n46["★ reluApproxFloorAffineRecursionNet_realize"]
  n47["◆ parameterCount"]
  n48["◆ FunctionClass"]
  n49["◆ reluNetworkClass"]
  n50["◆ fullyConnectedReLUParameterCount"]
  n51["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n52["★ reluApproxFloorAffineRecursion_eq_ideal_on_gap"]
  n53["★ reluApproxFloorAffineRecursionNet_realize_ideal_on_gap"]
  n3 --> n2
  n4 --> n3
  n5 --> n0
  n5 --> n1
  n5 --> n4
  n6 --> n0
  n6 --> n1
  n6 --> n5
  n8 --> n0
  n9 --> n8
  n10 --> n8
  n10 --> n0
  n11 --> n8
  n11 --> n10
  n11 --> n0
  n12 --> n8
  n12 --> n0
  n15 --> n13
  n15 --> n14
  n16 --> n8
  n16 --> n15
  n16 --> n0
  n16 --> n13
  n16 --> n14
  n17 --> n9
  n17 --> n11
  n17 --> n12
  n17 --> n16
  n19 --> n9
  n19 --> n0
  n20 --> n19
  n20 --> n0
  n21 --> n19
  n22 --> n0
  n22 --> n9
  n22 --> n17
  n22 --> n18
  n22 --> n20
  n22 --> n21
  n23 --> n8
  n24 --> n8
  n24 --> n0
  n25 --> n23
  n25 --> n2
  n25 --> n24
  n26 --> n0
  n26 --> n1
  n27 --> n0
  n27 --> n1
  n27 --> n26
  n28 --> n1
  n28 --> n2
  n29 --> n2
  n30 --> n8
  n30 --> n29
  n30 --> n24
  n31 --> n9
  n31 --> n30
  n32 --> n2
  n33 --> n32
  n34 --> n10
  n34 --> n30
  n34 --> n32
  n34 --> n1
  n34 --> n24
  n34 --> n29
  n34 --> n2
  n35 --> n11
  n35 --> n30
  n35 --> n33
  n35 --> n1
  n35 --> n34
  n35 --> n24
  n35 --> n29
  n35 --> n2
  n36 --> n2
  n36 --> n33
  n36 --> n32
  n37 --> n2
  n38 --> n32
  n38 --> n24
  n38 --> n2
  n38 --> n37
  n39 --> n12
  n39 --> n30
  n39 --> n33
  n39 --> n36
  n39 --> n1
  n39 --> n24
  n39 --> n29
  n39 --> n2
  n39 --> n0
  n39 --> n38
  n40 --> n16
  n40 --> n30
  n40 --> n36
  n40 --> n33
  n40 --> n1
  n40 --> n2
  n40 --> n0
  n40 --> n24
  n41 --> n17
  n41 --> n31
  n41 --> n33
  n41 --> n28
  n41 --> n11
  n41 --> n30
  n41 --> n1
  n41 --> n35
  n41 --> n12
  n41 --> n16
  n41 --> n36
  n41 --> n39
  n41 --> n2
  n41 --> n40
  n42 --> n17
  n42 --> n25
  n42 --> n28
  n42 --> n31
  n42 --> n33
  n42 --> n41
  n42 --> n38
  n43 --> n19
  n43 --> n25
  n43 --> n4
  n43 --> n2
  n43 --> n31
  n43 --> n30
  n43 --> n29
  n43 --> n24
  n43 --> n3
  n44 --> n0
  n44 --> n1
  n44 --> n21
  n44 --> n2
  n44 --> n18
  n44 --> n20
  n44 --> n5
  n44 --> n32
  n44 --> n19
  n44 --> n4
  n44 --> n43
  n44 --> n25
  n44 --> n31
  n44 --> n30
  n44 --> n29
  n44 --> n24
  n44 --> n38
  n45 --> n0
  n45 --> n28
  n45 --> n18
  n45 --> n20
  n45 --> n21
  n45 --> n6
  n45 --> n44
  n45 --> n22
  n46 --> n0
  n46 --> n22
  n46 --> n25
  n46 --> n6
  n46 --> n42
  n46 --> n45
  n47 --> n8
  n49 --> n47
  n49 --> n48
  n49 --> n9
  n49 --> n25
  n51 --> n4
  n51 --> n49
  n51 --> n50
  n51 --> n7
  n51 --> n9
  n51 --> n47
  n51 --> n25
  n51 --> n0
  n51 --> n2
  n51 --> n31
  n51 --> n30
  n51 --> n29
  n51 --> n24
  n51 --> n3
  n52 --> n0
  n52 --> n6
  n52 --> n7
  n52 --> n27
  n52 --> n4
  n52 --> n51
  n52 --> n5
  n52 --> n26
  n53 --> n0
  n53 --> n6
  n53 --> n7
  n53 --> n22
  n53 --> n25
  n53 --> n27
  n53 --> n46
  n53 --> n52
  class n53 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
