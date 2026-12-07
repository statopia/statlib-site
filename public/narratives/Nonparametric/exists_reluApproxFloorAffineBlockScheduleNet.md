# Proof narrative — exists_reluApproxFloorAffineBlockScheduleNet

Root: **exists_reluApproxFloorAffineBlockScheduleNet** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4122` · topic `Nonparametric`
Closure: 59 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 90: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 28: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 133: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 74: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 135: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 137: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 236: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 121: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 69: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
        ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`  _(also used by 1: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid)_
      ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 38: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
    ◆ `reluApproxFloorAffineState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3798`  _(also used by 7: reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_ideal_on_gap, …)_
  · `reluApproxFloorAffineRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3937`  _(also used by 6: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_realize, reluApproxFloorAffineRecursion_eq_ideal_on_gap, …)_
      ◆ `reluApproxSignedMacroRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1598`  _(also used by 19: exists_reluApproxSignedMacroBlockScheduleNet, reluApproxFloorTailMacroRecursion_eq, reluApproxTaylorCorrectionMacroRecursion_eq, …)_
          · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 2: reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
        · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`
        · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 1: reluApproxSignedMacroStep_exact)_
          · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
          · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
          · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
        · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 1: reluApproxSignedMacroStep_exact)_
      · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 5: reluApproxSignedMacroRecursionNet_depth, reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_parameterCount, …)_
        · `reluApproxIdentityDenseLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1768`  _(also used by 4: reluApproxPersistentNetworkOutputWrite_exact, reluApproxPersistentNetworkOutputAdd_exact, reluApproxPersistentNetworkInstructionFeatureSchedule, …)_
      ◆ `reluApproxPadDepth` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1804`  _(also used by 2: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
      ★ `reluApproxPadDepth_parameterCount` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1895`  _(also used by 2: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
      ★ `fullyConnectedReLUParameterCount_mono_width` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1900`  _(also used by 3: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, exists_reluNetworkClass_coordinateReadTentWeight_fixed_width_rate, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
        ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 37: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
        ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 48: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
        ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 49: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
            ★ `reluApproxIdentityDenseLayer_apply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1772`
            ★ `reluApproxIdentityDenseLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1777`  _(also used by 2: reluApproxPersistentNetworkOutputWrite_exact, reluApproxPersistentNetworkOutputAdd_exact)_
            ★ `fullyConnectedReLUNet_hiddenState_nonneg` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1790`  _(also used by 2: reluApproxPersistentNetworkOutputWrite_exact, reluApproxPersistentNetworkOutputAdd_exact)_
          ★ `reluApproxPadDepth_hiddenState_stable` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1837`
          ★ `reluApproxPadDepth_hiddenState_original` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1823`
        ★ `reluApproxPadDepth_hiddenState_final` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1856`
      ★ `reluApproxPadDepth_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1886`  _(also used by 2: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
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
      ★ `reluApproxSignedMacroRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1728`  _(also used by 3: reluApproxFloorTailDecoderNet_realize, reluApproxTaylorCorrectionRecursionNet_realize, reluApproxFloorAffineRecursionNet_realize)_
    ★ `exists_reluApproxSignedMacroRecursionNet_exactDepth` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1937`  _(also used by 6: exists_reluApproxSignedMacroBlockScheduleNet, exists_fullyConnectedReLUNet_of_macroProgram_register, exists_reluApproxVectorBoxScan_then_floorAffineNet, …)_
    ◆ `reluApproxFloorAffineFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3769`  _(also used by 7: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, …)_
      ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
    ◆ `reluApproxFloorAffineFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3780`  _(also used by 7: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, …)_
    ◆ `reluApproxFloorAffineUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3787`  _(also used by 7: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, …)_
        ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
      ★ `reluApproxFloorAffineMacro_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3808`  _(also used by 3: reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxMacroRecursionFrom_floorAffine)_
      · `reluApproxFloorAffineRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3957`  _(also used by 5: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_realize, reluApproxFloorAffineRecursionNet_parameterCount, …)_
    ★ `reluApproxFloorAffineMacroRecursion_eq` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3972`  _(also used by 2: reluApproxFloorAffineRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_realize)_
  ★ `exists_reluApproxFloorAffineRecursionNet_exactDepth` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4086`
★ `exists_reluApproxFloorAffineBlockScheduleNet` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4122` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["▣ FullyConnectedReLUNet"]
  n3["◆ parameterCount"]
  n4["◆ fullyConnectedReLUParameterCount"]
  n5["▣ OneHiddenReLUNet"]
  n6["◆ relu"]
  n7["◆ apply"]
  n8["◆ realize"]
  n9["◆ reluApproxFiniteAffineMap"]
  n10["◆ reluStepFunctionApprox"]
  n11["◆ truncatedFloorReLUFunction"]
  n12["◆ reluApproxFloorAffineState"]
  n13["· reluApproxFloorAffineRecursion"]
  n14["◆ reluApproxSignedMacroRecursion"]
  n15["· reluApproxSignedAffineInputLayer"]
  n16["· reluApproxSignedMacroInputLayer"]
  n17["· reluApproxSignedMacroFeatureLayer"]
  n18["· reluApproxSignedMacroUpdatePosRow"]
  n19["· reluApproxSignedMacroUpdateNegRow"]
  n20["· reluApproxSignedMacroUpdateStateRows"]
  n21["· reluApproxSignedMacroUpdateLayer"]
  n22["· reluApproxSignedMacroRecursionNet"]
  n23["· reluApproxIdentityDenseLayer"]
  n24["◆ reluApproxPadDepth"]
  n25["★ reluApproxPadDepth_parameterCount"]
  n26["★ fullyConnectedReLUParameterCount_mono_width"]
  n27["◆ reluVec"]
  n28["◆ reluApply"]
  n29["◆ hiddenState"]
  n30["★ reluApproxIdentityDenseLayer_apply"]
  n31["★ reluApproxIdentityDenseLayer_reluApply"]
  n32["★ fullyConnectedReLUNet_hiddenState_nonneg"]
  n33["★ reluApproxPadDepth_hiddenState_stable"]
  n34["★ reluApproxPadDepth_hiddenState_original"]
  n35["★ reluApproxPadDepth_hiddenState_final"]
  n36["★ reluApproxPadDepth_realize"]
  n37["· reluApproxSignedEncode"]
  n38["· reluApproxSignedWorkspaceEncode"]
  n39["★ reluApproxSignedAffineInputLayer_reluApply"]
  n40["★ reluApproxSignedMacroInputLayer_reluApply"]
  n41["· reluApproxFeatureWorkspace"]
  n42["★ reluApproxSignedEncode_sub"]
  n43["★ reluApprox_sum_signedEncode"]
  n44["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n45["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n46["★ reluApproxSignedMacroRecursionNet_hiddenState_even"]
  n47["★ reluApproxSignedMacroRecursionNet_realize"]
  n48["★ exists_reluApproxSignedMacroRecursionNet_exactDepth"]
  n49["◆ reluApproxFloorAffineFeatureMatrix"]
  n50["◆ reluApproxTruncatedFloorNet"]
  n51["◆ reluApproxFloorAffineFeatureBias"]
  n52["◆ reluApproxFloorAffineUpdateMatrix"]
  n53["★ reluApproxTruncatedFloorNet_realize"]
  n54["★ reluApproxFloorAffineMacro_exact"]
  n55["· reluApproxFloorAffineRecursionNet"]
  n56["★ reluApproxFloorAffineMacroRecursion_eq"]
  n57["★ exists_reluApproxFloorAffineRecursionNet_exactDepth"]
  n58["★ exists_reluApproxFloorAffineBlockScheduleNet"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n5 --> n1
  n7 --> n1
  n7 --> n0
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n10 --> n6
  n11 --> n10
  n12 --> n0
  n12 --> n9
  n12 --> n11
  n13 --> n0
  n13 --> n9
  n13 --> n12
  n14 --> n9
  n14 --> n6
  n15 --> n1
  n15 --> n0
  n16 --> n1
  n16 --> n15
  n16 --> n0
  n17 --> n1
  n17 --> n0
  n20 --> n18
  n20 --> n19
  n21 --> n1
  n21 --> n20
  n21 --> n0
  n21 --> n18
  n21 --> n19
  n22 --> n2
  n22 --> n16
  n22 --> n17
  n22 --> n21
  n23 --> n1
  n23 --> n0
  n24 --> n2
  n24 --> n23
  n25 --> n2
  n25 --> n24
  n25 --> n3
  n25 --> n4
  n26 --> n4
  n27 --> n6
  n28 --> n1
  n28 --> n27
  n28 --> n7
  n29 --> n2
  n29 --> n28
  n30 --> n23
  n30 --> n7
  n31 --> n23
  n31 --> n28
  n31 --> n27
  n31 --> n7
  n31 --> n30
  n31 --> n6
  n32 --> n2
  n32 --> n29
  n32 --> n28
  n32 --> n27
  n32 --> n6
  n33 --> n2
  n33 --> n24
  n33 --> n29
  n33 --> n23
  n33 --> n28
  n33 --> n31
  n33 --> n32
  n34 --> n2
  n34 --> n24
  n34 --> n29
  n35 --> n2
  n35 --> n24
  n35 --> n29
  n35 --> n33
  n35 --> n34
  n36 --> n2
  n36 --> n24
  n36 --> n8
  n36 --> n35
  n37 --> n6
  n38 --> n37
  n39 --> n15
  n39 --> n28
  n39 --> n37
  n39 --> n9
  n39 --> n7
  n39 --> n27
  n39 --> n6
  n40 --> n16
  n40 --> n28
  n40 --> n38
  n40 --> n9
  n40 --> n39
  n40 --> n7
  n40 --> n27
  n40 --> n6
  n41 --> n6
  n41 --> n38
  n41 --> n37
  n42 --> n6
  n43 --> n37
  n43 --> n7
  n43 --> n6
  n43 --> n42
  n44 --> n17
  n44 --> n28
  n44 --> n38
  n44 --> n41
  n44 --> n9
  n44 --> n7
  n44 --> n27
  n44 --> n6
  n44 --> n0
  n44 --> n43
  n45 --> n21
  n45 --> n28
  n45 --> n41
  n45 --> n38
  n45 --> n9
  n45 --> n6
  n45 --> n0
  n45 --> n7
  n46 --> n22
  n46 --> n29
  n46 --> n38
  n46 --> n14
  n46 --> n16
  n46 --> n28
  n46 --> n9
  n46 --> n40
  n46 --> n17
  n46 --> n21
  n46 --> n41
  n46 --> n44
  n46 --> n6
  n46 --> n45
  n47 --> n22
  n47 --> n8
  n47 --> n14
  n47 --> n29
  n47 --> n38
  n47 --> n46
  n47 --> n43
  n48 --> n2
  n48 --> n3
  n48 --> n4
  n48 --> n8
  n48 --> n14
  n48 --> n22
  n48 --> n24
  n48 --> n25
  n48 --> n26
  n48 --> n36
  n48 --> n47
  n50 --> n2
  n50 --> n0
  n51 --> n50
  n51 --> n0
  n52 --> n50
  n53 --> n50
  n53 --> n8
  n53 --> n11
  n53 --> n6
  n53 --> n29
  n53 --> n28
  n53 --> n27
  n53 --> n7
  n53 --> n10
  n54 --> n0
  n54 --> n9
  n54 --> n52
  n54 --> n6
  n54 --> n49
  n54 --> n51
  n54 --> n12
  n54 --> n37
  n54 --> n50
  n54 --> n11
  n54 --> n53
  n54 --> n8
  n54 --> n29
  n54 --> n28
  n54 --> n27
  n54 --> n7
  n54 --> n43
  n55 --> n0
  n55 --> n2
  n55 --> n22
  n55 --> n49
  n55 --> n51
  n55 --> n52
  n56 --> n0
  n56 --> n14
  n56 --> n49
  n56 --> n51
  n56 --> n52
  n56 --> n13
  n56 --> n54
  n56 --> n55
  n57 --> n0
  n57 --> n2
  n57 --> n3
  n57 --> n4
  n57 --> n8
  n57 --> n13
  n57 --> n48
  n57 --> n49
  n57 --> n51
  n57 --> n52
  n57 --> n56
  n58 --> n0
  n58 --> n2
  n58 --> n3
  n58 --> n4
  n58 --> n8
  n58 --> n13
  n58 --> n57
  class n58 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
