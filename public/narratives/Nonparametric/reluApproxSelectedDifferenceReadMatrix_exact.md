# Proof narrative — reluApproxSelectedDifferenceReadMatrix_exact

Root: **reluApproxSelectedDifferenceReadMatrix_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4190` · topic `Nonparametric`
Closure: 30 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 135: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 76: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `reluApproxVectorBoxScanStateSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4458`  _(also used by 70: reluApproxVectorBoxScanFeatureSize, reluApproxVectorBoxScanState, reluApproxVectorBoxScanLoadedState, …)_
      ◆ `ReLUApproxTaylorPayload` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3098`  _(also used by 11: ReLUApproxTaylorScanState, reluApproxTaylorPayloadEquivFin, reluApproxTaylorPayloadPairEquivFin, …)_
      ◆ `ReLUApproxSelectedTaylorRegisters` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3468`  _(also used by 7: reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, reluApproxFineTaylorUpdateSchedule, …)_
    ◆ `ReLUApproxFineAccumulator` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3481`  _(also used by 63: reluApproxFineCurrentCenterRegister, reluApproxFineCurrentCoefficientRegister, reluApproxFineSelectionSource, …)_
      ◆ `ReLUApproxTaylorEvaluationInput` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3735`  _(also used by 16: reluApproxTaylorEvaluationCoord, reluApproxNormalizedTaylorEvaluationInputValue, reluApproxNormalizedTaylorEvaluationReadMatrix, …)_
  ◆ `reluApproxTaylorEvaluationInputEquivFin` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3739`  _(also used by 9: reluApproxTaylorEvaluationCoord, reluApproxNormalizedTaylorEvaluationReadMatrix, reluApproxNormalizedTaylorEvaluationReadMatrix_exact, …)_
      ◆ `ReLUApproxTaylorMachineRegister` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2373`  _(also used by 5: reluApproxTaylorMachineMatrix, reluApproxTaylorMachineBias, reluApproxTaylorMachineDigitCoeff, …)_
          ◆ `ReLUApproxFineScanWork` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3576`  _(also used by 7: reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, reluApproxFineTaylorUpdateSchedule, …)_
    ◆ `ReLUApproxFineMachineState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3678`  _(also used by 6: reluApproxFineTaylorTailRegister, ReLUApproxFineTaylorFeature, reluApproxFineTaylorFeatureSchedule, …)_
          ◆ `ReLUApproxFineScanState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3583`  _(also used by 1: reluApproxFineScanStateValue)_
        ◆ `reluApproxFineMachineEquivScanState` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3686`  _(also used by 3: reluApproxFineScanStateValue_equiv_machine, reluApproxVectorBoxScanState_fineMachineEquiv, reluApproxFineSelectionCycle_machine_exact)_
            · `reluApproxFineAccumulatorEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3569`  _(also used by 17: reluApproxVectorBoxScanState_fineEquiv, reluApproxVectorBoxScanState_fineMachineEquiv, reluApproxFineCurrentCenterIndex, …)_
            · `reluApproxFineAccumulatorPairEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3587`
            · `reluApproxFineScanWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3595`
          · `reluApproxFineAccumulatorWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3602`
        · `reluApproxFineScanStateEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3613`  _(also used by 1: reluApproxVectorBoxScanState_fineEquiv)_
  · `reluApproxFineMachineEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3711`  _(also used by 17: reluApproxNormalizedTaylorEvaluationReadMatrix_exact, reluApproxVectorBoxScanState_fineMachineEquiv, reluApproxFineSelectionCycle_machine_exact, …)_
    · `reluApproxTaylorEvaluationReadMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3784`  _(also used by 4: reluApproxNormalizedTaylorEvaluationReadMatrix, reluApproxNormalizedTaylorEvaluationReadMatrix_exact, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, …)_
  · `reluApproxSelectedDifferenceReadMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4183`
    · `reluApproxTaylorMachineState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2376`  _(also used by 7: reluApproxTaylorMachineDigitState_exact, reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, …)_
    ◆ `reluApproxSelectedTaylorState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3472`  _(also used by 22: reluApproxFineSelectionAccumulator_state, reluApproxFineMachineStateValue_eq_sumElim, reluApproxFineScanStateValue_equiv_machine, …)_
  · `reluApproxFineMachineStateValue` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3720`  _(also used by 14: reluApproxNormalizedTaylorEvaluationReadMatrix_exact, reluApproxFineMachineStateValue_eq_sumElim, reluApproxFineScanStateValue_equiv_machine, …)_
    ◆ `reluApproxTaylorEvaluationInputValue` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3746`  _(also used by 9: reluApproxTaylorEvaluationCoord, reluApproxNormalizedTaylorEvaluationInputValue, reluApproxNormalizedTaylorEvaluationReadMatrix_exact, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ★ `reluApproxTaylorEvaluationReadMatrix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3802`  _(also used by 2: reluApproxNormalizedTaylorEvaluationReadMatrix_exact, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize)_
★ `reluApproxSelectedDifferenceReadMatrix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4190` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ reluApproxFiniteAffineMap"]
  n2["◆ reluApproxVectorBoxScanStateSize"]
  n3["◆ ReLUApproxTaylorPayload"]
  n4["◆ ReLUApproxSelectedTaylorRegisters"]
  n5["◆ ReLUApproxFineAccumulator"]
  n6["◆ ReLUApproxTaylorEvaluationInput"]
  n7["◆ reluApproxTaylorEvaluationInputEquivFin"]
  n8["◆ ReLUApproxTaylorMachineRegister"]
  n9["◆ ReLUApproxFineScanWork"]
  n10["◆ ReLUApproxFineMachineState"]
  n11["◆ ReLUApproxFineScanState"]
  n12["◆ reluApproxFineMachineEquivScanState"]
  n13["· reluApproxFineAccumulatorEquivFin"]
  n14["· reluApproxFineAccumulatorPairEquivFin"]
  n15["· reluApproxFineScanWorkEquivFin"]
  n16["· reluApproxFineAccumulatorWorkEquivFin"]
  n17["· reluApproxFineScanStateEquivFin"]
  n18["· reluApproxFineMachineEquivFin"]
  n19["· reluApproxTaylorEvaluationReadMatrix"]
  n20["· reluApproxSelectedDifferenceReadMatrix"]
  n21["· reluApproxTaylorMachineState"]
  n22["◆ reluApproxSelectedTaylorState"]
  n23["· reluApproxFineMachineStateValue"]
  n24["◆ reluApproxTaylorEvaluationInputValue"]
  n25["◆ bias"]
  n26["▣ DenseLayer"]
  n27["◆ apply"]
  n28["★ reluApproxTaylorEvaluationReadMatrix_exact"]
  n29["★ reluApproxSelectedDifferenceReadMatrix_exact"]
  n3 --> n0
  n4 --> n0
  n5 --> n3
  n5 --> n4
  n6 --> n0
  n7 --> n6
  n8 --> n0
  n9 --> n5
  n10 --> n8
  n10 --> n4
  n10 --> n9
  n11 --> n5
  n11 --> n9
  n12 --> n10
  n12 --> n11
  n13 --> n5
  n14 --> n5
  n14 --> n13
  n15 --> n9
  n15 --> n5
  n15 --> n14
  n16 --> n5
  n16 --> n9
  n16 --> n13
  n16 --> n15
  n17 --> n11
  n17 --> n2
  n17 --> n5
  n17 --> n16
  n18 --> n10
  n18 --> n2
  n18 --> n5
  n18 --> n12
  n18 --> n17
  n19 --> n6
  n19 --> n2
  n19 --> n5
  n19 --> n7
  n19 --> n18
  n20 --> n2
  n20 --> n5
  n20 --> n19
  n20 --> n7
  n21 --> n0
  n21 --> n8
  n22 --> n0
  n22 --> n4
  n23 --> n0
  n23 --> n10
  n23 --> n21
  n23 --> n22
  n24 --> n0
  n24 --> n6
  n24 --> n7
  n26 --> n25
  n27 --> n26
  n27 --> n25
  n28 --> n0
  n28 --> n1
  n28 --> n19
  n28 --> n23
  n28 --> n18
  n28 --> n24
  n28 --> n7
  n28 --> n2
  n28 --> n5
  n28 --> n21
  n28 --> n22
  n28 --> n27
  n29 --> n0
  n29 --> n1
  n29 --> n20
  n29 --> n23
  n29 --> n18
  n29 --> n28
  n29 --> n7
  class n29 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
