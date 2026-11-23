# Proof narrative — reluApproxFineCurrentCenterIndex_exact

Root: **reluApproxFineCurrentCenterIndex_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5554` · topic `Nonparametric`
Closure: 8 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 143: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
    ◆ `ReLUApproxTaylorPayload` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3098`  _(also used by 11: ReLUApproxTaylorScanState, reluApproxTaylorPayloadEquivFin, reluApproxTaylorPayloadPairEquivFin, …)_
    ◆ `ReLUApproxSelectedTaylorRegisters` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3468`  _(also used by 9: reluApproxSelectedTaylorState, ReLUApproxFineMachineState, reluApproxTaylorMachineDigitState_withFineRegisters_exact, …)_
  ◆ `ReLUApproxFineAccumulator` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3481`  _(also used by 70: reluApproxFineCurrentCoefficientRegister, reluApproxFineSelectionSource, reluApproxFineSelectionGain, …)_
  · `reluApproxFineAccumulatorEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3569`  _(also used by 17: reluApproxFineAccumulatorPairEquivFin, reluApproxFineAccumulatorWorkEquivFin, reluApproxVectorBoxScanState_fineEquiv, …)_
  ◆ `reluApproxFineCurrentCenterRegister` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3485`  _(also used by 4: reluApproxFineSelectionSource, reluApproxFineSelectionAccumulator, reluApproxFineSelectionAccumulator_state, …)_
  · `reluApproxFineCurrentCenterIndex` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5520`  _(also used by 3: reluApproxFineSelectionCycle, reluApproxFineSelectionFeatureSchedule, reluApproxFineSelectionCycle_exact)_
★ `reluApproxFineCurrentCenterIndex_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5554` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ ReLUApproxTaylorPayload"]
  n2["◆ ReLUApproxSelectedTaylorRegisters"]
  n3["◆ ReLUApproxFineAccumulator"]
  n4["· reluApproxFineAccumulatorEquivFin"]
  n5["◆ reluApproxFineCurrentCenterRegister"]
  n6["· reluApproxFineCurrentCenterIndex"]
  n7["★ reluApproxFineCurrentCenterIndex_exact"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n2
  n4 --> n3
  n5 --> n3
  n6 --> n3
  n6 --> n4
  n6 --> n5
  n7 --> n3
  n7 --> n4
  n7 --> n6
  n7 --> n5
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
