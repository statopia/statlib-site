# Proof narrative — reluApproxTaylorCorrectionRecursionNet_realize

Root: **reluApproxTaylorCorrectionRecursionNet_realize** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3731` · topic `Nonparametric`
Closure: 44 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 97: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 30: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 2: reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
      · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`
      · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 1: reluApproxSignedMacroStep_exact)_
        · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
        · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
        · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
      · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 1: reluApproxSignedMacroStep_exact)_
    · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 6: reluApproxSignedMacroRecursionNet_depth, reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_parameterCount, …)_
    · `reluApproxTaylorCorrectionFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3488`
      ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
    · `reluApproxTaylorCorrectionFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3502`
    · `reluApproxTaylorCorrectionUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3511`
  · `reluApproxTaylorCorrectionRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3657`  _(also used by 2: reluApproxTaylorCorrectionRecursionNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_parameterCount)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 139: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 238: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 124: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 70: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
        ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`  _(also used by 1: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid)_
      ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 38: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
    · `reluApproxTaylorCorrectionState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3531`
  · `reluApproxTaylorCorrectionRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3639`  _(also used by 1: reluApproxTaylorCorrectionRecursionNet_hiddenState_even)_
    ◆ `reluApproxSignedMacroRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1598`  _(also used by 20: exists_reluApproxSignedMacroRecursionNet_exactDepth, exists_reluApproxSignedMacroBlockScheduleNet, reluApproxFloorTailMacroRecursion_eq, …)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 39: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 51: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 53: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 15: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, reluApproxSignedAffineRecursionNet_realize, …)_
    · `reluApproxSignedWorkspaceEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1284`  _(also used by 4: reluApproxSignedMacroStep_exact, reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, …)_
        ★ `reluApproxSignedAffineInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:984`  _(also used by 1: reluApproxSignedAffineRecursionNet_hiddenState)_
      ★ `reluApproxSignedMacroInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1580`
      · `reluApproxFeatureWorkspace` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1289`
      ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 15: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
    ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 1: reluApproxFloorAffineMacro_exact)_
      ★ `reluApproxSignedMacroFeatureLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1464`  _(also used by 1: reluApproxSignedMacroStep_exact)_
      ★ `reluApproxSignedMacroUpdateLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1493`  _(also used by 1: reluApproxSignedMacroStep_exact)_
    ★ `reluApproxSignedMacroRecursionNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1654`  _(also used by 3: reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_hiddenState_even)_
  ★ `reluApproxSignedMacroRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1728`  _(also used by 3: exists_reluApproxSignedMacroRecursionNet_exactDepth, reluApproxFloorTailDecoderNet_realize, reluApproxFloorAffineRecursionNet_realize)_
      ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxFloorAffineMacro_exact, …)_
    ★ `reluApproxTaylorCorrectionMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3542`
  ★ `reluApproxTaylorCorrectionMacroRecursion_eq` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3669`  _(also used by 1: reluApproxTaylorCorrectionRecursionNet_hiddenState_even)_
★ `reluApproxTaylorCorrectionRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3731` **← headline**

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
  n11["· reluApproxTaylorCorrectionFeatureMatrix"]
  n12["◆ reluApproxTruncatedFloorNet"]
  n13["· reluApproxTaylorCorrectionFeatureBias"]
  n14["· reluApproxTaylorCorrectionUpdateMatrix"]
  n15["· reluApproxTaylorCorrectionRecursionNet"]
  n16["▣ OneHiddenReLUNet"]
  n17["◆ relu"]
  n18["◆ apply"]
  n19["◆ realize"]
  n20["◆ reluApproxFiniteAffineMap"]
  n21["◆ reluStepFunctionApprox"]
  n22["◆ truncatedFloorReLUFunction"]
  n23["· reluApproxTaylorCorrectionState"]
  n24["· reluApproxTaylorCorrectionRecursion"]
  n25["◆ reluApproxSignedMacroRecursion"]
  n26["◆ reluVec"]
  n27["◆ reluApply"]
  n28["◆ hiddenState"]
  n29["· reluApproxSignedEncode"]
  n30["· reluApproxSignedWorkspaceEncode"]
  n31["★ reluApproxSignedAffineInputLayer_reluApply"]
  n32["★ reluApproxSignedMacroInputLayer_reluApply"]
  n33["· reluApproxFeatureWorkspace"]
  n34["★ reluApproxSignedEncode_sub"]
  n35["★ reluApprox_sum_signedEncode"]
  n36["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n37["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n38["★ reluApproxSignedMacroRecursionNet_hiddenState_even"]
  n39["★ reluApproxSignedMacroRecursionNet_realize"]
  n40["★ reluApproxTruncatedFloorNet_realize"]
  n41["★ reluApproxTaylorCorrectionMacro_exact"]
  n42["★ reluApproxTaylorCorrectionMacroRecursion_eq"]
  n43["★ reluApproxTaylorCorrectionRecursionNet_realize"]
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
  n15 --> n2
  n15 --> n10
  n15 --> n11
  n15 --> n13
  n15 --> n14
  n16 --> n1
  n18 --> n1
  n18 --> n0
  n19 --> n16
  n19 --> n17
  n19 --> n18
  n21 --> n17
  n22 --> n21
  n23 --> n22
  n24 --> n20
  n24 --> n23
  n25 --> n20
  n25 --> n17
  n26 --> n17
  n27 --> n1
  n27 --> n26
  n27 --> n18
  n28 --> n2
  n28 --> n27
  n29 --> n17
  n30 --> n29
  n31 --> n3
  n31 --> n27
  n31 --> n29
  n31 --> n20
  n31 --> n18
  n31 --> n26
  n31 --> n17
  n32 --> n4
  n32 --> n27
  n32 --> n30
  n32 --> n20
  n32 --> n31
  n32 --> n18
  n32 --> n26
  n32 --> n17
  n33 --> n17
  n33 --> n30
  n33 --> n29
  n34 --> n17
  n35 --> n29
  n35 --> n18
  n35 --> n17
  n35 --> n34
  n36 --> n5
  n36 --> n27
  n36 --> n30
  n36 --> n33
  n36 --> n20
  n36 --> n18
  n36 --> n26
  n36 --> n17
  n36 --> n0
  n36 --> n35
  n37 --> n9
  n37 --> n27
  n37 --> n33
  n37 --> n30
  n37 --> n20
  n37 --> n17
  n37 --> n0
  n37 --> n18
  n38 --> n10
  n38 --> n28
  n38 --> n30
  n38 --> n25
  n38 --> n4
  n38 --> n27
  n38 --> n20
  n38 --> n32
  n38 --> n5
  n38 --> n9
  n38 --> n33
  n38 --> n36
  n38 --> n17
  n38 --> n37
  n39 --> n10
  n39 --> n19
  n39 --> n25
  n39 --> n28
  n39 --> n30
  n39 --> n38
  n39 --> n35
  n40 --> n12
  n40 --> n19
  n40 --> n22
  n40 --> n17
  n40 --> n28
  n40 --> n27
  n40 --> n26
  n40 --> n18
  n40 --> n21
  n41 --> n20
  n41 --> n14
  n41 --> n17
  n41 --> n11
  n41 --> n13
  n41 --> n23
  n41 --> n40
  n41 --> n12
  n41 --> n19
  n41 --> n28
  n41 --> n27
  n41 --> n26
  n41 --> n18
  n41 --> n22
  n41 --> n34
  n41 --> n0
  n42 --> n25
  n42 --> n11
  n42 --> n13
  n42 --> n14
  n42 --> n24
  n42 --> n41
  n42 --> n15
  n43 --> n15
  n43 --> n19
  n43 --> n24
  n43 --> n39
  n43 --> n42
  class n43 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
