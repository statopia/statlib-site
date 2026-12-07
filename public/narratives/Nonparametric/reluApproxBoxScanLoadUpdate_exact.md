# Proof narrative — reluApproxBoxScanLoadUpdate_exact

Root: **reluApproxBoxScanLoadUpdate_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2806` · topic `Nonparametric`
Closure: 17 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 77: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
  ◆ `reluApproxBoxScanStateSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2524`  _(also used by 9: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanLoadFeatureBias, reluApproxBoxScanAccFeatureMatrix, …)_
  ◆ `reluApproxBoxScanFeatureSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2529`  _(also used by 8: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanLoadFeatureBias, reluApproxBoxScanAccFeatureMatrix, …)_
    · `reluApproxBoxScanDecodeRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2580`  _(also used by 2: reluApproxBoxScanAccUpdateMatrix, reluApproxBoxScanDecodeRow_dot_accFeatures)_
  · `reluApproxBoxScanLoadUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2590`
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 147: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 18: reluApprox_sum_signedEncode, reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, …)_
  · `reluApproxBoxScanLoadFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2641`  _(also used by 2: reluApproxBoxScanLoadFeatures_exact, reluApproxBoxScanDecodeRow_dot_accFeatures)_
  · `reluApproxBoxScanState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2534`  _(also used by 1: reluApproxBoxScanAccUpdate_exact)_
  · `reluApproxBoxViolation` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2005`  _(also used by 10: reluApproxBoxGate, reluApproxBoxViolation_nonneg, abs_reluApproxBoxGate_le_abs, …)_
  · `reluApproxBoxScanLoadedState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2541`  _(also used by 2: reluApproxBoxScanAccFeatures_exact, reluApproxBoxScanAccUpdate_exact)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
  ★ `reluApproxBoxScanDecodeRow_dot_loadFeatures` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2764`  _(also used by 1: reluApproxBoxScanDecodeRow_dot_accFeatures)_
★ `reluApproxBoxScanLoadUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2806` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ reluApproxFiniteAffineMap"]
  n1["◆ reluApproxBoxScanStateSize"]
  n2["◆ reluApproxBoxScanFeatureSize"]
  n3["· reluApproxBoxScanDecodeRow"]
  n4["· reluApproxBoxScanLoadUpdateMatrix"]
  n5["◆ relu"]
  n6["· reluApproxSignedEncode"]
  n7["· reluApproxBoxScanLoadFeatures"]
  n8["· reluApproxBoxScanState"]
  n9["· reluApproxBoxViolation"]
  n10["· reluApproxBoxScanLoadedState"]
  n11["◆ bias"]
  n12["▣ DenseLayer"]
  n13["◆ apply"]
  n14["★ reluApproxSignedEncode_sub"]
  n15["★ reluApproxBoxScanDecodeRow_dot_loadFeatures"]
  n16["★ reluApproxBoxScanLoadUpdate_exact"]
  n2 --> n1
  n3 --> n1
  n3 --> n2
  n4 --> n1
  n4 --> n2
  n4 --> n3
  n6 --> n5
  n7 --> n1
  n7 --> n2
  n7 --> n6
  n7 --> n5
  n8 --> n1
  n9 --> n5
  n10 --> n1
  n10 --> n9
  n10 --> n5
  n12 --> n11
  n13 --> n12
  n13 --> n11
  n14 --> n5
  n15 --> n1
  n15 --> n2
  n15 --> n3
  n15 --> n7
  n15 --> n5
  n15 --> n13
  n15 --> n14
  n16 --> n0
  n16 --> n4
  n16 --> n7
  n16 --> n8
  n16 --> n10
  n16 --> n1
  n16 --> n15
  n16 --> n13
  n16 --> n2
  n16 --> n9
  n16 --> n5
  class n16 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
