# Proof narrative — reluApproxBoxScanAccFeatures_exact

Root: **reluApproxBoxScanAccFeatures_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2885` · topic `Nonparametric`
Closure: 14 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 149: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 77: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
  ◆ `reluApproxBoxScanStateSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2524`  _(also used by 12: reluApproxBoxScanState, reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanLoadFeatureBias, …)_
    ◆ `reluApproxBoxScanFeatureSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2529`  _(also used by 11: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanLoadFeatureBias, reluApproxBoxScanDecodeRow, …)_
  · `reluApproxBoxScanCopyRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2551`  _(also used by 8: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanLoadFeatures_exact, reluApproxVectorBoxScanLoadFeatureMatrix, …)_
  · `reluApproxBoxScanAccFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2612`
    · `reluApproxBoxViolation` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2005`  _(also used by 11: reluApproxBoxGate, reluApproxBoxViolation_nonneg, abs_reluApproxBoxGate_le_abs, …)_
  · `reluApproxBoxScanLoadedState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2541`  _(also used by 2: reluApproxBoxScanLoadUpdate_exact, reluApproxBoxScanAccUpdate_exact)_
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 18: reluApprox_sum_signedEncode, reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, …)_
  · `reluApproxBoxScanAccFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2871`  _(also used by 2: reluApproxBoxScanDecodeRow_dot_accFeatures, reluApproxBoxScanAccUpdate_exact)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `reluApproxBoxScanAccFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2885` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ relu"]
  n1["◆ reluApproxFiniteAffineMap"]
  n2["◆ reluApproxBoxScanStateSize"]
  n3["◆ reluApproxBoxScanFeatureSize"]
  n4["· reluApproxBoxScanCopyRows"]
  n5["· reluApproxBoxScanAccFeatureMatrix"]
  n6["· reluApproxBoxViolation"]
  n7["· reluApproxBoxScanLoadedState"]
  n8["· reluApproxSignedEncode"]
  n9["· reluApproxBoxScanAccFeatures"]
  n10["◆ bias"]
  n11["▣ DenseLayer"]
  n12["◆ apply"]
  n13["★ reluApproxBoxScanAccFeatures_exact"]
  n3 --> n2
  n5 --> n3
  n5 --> n2
  n5 --> n4
  n6 --> n0
  n7 --> n2
  n7 --> n6
  n7 --> n0
  n8 --> n0
  n9 --> n2
  n9 --> n3
  n9 --> n8
  n9 --> n0
  n11 --> n10
  n12 --> n11
  n12 --> n10
  n13 --> n0
  n13 --> n1
  n13 --> n5
  n13 --> n7
  n13 --> n9
  n13 --> n2
  n13 --> n12
  n13 --> n4
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
