# Proof narrative — reluApproxBoxScanLoadFeatures_exact

Root: **reluApproxBoxScanLoadFeatures_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2653` · topic `Nonparametric`
Closure: 13 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `reluApproxBoxScanStateSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2524`  _(also used by 12: reluApproxBoxScanState, reluApproxBoxScanLoadedState, reluApproxBoxScanDecodeRow, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 151: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 77: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
  ◆ `reluApproxBoxScanFeatureSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2529`  _(also used by 9: reluApproxBoxScanDecodeRow, reluApproxBoxScanLoadUpdateMatrix, reluApproxBoxScanAccFeatureMatrix, …)_
  · `reluApproxBoxScanCopyRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2551`  _(also used by 8: reluApproxBoxScanAccFeatureMatrix, reluApproxBoxScanAccFeatures_exact, reluApproxVectorBoxScanLoadFeatureMatrix, …)_
  · `reluApproxBoxScanLoadFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2559`
  · `reluApproxBoxScanLoadFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2570`
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 18: reluApprox_sum_signedEncode, reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, …)_
  · `reluApproxBoxScanLoadFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2641`  _(also used by 3: reluApproxBoxScanDecodeRow_dot_loadFeatures, reluApproxBoxScanLoadUpdate_exact, reluApproxBoxScanDecodeRow_dot_accFeatures)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `reluApproxBoxScanLoadFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2653` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ reluApproxBoxScanStateSize"]
  n1["◆ relu"]
  n2["◆ reluApproxFiniteAffineMap"]
  n3["◆ reluApproxBoxScanFeatureSize"]
  n4["· reluApproxBoxScanCopyRows"]
  n5["· reluApproxBoxScanLoadFeatureMatrix"]
  n6["· reluApproxBoxScanLoadFeatureBias"]
  n7["· reluApproxSignedEncode"]
  n8["· reluApproxBoxScanLoadFeatures"]
  n9["◆ bias"]
  n10["▣ DenseLayer"]
  n11["◆ apply"]
  n12["★ reluApproxBoxScanLoadFeatures_exact"]
  n3 --> n0
  n5 --> n3
  n5 --> n0
  n5 --> n4
  n6 --> n3
  n6 --> n0
  n7 --> n1
  n8 --> n0
  n8 --> n3
  n8 --> n7
  n8 --> n1
  n10 --> n9
  n11 --> n10
  n11 --> n9
  n12 --> n0
  n12 --> n1
  n12 --> n2
  n12 --> n5
  n12 --> n6
  n12 --> n8
  n12 --> n11
  n12 --> n4
  n12 --> n3
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
