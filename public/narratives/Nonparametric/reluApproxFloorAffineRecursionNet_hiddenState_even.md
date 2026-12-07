# Proof narrative — reluApproxFloorAffineRecursionNet_hiddenState_even

Root: **reluApproxFloorAffineRecursionNet_hiddenState_even** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4024` · topic `Nonparametric`
Closure: 43 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 92: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 30: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 2: reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
    · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`
    · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 1: reluApproxSignedMacroStep_exact)_
        · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
        · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
        · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
    · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 1: reluApproxSignedMacroStep_exact)_
    · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 7: reluApproxSignedMacroRecursionNet_depth, reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_realize, …)_
  ◆ `reluApproxFloorAffineFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3769`  _(also used by 7: exists_reluApproxFloorAffineRecursionNet_exactDepth, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, …)_
      ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
  ◆ `reluApproxFloorAffineFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3780`  _(also used by 7: exists_reluApproxFloorAffineRecursionNet_exactDepth, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, …)_
  ◆ `reluApproxFloorAffineUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3787`  _(also used by 7: exists_reluApproxFloorAffineRecursionNet_exactDepth, reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, …)_
  · `reluApproxFloorAffineRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3957`  _(also used by 4: reluApproxFloorAffineRecursionNet_realize, reluApproxFloorAffineRecursionNet_parameterCount, reluApproxFloorAffineRecursionNet_realize_digit_of_bounded_baseTail, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 139: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 39: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 238: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 51: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 53: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 14: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, reluApproxSignedAffineRecursionNet_realize, …)_
  · `reluApproxSignedWorkspaceEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1284`  _(also used by 4: reluApproxSignedMacroStep_exact, reluApproxSignedMacroRecursionNet_realize, reluApproxFloorTailDecoderNet_hiddenState_even, …)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 69: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
        ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`  _(also used by 1: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid)_
      ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 38: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
    ◆ `reluApproxFloorAffineState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3798`  _(also used by 7: reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_ideal_on_gap, …)_
  · `reluApproxFloorAffineRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3937`  _(also used by 7: reluApproxFloorAffineRecursionNet_realize, exists_reluApproxFloorAffineRecursionNet_exactDepth, exists_reluApproxFloorAffineBlockScheduleNet, …)_
    ◆ `reluApproxSignedMacroRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1598`  _(also used by 21: reluApproxSignedMacroRecursionNet_realize, exists_reluApproxSignedMacroRecursionNet_exactDepth, exists_reluApproxSignedMacroBlockScheduleNet, …)_
      ★ `reluApproxSignedAffineInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:984`  _(also used by 1: reluApproxSignedAffineRecursionNet_hiddenState)_
    ★ `reluApproxSignedMacroInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1580`
    · `reluApproxFeatureWorkspace` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1289`
        ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
      ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 1: reluApproxSignedMacroRecursionNet_realize)_
    ★ `reluApproxSignedMacroFeatureLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1464`  _(also used by 1: reluApproxSignedMacroStep_exact)_
    ★ `reluApproxSignedMacroUpdateLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1493`  _(also used by 1: reluApproxSignedMacroStep_exact)_
  ★ `reluApproxSignedMacroRecursionNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1654`  _(also used by 3: reluApproxSignedMacroRecursionNet_realize, reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even)_
          ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
      ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 126: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
    ★ `reluApproxFloorAffineMacro_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3808`  _(also used by 3: reluApproxFloorAffineMacro_eq_ideal_on_gap, reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxMacroRecursionFrom_floorAffine)_
  ★ `reluApproxFloorAffineMacroRecursion_eq` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3972`  _(also used by 2: reluApproxFloorAffineRecursionNet_realize, exists_reluApproxFloorAffineRecursionNet_exactDepth)_
★ `reluApproxFloorAffineRecursionNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4024` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["▣ FullyConnectedReLUNet"]
  n3["· reluApproxSignedAffineInputLayer"]
  n4["· reluApproxSignedMacroInputLayer"]
  n5["· reluApproxSignedMacroFeatureLayer"]
  n6["· reluApproxSignedMacroUpdatePosRow"]
  n7["· reluApproxSignedMacroUpdateNegRow"]
  n8["· reluApproxSignedMacroUpdateStateRows"]
  n9["· reluApproxSignedMacroUpdateLayer"]
  n10["· reluApproxSignedMacroRecursionNet"]
  n11["◆ reluApproxFloorAffineFeatureMatrix"]
  n12["◆ reluApproxTruncatedFloorNet"]
  n13["◆ reluApproxFloorAffineFeatureBias"]
  n14["◆ reluApproxFloorAffineUpdateMatrix"]
  n15["· reluApproxFloorAffineRecursionNet"]
  n16["◆ relu"]
  n17["◆ reluVec"]
  n18["◆ apply"]
  n19["◆ reluApply"]
  n20["◆ hiddenState"]
  n21["· reluApproxSignedEncode"]
  n22["· reluApproxSignedWorkspaceEncode"]
  n23["◆ reluApproxFiniteAffineMap"]
  n24["◆ reluStepFunctionApprox"]
  n25["◆ truncatedFloorReLUFunction"]
  n26["◆ reluApproxFloorAffineState"]
  n27["· reluApproxFloorAffineRecursion"]
  n28["◆ reluApproxSignedMacroRecursion"]
  n29["★ reluApproxSignedAffineInputLayer_reluApply"]
  n30["★ reluApproxSignedMacroInputLayer_reluApply"]
  n31["· reluApproxFeatureWorkspace"]
  n32["★ reluApproxSignedEncode_sub"]
  n33["★ reluApprox_sum_signedEncode"]
  n34["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n35["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n36["★ reluApproxSignedMacroRecursionNet_hiddenState_even"]
  n37["▣ OneHiddenReLUNet"]
  n38["◆ realize"]
  n39["★ reluApproxTruncatedFloorNet_realize"]
  n40["★ reluApproxFloorAffineMacro_exact"]
  n41["★ reluApproxFloorAffineMacroRecursion_eq"]
  n42["★ reluApproxFloorAffineRecursionNet_hiddenState_even"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n3 --> n0
  n4 --> n1
  n4 --> n3
  n4 --> n0
  n5 --> n1
  n5 --> n0
  n8 --> n6
  n8 --> n7
  n9 --> n1
  n9 --> n8
  n9 --> n0
  n9 --> n6
  n9 --> n7
  n10 --> n2
  n10 --> n4
  n10 --> n5
  n10 --> n9
  n12 --> n2
  n12 --> n0
  n13 --> n12
  n13 --> n0
  n14 --> n12
  n15 --> n0
  n15 --> n2
  n15 --> n10
  n15 --> n11
  n15 --> n13
  n15 --> n14
  n17 --> n16
  n18 --> n1
  n18 --> n0
  n19 --> n1
  n19 --> n17
  n19 --> n18
  n20 --> n2
  n20 --> n19
  n21 --> n16
  n22 --> n21
  n24 --> n16
  n25 --> n24
  n26 --> n0
  n26 --> n23
  n26 --> n25
  n27 --> n0
  n27 --> n23
  n27 --> n26
  n28 --> n23
  n28 --> n16
  n29 --> n3
  n29 --> n19
  n29 --> n21
  n29 --> n23
  n29 --> n18
  n29 --> n17
  n29 --> n16
  n30 --> n4
  n30 --> n19
  n30 --> n22
  n30 --> n23
  n30 --> n29
  n30 --> n18
  n30 --> n17
  n30 --> n16
  n31 --> n16
  n31 --> n22
  n31 --> n21
  n32 --> n16
  n33 --> n21
  n33 --> n18
  n33 --> n16
  n33 --> n32
  n34 --> n5
  n34 --> n19
  n34 --> n22
  n34 --> n31
  n34 --> n23
  n34 --> n18
  n34 --> n17
  n34 --> n16
  n34 --> n0
  n34 --> n33
  n35 --> n9
  n35 --> n19
  n35 --> n31
  n35 --> n22
  n35 --> n23
  n35 --> n16
  n35 --> n0
  n35 --> n18
  n36 --> n10
  n36 --> n20
  n36 --> n22
  n36 --> n28
  n36 --> n4
  n36 --> n19
  n36 --> n23
  n36 --> n30
  n36 --> n5
  n36 --> n9
  n36 --> n31
  n36 --> n34
  n36 --> n16
  n36 --> n35
  n37 --> n1
  n38 --> n37
  n38 --> n16
  n38 --> n18
  n39 --> n12
  n39 --> n38
  n39 --> n25
  n39 --> n16
  n39 --> n20
  n39 --> n19
  n39 --> n17
  n39 --> n18
  n39 --> n24
  n40 --> n0
  n40 --> n23
  n40 --> n14
  n40 --> n16
  n40 --> n11
  n40 --> n13
  n40 --> n26
  n40 --> n21
  n40 --> n12
  n40 --> n25
  n40 --> n39
  n40 --> n38
  n40 --> n20
  n40 --> n19
  n40 --> n17
  n40 --> n18
  n40 --> n33
  n41 --> n0
  n41 --> n28
  n41 --> n11
  n41 --> n13
  n41 --> n14
  n41 --> n27
  n41 --> n40
  n41 --> n15
  n42 --> n0
  n42 --> n15
  n42 --> n20
  n42 --> n22
  n42 --> n27
  n42 --> n36
  n42 --> n11
  n42 --> n13
  n42 --> n14
  n42 --> n41
  class n42 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
