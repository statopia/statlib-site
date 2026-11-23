# Proof narrative — reluApproxTypedMacroRecursionFrom_reindex

Root: **reluApproxTypedMacroRecursionFrom_reindex** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1860` · topic `Nonparametric`
Closure: 13 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 76: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 152: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxMacroRecursionFrom` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5857`  _(also used by 17: reluApproxMacroRecursionFrom_add_eq_offset, reluApproxSignedMacroRecursion_concat, reluApproxMacroRecursionFrom_concat, …)_
  · `reluApproxTypedFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1786`  _(also used by 2: reluApproxTypedMacroRecursion_reindex, exists_reluApproxTypedMacroRecursionNet_exactDepth)_
  · `reluApproxTypedFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1794`  _(also used by 2: reluApproxTypedMacroRecursion_reindex, exists_reluApproxTypedMacroRecursionNet_exactDepth)_
  · `reluApproxTypedUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1800`  _(also used by 4: reluApproxTypedMacroRecursion_reindex, exists_reluApproxTypedMacroRecursionNet_exactDepth, reluApproxTypedFloorAffineDigitRecursionFrom_reindex, …)_
  · `reluApproxTypedUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1808`  _(also used by 4: reluApproxTypedMacroRecursion_reindex, exists_reluApproxTypedMacroRecursionNet_exactDepth, reluApproxTypedFloorAffineDigitRecursionFrom_reindex, …)_
  · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 16: reluApproxTypedMacroRecursion, reluApproxTypedMacroRecursion_reindex, reluApproxTypedFloorAffineDigitState, …)_
  · `reluApproxTypedMacroRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1755`  _(also used by 6: reluApproxParallelFloorMacroRecursionFrom, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxTypedMacroRecursionFrom_equiv, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `reluApproxTypedMacroRecursionFrom_reindex` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1860` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ reluApproxFiniteAffineMap"]
  n1["◆ relu"]
  n2["◆ reluApproxMacroRecursionFrom"]
  n3["· reluApproxTypedFeatureMatrix"]
  n4["· reluApproxTypedFeatureBias"]
  n5["· reluApproxTypedUpdateMatrix"]
  n6["· reluApproxTypedUpdateBias"]
  n7["· reluApproxTypedAffineMap"]
  n8["· reluApproxTypedMacroRecursionFrom"]
  n9["◆ bias"]
  n10["▣ DenseLayer"]
  n11["◆ apply"]
  n12["★ reluApproxTypedMacroRecursionFrom_reindex"]
  n2 --> n0
  n2 --> n1
  n8 --> n7
  n8 --> n1
  n10 --> n9
  n11 --> n10
  n11 --> n9
  n12 --> n2
  n12 --> n3
  n12 --> n4
  n12 --> n5
  n12 --> n6
  n12 --> n8
  n12 --> n0
  n12 --> n7
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
