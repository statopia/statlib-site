# Proof narrative — reluApproxBoxScanAccUpdate_exact

Root: **reluApproxBoxScanAccUpdate_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3027` · topic `Nonparametric`
Closure: 20 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 77: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
  ◆ `reluApproxBoxScanStateSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2524`  _(also used by 7: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanLoadFeatureBias, reluApproxBoxScanLoadUpdateMatrix, …)_
  ◆ `reluApproxBoxScanFeatureSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2529`  _(also used by 6: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanLoadFeatureBias, reluApproxBoxScanLoadUpdateMatrix, …)_
    · `reluApproxBoxScanDecodeRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2580`  _(also used by 1: reluApproxBoxScanLoadUpdateMatrix)_
  · `reluApproxBoxScanAccUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2626`
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 145: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 16: reluApprox_sum_signedEncode, reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, …)_
  · `reluApproxBoxScanAccFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2871`  _(also used by 1: reluApproxBoxScanAccFeatures_exact)_
    · `reluApproxBoxViolation` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2005`  _(also used by 10: reluApproxBoxViolation_nonneg, abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, …)_
  · `reluApproxBoxScanLoadedState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2541`  _(also used by 2: reluApproxBoxScanLoadUpdate_exact, reluApproxBoxScanAccFeatures_exact)_
  · `reluApproxBoxScanState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2534`  _(also used by 1: reluApproxBoxScanLoadUpdate_exact)_
  ◆ `reluApproxBoxGate` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2012`  _(also used by 26: abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, reluApproxBoxGate_le_of_nonneg, …)_
    · `reluApproxBoxScanLoadFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2641`  _(also used by 2: reluApproxBoxScanLoadFeatures_exact, reluApproxBoxScanLoadUpdate_exact)_
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 227: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 15: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
    ★ `reluApproxBoxScanDecodeRow_dot_loadFeatures` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2764`  _(also used by 1: reluApproxBoxScanLoadUpdate_exact)_
  ★ `reluApproxBoxScanDecodeRow_dot_accFeatures` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3012`
★ `reluApproxBoxScanAccUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3027` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ reluApproxFiniteAffineMap"]
  n1["◆ reluApproxBoxScanStateSize"]
  n2["◆ reluApproxBoxScanFeatureSize"]
  n3["· reluApproxBoxScanDecodeRow"]
  n4["· reluApproxBoxScanAccUpdateMatrix"]
  n5["◆ relu"]
  n6["· reluApproxSignedEncode"]
  n7["· reluApproxBoxScanAccFeatures"]
  n8["· reluApproxBoxViolation"]
  n9["· reluApproxBoxScanLoadedState"]
  n10["· reluApproxBoxScanState"]
  n11["◆ reluApproxBoxGate"]
  n12["· reluApproxBoxScanLoadFeatures"]
  n13["◆ bias"]
  n14["▣ DenseLayer"]
  n15["◆ apply"]
  n16["★ reluApproxSignedEncode_sub"]
  n17["★ reluApproxBoxScanDecodeRow_dot_loadFeatures"]
  n18["★ reluApproxBoxScanDecodeRow_dot_accFeatures"]
  n19["★ reluApproxBoxScanAccUpdate_exact"]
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
  n8 --> n5
  n9 --> n1
  n9 --> n8
  n9 --> n5
  n10 --> n1
  n11 --> n5
  n11 --> n8
  n12 --> n1
  n12 --> n2
  n12 --> n6
  n12 --> n5
  n14 --> n13
  n15 --> n14
  n15 --> n13
  n16 --> n5
  n17 --> n1
  n17 --> n2
  n17 --> n3
  n17 --> n12
  n17 --> n5
  n17 --> n15
  n17 --> n16
  n18 --> n1
  n18 --> n2
  n18 --> n3
  n18 --> n7
  n18 --> n12
  n18 --> n17
  n19 --> n0
  n19 --> n4
  n19 --> n7
  n19 --> n9
  n19 --> n10
  n19 --> n11
  n19 --> n1
  n19 --> n18
  n19 --> n6
  n19 --> n5
  n19 --> n15
  n19 --> n16
  n19 --> n2
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
