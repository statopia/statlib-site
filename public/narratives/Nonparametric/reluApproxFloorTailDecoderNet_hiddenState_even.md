# Proof narrative — reluApproxFloorTailDecoderNet_hiddenState_even

Root: **reluApproxFloorTailDecoderNet_hiddenState_even** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3451` · topic `Nonparametric`
Closure: 44 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 98: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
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
    · `reluApproxFloorTailInputMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3397`
    · `reluApproxFloorTailFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3274`  _(also used by 1: reluApproxFloorTailMacro_eq_floor_on_gap)_
      ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 11: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxTaylorCorrectionFeatureBias, reluApproxTaylorCorrectionUpdateMatrix, …)_
    · `reluApproxFloorTailFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3283`  _(also used by 1: reluApproxFloorTailMacro_eq_floor_on_gap)_
    · `reluApproxFloorTailUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3290`  _(also used by 1: reluApproxFloorTailMacro_eq_floor_on_gap)_
  · `reluApproxFloorTailDecoderNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3403`  _(also used by 2: reluApproxFloorTailDecoderNet_realize, reluApproxFloorTailDecoderNet_parameterCount)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 139: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 39: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 238: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 51: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 53: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 15: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, reluApproxSignedAffineRecursionNet_realize, …)_
  · `reluApproxSignedWorkspaceEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1284`  _(also used by 4: reluApproxSignedMacroStep_exact, reluApproxSignedMacroRecursionNet_realize, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, …)_
        ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`  _(also used by 1: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid)_
      ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 38: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
    · `reluApproxFloorTailState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3303`  _(also used by 1: reluApproxFloorTailMacro_eq_floor_on_gap)_
  · `reluApproxFloorTailRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3388`  _(also used by 1: reluApproxFloorTailDecoderNet_realize)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 70: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `reluApproxSignedMacroRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1598`  _(also used by 21: reluApproxSignedMacroRecursionNet_realize, exists_reluApproxSignedMacroRecursionNet_exactDepth, exists_reluApproxSignedMacroBlockScheduleNet, …)_
      ★ `reluApproxSignedAffineInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:984`  _(also used by 1: reluApproxSignedAffineRecursionNet_hiddenState)_
    ★ `reluApproxSignedMacroInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1580`
    · `reluApproxFeatureWorkspace` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1289`
      ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 15: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
      ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 2: reluApproxSignedMacroRecursionNet_realize, reluApproxFloorAffineMacro_exact)_
    ★ `reluApproxSignedMacroFeatureLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1464`  _(also used by 1: reluApproxSignedMacroStep_exact)_
    ★ `reluApproxSignedMacroUpdateLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1493`  _(also used by 1: reluApproxSignedMacroStep_exact)_
  ★ `reluApproxSignedMacroRecursionNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1654`  _(also used by 3: reluApproxSignedMacroRecursionNet_realize, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_hiddenState_even)_
          ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
      ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 126: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxTaylorCorrectionMacro_exact, reluApproxFloorAffineMacro_exact, …)_
    ★ `reluApproxFloorTailMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3311`  _(also used by 1: reluApproxFloorTailMacro_eq_floor_on_gap)_
  ★ `reluApproxFloorTailMacroRecursion_eq` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3414`  _(also used by 1: reluApproxFloorTailDecoderNet_realize)_
★ `reluApproxFloorTailDecoderNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3451` **← headline**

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
  n11["· reluApproxFloorTailInputMatrix"]
  n12["· reluApproxFloorTailFeatureMatrix"]
  n13["◆ reluApproxTruncatedFloorNet"]
  n14["· reluApproxFloorTailFeatureBias"]
  n15["· reluApproxFloorTailUpdateMatrix"]
  n16["· reluApproxFloorTailDecoderNet"]
  n17["◆ relu"]
  n18["◆ reluVec"]
  n19["◆ apply"]
  n20["◆ reluApply"]
  n21["◆ hiddenState"]
  n22["· reluApproxSignedEncode"]
  n23["· reluApproxSignedWorkspaceEncode"]
  n24["◆ reluStepFunctionApprox"]
  n25["◆ truncatedFloorReLUFunction"]
  n26["· reluApproxFloorTailState"]
  n27["· reluApproxFloorTailRecursion"]
  n28["◆ reluApproxFiniteAffineMap"]
  n29["◆ reluApproxSignedMacroRecursion"]
  n30["★ reluApproxSignedAffineInputLayer_reluApply"]
  n31["★ reluApproxSignedMacroInputLayer_reluApply"]
  n32["· reluApproxFeatureWorkspace"]
  n33["★ reluApproxSignedEncode_sub"]
  n34["★ reluApprox_sum_signedEncode"]
  n35["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n36["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n37["★ reluApproxSignedMacroRecursionNet_hiddenState_even"]
  n38["▣ OneHiddenReLUNet"]
  n39["◆ realize"]
  n40["★ reluApproxTruncatedFloorNet_realize"]
  n41["★ reluApproxFloorTailMacro_exact"]
  n42["★ reluApproxFloorTailMacroRecursion_eq"]
  n43["★ reluApproxFloorTailDecoderNet_hiddenState_even"]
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
  n13 --> n2
  n13 --> n0
  n14 --> n13
  n14 --> n0
  n15 --> n13
  n16 --> n2
  n16 --> n10
  n16 --> n11
  n16 --> n12
  n16 --> n14
  n16 --> n15
  n18 --> n17
  n19 --> n1
  n19 --> n0
  n20 --> n1
  n20 --> n18
  n20 --> n19
  n21 --> n2
  n21 --> n20
  n22 --> n17
  n23 --> n22
  n24 --> n17
  n25 --> n24
  n26 --> n25
  n27 --> n26
  n29 --> n28
  n29 --> n17
  n30 --> n3
  n30 --> n20
  n30 --> n22
  n30 --> n28
  n30 --> n19
  n30 --> n18
  n30 --> n17
  n31 --> n4
  n31 --> n20
  n31 --> n23
  n31 --> n28
  n31 --> n30
  n31 --> n19
  n31 --> n18
  n31 --> n17
  n32 --> n17
  n32 --> n23
  n32 --> n22
  n33 --> n17
  n34 --> n22
  n34 --> n19
  n34 --> n17
  n34 --> n33
  n35 --> n5
  n35 --> n20
  n35 --> n23
  n35 --> n32
  n35 --> n28
  n35 --> n19
  n35 --> n18
  n35 --> n17
  n35 --> n0
  n35 --> n34
  n36 --> n9
  n36 --> n20
  n36 --> n32
  n36 --> n23
  n36 --> n28
  n36 --> n17
  n36 --> n0
  n36 --> n19
  n37 --> n10
  n37 --> n21
  n37 --> n23
  n37 --> n29
  n37 --> n4
  n37 --> n20
  n37 --> n28
  n37 --> n31
  n37 --> n5
  n37 --> n9
  n37 --> n32
  n37 --> n35
  n37 --> n17
  n37 --> n36
  n38 --> n1
  n39 --> n38
  n39 --> n17
  n39 --> n19
  n40 --> n13
  n40 --> n39
  n40 --> n25
  n40 --> n17
  n40 --> n21
  n40 --> n20
  n40 --> n18
  n40 --> n19
  n40 --> n24
  n41 --> n28
  n41 --> n15
  n41 --> n17
  n41 --> n12
  n41 --> n14
  n41 --> n26
  n41 --> n40
  n41 --> n13
  n41 --> n39
  n41 --> n21
  n41 --> n20
  n41 --> n18
  n41 --> n19
  n41 --> n25
  n41 --> n33
  n42 --> n29
  n42 --> n11
  n42 --> n12
  n42 --> n14
  n42 --> n15
  n42 --> n27
  n42 --> n28
  n42 --> n41
  n42 --> n16
  n43 --> n16
  n43 --> n21
  n43 --> n23
  n43 --> n27
  n43 --> n37
  n43 --> n42
  class n43 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
