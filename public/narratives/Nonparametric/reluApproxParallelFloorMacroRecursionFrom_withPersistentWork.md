# Proof narrative — reluApproxParallelFloorMacroRecursionFrom_withPersistentWork

Root: **reluApproxParallelFloorMacroRecursionFrom_withPersistentWork** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:8429` · topic `Nonparametric`
Closure: 32 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 97: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 11: reluApproxTypedMacroRecursion, reluApproxTypedMacroRecursion_reindex, reluApproxTypedMacroRecursionFrom_reindex, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 147: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  · `reluApproxTypedMacroRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1755`  _(also used by 5: reluApproxTypedMacroRecursionFrom_reindex, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxTypedMacroRecursionFrom_equiv, …)_
    ◆ `ReLUApproxParallelFloorFeature` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2089`  _(also used by 2: exists_reluApproxVectorBoxScan_then_parallelFloorNet, ReLUApproxFineTaylorFeature)_
    · `reluApproxParallelFloorFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2093`  _(also used by 4: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, exists_reluApproxVectorBoxScan_then_parallelFloorNet, reluApproxFineTaylorFeatureSchedule, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 34: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 145: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 10: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
    · `reluApproxParallelFloorFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2102`  _(also used by 4: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, exists_reluApproxVectorBoxScan_then_parallelFloorNet, reluApproxFineTaylorFeatureBiasSchedule, …)_
    · `reluApproxParallelFloorUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2110`  _(also used by 4: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, exists_reluApproxVectorBoxScan_then_parallelFloorNet, reluApproxFineTaylorUpdateSchedule, …)_
  · `reluApproxParallelFloorMacroRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2268`  _(also used by 4: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxTaylorMachineMacroRecursionFrom_exact, exists_reluApproxVectorBoxScan_then_parallelFloorNet, …)_
  · `reluApproxAffineMapWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5786`  _(also used by 8: reluApproxParallelFloorDigitState_withPersistentWork, reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, …)_
  · `reluApproxBiasWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5794`  _(also used by 8: reluApproxParallelFloorDigitState_withPersistentWork, reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, …)_
  · `reluApproxDigitCoeffWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5800`  _(also used by 8: reluApproxParallelFloorDigitState_withPersistentWork, reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, …)_
      ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`  _(also used by 1: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid)_
    ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 38: truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
    · `reluApproxParallelFloorState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2154`  _(also used by 5: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxParallelFloorState_withZeroWork, reluApproxFineTaylorFloorSchedule_exact, …)_
        ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 243: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 126: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 42: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 56: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
    ★ `reluApproxParallelFloorFeature_pos` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2120`
    ★ `reluApproxParallelFloorFeature_neg` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2130`
    ★ `reluApproxParallelFloorFeature_decoder` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2140`
    ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
  ★ `reluApproxParallelFloorMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2164`  _(also used by 3: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxParallelFloorMacroRecursionFrom_withZeroWork, reluApproxFineTaylorFloorSchedule_exact)_
  ★ `reluApproxParallelFloorState_withPersistentWork` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:8398`
★ `reluApproxParallelFloorMacroRecursionFrom_withPersistentWork` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:8429` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["· reluApproxTypedAffineMap"]
  n2["◆ relu"]
  n3["· reluApproxTypedMacroRecursionFrom"]
  n4["◆ ReLUApproxParallelFloorFeature"]
  n5["· reluApproxParallelFloorFeatureMatrix"]
  n6["▣ DenseLayer"]
  n7["▣ FullyConnectedReLUNet"]
  n8["◆ reluApproxTruncatedFloorNet"]
  n9["· reluApproxParallelFloorFeatureBias"]
  n10["· reluApproxParallelFloorUpdateMatrix"]
  n11["· reluApproxParallelFloorMacroRecursionFrom"]
  n12["· reluApproxAffineMapWithPersistentWork"]
  n13["· reluApproxBiasWithPersistentWork"]
  n14["· reluApproxDigitCoeffWithPersistentWork"]
  n15["◆ reluStepFunctionApprox"]
  n16["◆ truncatedFloorReLUFunction"]
  n17["· reluApproxParallelFloorState"]
  n18["▣ OneHiddenReLUNet"]
  n19["◆ apply"]
  n20["◆ realize"]
  n21["◆ reluVec"]
  n22["◆ reluApply"]
  n23["◆ hiddenState"]
  n24["★ reluApproxTruncatedFloorNet_realize"]
  n25["★ reluApproxParallelFloorFeature_pos"]
  n26["★ reluApproxParallelFloorFeature_neg"]
  n27["★ reluApproxParallelFloorFeature_decoder"]
  n28["★ reluApproxSignedEncode_sub"]
  n29["★ reluApproxParallelFloorMacro_exact"]
  n30["★ reluApproxParallelFloorState_withPersistentWork"]
  n31["★ reluApproxParallelFloorMacroRecursionFrom_withPersistentWork"]
  n3 --> n1
  n3 --> n2
  n5 --> n4
  n6 --> n0
  n7 --> n6
  n8 --> n7
  n8 --> n0
  n9 --> n4
  n9 --> n8
  n9 --> n0
  n10 --> n4
  n10 --> n8
  n11 --> n0
  n11 --> n3
  n11 --> n5
  n11 --> n9
  n11 --> n10
  n13 --> n0
  n15 --> n2
  n16 --> n15
  n17 --> n0
  n17 --> n1
  n17 --> n16
  n18 --> n6
  n19 --> n6
  n19 --> n0
  n20 --> n18
  n20 --> n2
  n20 --> n19
  n21 --> n2
  n22 --> n6
  n22 --> n21
  n22 --> n19
  n23 --> n7
  n23 --> n22
  n24 --> n8
  n24 --> n20
  n24 --> n16
  n24 --> n2
  n24 --> n23
  n24 --> n22
  n24 --> n21
  n24 --> n19
  n24 --> n15
  n25 --> n1
  n25 --> n5
  n25 --> n9
  n26 --> n1
  n26 --> n5
  n26 --> n9
  n27 --> n1
  n27 --> n5
  n27 --> n9
  n27 --> n8
  n27 --> n0
  n28 --> n2
  n29 --> n0
  n29 --> n1
  n29 --> n10
  n29 --> n2
  n29 --> n5
  n29 --> n9
  n29 --> n17
  n29 --> n8
  n29 --> n16
  n29 --> n24
  n29 --> n20
  n29 --> n23
  n29 --> n22
  n29 --> n21
  n29 --> n19
  n29 --> n4
  n29 --> n25
  n29 --> n26
  n29 --> n27
  n29 --> n28
  n30 --> n0
  n30 --> n17
  n30 --> n12
  n30 --> n13
  n30 --> n14
  n30 --> n1
  n31 --> n0
  n31 --> n11
  n31 --> n12
  n31 --> n13
  n31 --> n14
  n31 --> n3
  n31 --> n29
  n31 --> n30
  class n31 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
