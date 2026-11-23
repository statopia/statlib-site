# Proof narrative — reluApproxSignedMacroStep_exact

Root: **reluApproxSignedMacroStep_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1554` · topic `Nonparametric`
Closure: 20 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 102: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 34: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
    · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
    · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
  · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 2: reluApproxSignedMacroRecursionNet, reluApproxSignedMacroRecursionNet_hiddenState_even)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 146: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 43: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 225: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 56: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 2: reluApproxSignedMacroRecursionNet, reluApproxSignedMacroRecursionNet_hiddenState_even)_
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 16: reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, …)_
  · `reluApproxSignedWorkspaceEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1284`  _(also used by 6: reluApproxSignedMacroInputLayer_reluApply, reluApproxSignedMacroRecursionNet_hiddenState_even, reluApproxSignedMacroRecursionNet_realize, …)_
  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 75: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    · `reluApproxFeatureWorkspace` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1289`  _(also used by 1: reluApproxSignedMacroRecursionNet_hiddenState_even)_
      ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
    ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 2: reluApproxSignedMacroRecursionNet_realize, reluApproxFloorAffineMacro_exact)_
  ★ `reluApproxSignedMacroFeatureLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1464`  _(also used by 1: reluApproxSignedMacroRecursionNet_hiddenState_even)_
  ★ `reluApproxSignedMacroUpdateLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1493`  _(also used by 1: reluApproxSignedMacroRecursionNet_hiddenState_even)_
★ `reluApproxSignedMacroStep_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1554` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["· reluApproxSignedMacroUpdatePosRow"]
  n3["· reluApproxSignedMacroUpdateNegRow"]
  n4["· reluApproxSignedMacroUpdateStateRows"]
  n5["· reluApproxSignedMacroUpdateLayer"]
  n6["◆ relu"]
  n7["◆ reluVec"]
  n8["◆ apply"]
  n9["◆ reluApply"]
  n10["· reluApproxSignedMacroFeatureLayer"]
  n11["· reluApproxSignedEncode"]
  n12["· reluApproxSignedWorkspaceEncode"]
  n13["◆ reluApproxFiniteAffineMap"]
  n14["· reluApproxFeatureWorkspace"]
  n15["★ reluApproxSignedEncode_sub"]
  n16["★ reluApprox_sum_signedEncode"]
  n17["★ reluApproxSignedMacroFeatureLayer_reluApply"]
  n18["★ reluApproxSignedMacroUpdateLayer_reluApply"]
  n19["★ reluApproxSignedMacroStep_exact"]
  n1 --> n0
  n4 --> n2
  n4 --> n3
  n5 --> n1
  n5 --> n4
  n5 --> n0
  n5 --> n2
  n5 --> n3
  n7 --> n6
  n8 --> n1
  n8 --> n0
  n9 --> n1
  n9 --> n7
  n9 --> n8
  n10 --> n1
  n10 --> n0
  n11 --> n6
  n12 --> n11
  n14 --> n6
  n14 --> n12
  n14 --> n11
  n15 --> n6
  n16 --> n11
  n16 --> n8
  n16 --> n6
  n16 --> n15
  n17 --> n10
  n17 --> n9
  n17 --> n12
  n17 --> n14
  n17 --> n13
  n17 --> n8
  n17 --> n7
  n17 --> n6
  n17 --> n0
  n17 --> n16
  n18 --> n5
  n18 --> n9
  n18 --> n14
  n18 --> n12
  n18 --> n13
  n18 --> n6
  n18 --> n0
  n18 --> n8
  n19 --> n5
  n19 --> n9
  n19 --> n10
  n19 --> n12
  n19 --> n13
  n19 --> n6
  n19 --> n17
  n19 --> n18
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
