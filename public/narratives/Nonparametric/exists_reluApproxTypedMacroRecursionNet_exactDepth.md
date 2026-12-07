# Proof narrative — exists_reluApproxTypedMacroRecursionNet_exactDepth

Root: **exists_reluApproxTypedMacroRecursionNet_exactDepth** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1906` · topic `Nonparametric`
Closure: 55 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 99: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 28: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 136: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 75: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 136: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 139: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 236: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 124: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 16: reluApproxTypedMacroRecursionFrom, reluApproxTypedMacroRecursionFrom_reindex, reluApproxTypedFloorAffineDigitState, …)_
  · `reluApproxTypedMacroRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1734`
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 71: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `reluApproxSignedMacroRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1598`  _(also used by 19: exists_reluApproxSignedMacroBlockScheduleNet, reluApproxFloorTailMacroRecursion_eq, reluApproxTaylorCorrectionMacroRecursion_eq, …)_
        · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 2: reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
      · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`
      · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 1: reluApproxSignedMacroStep_exact)_
        · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
        · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
        · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
      · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 1: reluApproxSignedMacroStep_exact)_
    · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 6: reluApproxSignedMacroRecursionNet_depth, reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_parameterCount, …)_
      · `reluApproxIdentityDenseLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1768`  _(also used by 4: reluApproxPersistentNetworkOutputWrite_exact, reluApproxPersistentNetworkOutputAdd_exact, reluApproxPersistentNetworkInstructionFeatureSchedule, …)_
    ◆ `reluApproxPadDepth` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1804`  _(also used by 2: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
    ★ `reluApproxPadDepth_parameterCount` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1895`  _(also used by 2: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
    ★ `fullyConnectedReLUParameterCount_mono_width` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1900`  _(also used by 3: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, exists_reluNetworkClass_coordinateReadTentWeight_fixed_width_rate, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
          ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 39: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
        ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 50: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 51: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
            ★ `reluApproxIdentityDenseLayer_apply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1772`
          ★ `reluApproxIdentityDenseLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1777`  _(also used by 2: reluApproxPersistentNetworkOutputWrite_exact, reluApproxPersistentNetworkOutputAdd_exact)_
          ★ `fullyConnectedReLUNet_hiddenState_nonneg` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1790`  _(also used by 2: reluApproxPersistentNetworkOutputWrite_exact, reluApproxPersistentNetworkOutputAdd_exact)_
        ★ `reluApproxPadDepth_hiddenState_stable` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1837`
        ★ `reluApproxPadDepth_hiddenState_original` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1823`
      ★ `reluApproxPadDepth_hiddenState_final` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1856`
    ★ `reluApproxPadDepth_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1886`  _(also used by 2: exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
        · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 15: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, reluApproxSignedAffineRecursionNet_realize, …)_
      · `reluApproxSignedWorkspaceEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1284`  _(also used by 4: reluApproxSignedMacroStep_exact, reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, …)_
          ★ `reluApproxSignedAffineInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:984`  _(also used by 1: reluApproxSignedAffineRecursionNet_hiddenState)_
        ★ `reluApproxSignedMacroInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1580`
        · `reluApproxFeatureWorkspace` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1289`
            ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
      ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 1: reluApproxFloorAffineMacro_exact)_
        ★ `reluApproxSignedMacroFeatureLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1464`  _(also used by 1: reluApproxSignedMacroStep_exact)_
        ★ `reluApproxSignedMacroUpdateLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1493`  _(also used by 1: reluApproxSignedMacroStep_exact)_
      ★ `reluApproxSignedMacroRecursionNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1654`  _(also used by 3: reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_hiddenState_even)_
    ★ `reluApproxSignedMacroRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1728`  _(also used by 3: reluApproxFloorTailDecoderNet_realize, reluApproxTaylorCorrectionRecursionNet_realize, reluApproxFloorAffineRecursionNet_realize)_
  ★ `exists_reluApproxSignedMacroRecursionNet_exactDepth` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1937`  _(also used by 6: exists_reluApproxSignedMacroBlockScheduleNet, exists_reluApproxFloorAffineRecursionNet_exactDepth, exists_fullyConnectedReLUNet_of_macroProgram_register, …)_
  · `reluApproxTypedInputMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1775`
  · `reluApproxTypedInputBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1781`
  · `reluApproxTypedFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1786`  _(also used by 1: reluApproxTypedMacroRecursionFrom_reindex)_
  · `reluApproxTypedFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1794`  _(also used by 1: reluApproxTypedMacroRecursionFrom_reindex)_
  · `reluApproxTypedUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1800`  _(also used by 3: reluApproxTypedMacroRecursionFrom_reindex, reluApproxTypedFloorAffineDigitRecursionFrom_reindex, reluApproxTypedFloorAffineRecursion_eq_digit_of_digitBaseTail)_
  · `reluApproxTypedUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1808`  _(also used by 3: reluApproxTypedMacroRecursionFrom_reindex, reluApproxTypedFloorAffineDigitRecursionFrom_reindex, reluApproxTypedFloorAffineRecursion_eq_digit_of_digitBaseTail)_
  ★ `reluApproxTypedMacroRecursion_reindex` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1814`
★ `exists_reluApproxTypedMacroRecursionNet_exactDepth` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1906` **← headline**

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
  n9["· reluApproxTypedAffineMap"]
  n10["· reluApproxTypedMacroRecursion"]
  n11["◆ reluApproxFiniteAffineMap"]
  n12["◆ reluApproxSignedMacroRecursion"]
  n13["· reluApproxSignedAffineInputLayer"]
  n14["· reluApproxSignedMacroInputLayer"]
  n15["· reluApproxSignedMacroFeatureLayer"]
  n16["· reluApproxSignedMacroUpdatePosRow"]
  n17["· reluApproxSignedMacroUpdateNegRow"]
  n18["· reluApproxSignedMacroUpdateStateRows"]
  n19["· reluApproxSignedMacroUpdateLayer"]
  n20["· reluApproxSignedMacroRecursionNet"]
  n21["· reluApproxIdentityDenseLayer"]
  n22["◆ reluApproxPadDepth"]
  n23["★ reluApproxPadDepth_parameterCount"]
  n24["★ fullyConnectedReLUParameterCount_mono_width"]
  n25["◆ reluVec"]
  n26["◆ reluApply"]
  n27["◆ hiddenState"]
  n28["★ reluApproxIdentityDenseLayer_apply"]
  n29["★ reluApproxIdentityDenseLayer_reluApply"]
  n30["★ fullyConnectedReLUNet_hiddenState_nonneg"]
  n31["★ reluApproxPadDepth_hiddenState_stable"]
  n32["★ reluApproxPadDepth_hiddenState_original"]
  n33["★ reluApproxPadDepth_hiddenState_final"]
  n34["★ reluApproxPadDepth_realize"]
  n35["· reluApproxSignedEncode"]
  n36["· reluApproxSignedWorkspaceEncode"]
  n37["★ reluApproxSignedAffineInputLayer_reluApply"]
  n38["★ reluApproxSignedMacroInputLayer_reluApply"]
  n39["· reluApproxFeatureWorkspace"]
  n40["★ reluApproxSignedEncode_sub"]
  n41["★ reluApprox_sum_signedEncode"]
  n42["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n43["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n44["★ reluApproxSignedMacroRecursionNet_hiddenState_even"]
  n45["★ reluApproxSignedMacroRecursionNet_realize"]
  n46["★ exists_reluApproxSignedMacroRecursionNet_exactDepth"]
  n47["· reluApproxTypedInputMatrix"]
  n48["· reluApproxTypedInputBias"]
  n49["· reluApproxTypedFeatureMatrix"]
  n50["· reluApproxTypedFeatureBias"]
  n51["· reluApproxTypedUpdateMatrix"]
  n52["· reluApproxTypedUpdateBias"]
  n53["★ reluApproxTypedMacroRecursion_reindex"]
  n54["★ exists_reluApproxTypedMacroRecursionNet_exactDepth"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n5 --> n1
  n7 --> n1
  n7 --> n0
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n10 --> n9
  n10 --> n6
  n12 --> n11
  n12 --> n6
  n13 --> n1
  n13 --> n0
  n14 --> n1
  n14 --> n13
  n14 --> n0
  n15 --> n1
  n15 --> n0
  n18 --> n16
  n18 --> n17
  n19 --> n1
  n19 --> n18
  n19 --> n0
  n19 --> n16
  n19 --> n17
  n20 --> n2
  n20 --> n14
  n20 --> n15
  n20 --> n19
  n21 --> n1
  n21 --> n0
  n22 --> n2
  n22 --> n21
  n23 --> n2
  n23 --> n22
  n23 --> n3
  n23 --> n4
  n24 --> n4
  n25 --> n6
  n26 --> n1
  n26 --> n25
  n26 --> n7
  n27 --> n2
  n27 --> n26
  n28 --> n21
  n28 --> n7
  n29 --> n21
  n29 --> n26
  n29 --> n25
  n29 --> n7
  n29 --> n28
  n29 --> n6
  n30 --> n2
  n30 --> n27
  n30 --> n26
  n30 --> n25
  n30 --> n6
  n31 --> n2
  n31 --> n22
  n31 --> n27
  n31 --> n21
  n31 --> n26
  n31 --> n29
  n31 --> n30
  n32 --> n2
  n32 --> n22
  n32 --> n27
  n33 --> n2
  n33 --> n22
  n33 --> n27
  n33 --> n31
  n33 --> n32
  n34 --> n2
  n34 --> n22
  n34 --> n8
  n34 --> n33
  n35 --> n6
  n36 --> n35
  n37 --> n13
  n37 --> n26
  n37 --> n35
  n37 --> n11
  n37 --> n7
  n37 --> n25
  n37 --> n6
  n38 --> n14
  n38 --> n26
  n38 --> n36
  n38 --> n11
  n38 --> n37
  n38 --> n7
  n38 --> n25
  n38 --> n6
  n39 --> n6
  n39 --> n36
  n39 --> n35
  n40 --> n6
  n41 --> n35
  n41 --> n7
  n41 --> n6
  n41 --> n40
  n42 --> n15
  n42 --> n26
  n42 --> n36
  n42 --> n39
  n42 --> n11
  n42 --> n7
  n42 --> n25
  n42 --> n6
  n42 --> n0
  n42 --> n41
  n43 --> n19
  n43 --> n26
  n43 --> n39
  n43 --> n36
  n43 --> n11
  n43 --> n6
  n43 --> n0
  n43 --> n7
  n44 --> n20
  n44 --> n27
  n44 --> n36
  n44 --> n12
  n44 --> n14
  n44 --> n26
  n44 --> n11
  n44 --> n38
  n44 --> n15
  n44 --> n19
  n44 --> n39
  n44 --> n42
  n44 --> n6
  n44 --> n43
  n45 --> n20
  n45 --> n8
  n45 --> n12
  n45 --> n27
  n45 --> n36
  n45 --> n44
  n45 --> n41
  n46 --> n2
  n46 --> n3
  n46 --> n4
  n46 --> n8
  n46 --> n12
  n46 --> n20
  n46 --> n22
  n46 --> n23
  n46 --> n24
  n46 --> n34
  n46 --> n45
  n53 --> n12
  n53 --> n47
  n53 --> n48
  n53 --> n49
  n53 --> n50
  n53 --> n51
  n53 --> n52
  n53 --> n10
  n53 --> n11
  n53 --> n9
  n53 --> n7
  n54 --> n2
  n54 --> n3
  n54 --> n4
  n54 --> n8
  n54 --> n10
  n54 --> n46
  n54 --> n47
  n54 --> n48
  n54 --> n49
  n54 --> n50
  n54 --> n51
  n54 --> n52
  n54 --> n7
  n54 --> n53
  class n54 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
