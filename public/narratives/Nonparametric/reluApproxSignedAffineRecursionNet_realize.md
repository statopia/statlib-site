# Proof narrative — reluApproxSignedAffineRecursionNet_realize

Root: **reluApproxSignedAffineRecursionNet_realize** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1230` · topic `Nonparametric`
Closure: 21 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 104: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 32: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 145: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 1: reluApproxSignedMacroInputLayer)_
    · `reluApproxSignedAffineTransitionLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1012`
  · `reluApproxSignedAffineRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1156`  _(also used by 3: reluApproxSignedAffineRecursionNet_depth, reluApproxSignedAffineRecursionNet_width, reluApproxSignedAffineRecursionNet_parameterCount)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 147: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 223: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 127: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 74: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
  · `reluApproxAffineRegisterRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1141`
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 42: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
  · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 15: reluApprox_sum_signedEncode, reluApproxSignedWorkspaceEncode, reluApproxFeatureWorkspace, …)_
    ★ `reluApproxSignedAffineInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:984`  _(also used by 1: reluApproxSignedMacroInputLayer_reluApply)_
  ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 15: reluApprox_sum_signedEncode, reluApproxBoxScanDecodeRow_dot_loadFeatures, reluApproxBoxScanAccUpdate_exact, …)_
    ★ `reluApproxSignedAffineTransitionLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1085`
  ★ `reluApproxSignedAffineRecursionNet_hiddenState` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1187`
★ `reluApproxSignedAffineRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1230` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["▣ FullyConnectedReLUNet"]
  n3["· reluApproxSignedAffineInputLayer"]
  n4["· reluApproxSignedAffineTransitionLayer"]
  n5["· reluApproxSignedAffineRecursionNet"]
  n6["▣ OneHiddenReLUNet"]
  n7["◆ relu"]
  n8["◆ apply"]
  n9["◆ realize"]
  n10["◆ reluApproxFiniteAffineMap"]
  n11["· reluApproxAffineRegisterRecursion"]
  n12["◆ reluVec"]
  n13["◆ reluApply"]
  n14["◆ hiddenState"]
  n15["· reluApproxSignedEncode"]
  n16["★ reluApproxSignedAffineInputLayer_reluApply"]
  n17["★ reluApproxSignedEncode_sub"]
  n18["★ reluApproxSignedAffineTransitionLayer_reluApply"]
  n19["★ reluApproxSignedAffineRecursionNet_hiddenState"]
  n20["★ reluApproxSignedAffineRecursionNet_realize"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n3 --> n0
  n4 --> n1
  n4 --> n0
  n5 --> n2
  n5 --> n3
  n5 --> n4
  n6 --> n1
  n8 --> n1
  n8 --> n0
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n11 --> n10
  n12 --> n7
  n13 --> n1
  n13 --> n12
  n13 --> n8
  n14 --> n2
  n14 --> n13
  n15 --> n7
  n16 --> n3
  n16 --> n13
  n16 --> n15
  n16 --> n10
  n16 --> n8
  n16 --> n12
  n16 --> n7
  n17 --> n7
  n18 --> n4
  n18 --> n13
  n18 --> n15
  n18 --> n10
  n18 --> n8
  n18 --> n12
  n18 --> n7
  n18 --> n17
  n19 --> n5
  n19 --> n14
  n19 --> n15
  n19 --> n11
  n19 --> n3
  n19 --> n13
  n19 --> n10
  n19 --> n16
  n19 --> n8
  n19 --> n4
  n19 --> n18
  n20 --> n5
  n20 --> n9
  n20 --> n11
  n20 --> n14
  n20 --> n15
  n20 --> n19
  n20 --> n8
  n20 --> n7
  n20 --> n17
  class n20 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
