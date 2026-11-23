# Proof narrative — reluApproxTaylorScanStateValue_equiv_machineWithWork

Root: **reluApproxTaylorScanStateValue_equiv_machineWithWork** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3303` · topic `Nonparametric`
Closure: 12 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 139: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
    ◆ `ReLUApproxTaylorPayload` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3098`  _(also used by 8: reluApproxTaylorPayloadEquivFin, reluApproxTaylorPayloadPairEquivFin, reluApproxTaylorWorkEquivFin, …)_
    ◆ `ReLUApproxTaylorScanState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3103`  _(also used by 1: reluApproxTaylorScanStateEquivFin)_
  · `reluApproxTaylorScanStateValue` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3147`  _(also used by 2: reluApproxVectorBoxScanState_taylorEquiv, reluApproxTaylorScanState_of_unique)_
  ◆ `reluApproxTaylorPayloadState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3276`  _(also used by 20: reluApproxFineSelectionAccumulator_state, reluApproxFineScanStateValue_equiv_machine, reluApproxVectorBoxScanState_fineMachineEquiv, …)_
      ◆ `ReLUApproxTaylorMachineRegister` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2373`  _(also used by 5: reluApproxTaylorMachineMatrix, reluApproxTaylorMachineBias, reluApproxTaylorMachineDigitCoeff, …)_
      ◆ `ReLUApproxTaylorScanWork` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3245`
    ◆ `ReLUApproxTaylorMachineWithWork` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3250`
  ◆ `reluApproxTaylorMachineWithWorkEquivScanState` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3255`
  · `reluApproxTaylorMachineState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2376`  _(also used by 7: reluApproxTaylorMachineDigitState_exact, reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, …)_
  · `reluApproxTaylorMachineWithWorkState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3285`  _(also used by 1: reluApproxTaylorMachineWithWorkState_eq_sumElim)_
★ `reluApproxTaylorScanStateValue_equiv_machineWithWork` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3303` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ ReLUApproxTaylorPayload"]
  n2["◆ ReLUApproxTaylorScanState"]
  n3["· reluApproxTaylorScanStateValue"]
  n4["◆ reluApproxTaylorPayloadState"]
  n5["◆ ReLUApproxTaylorMachineRegister"]
  n6["◆ ReLUApproxTaylorScanWork"]
  n7["◆ ReLUApproxTaylorMachineWithWork"]
  n8["◆ reluApproxTaylorMachineWithWorkEquivScanState"]
  n9["· reluApproxTaylorMachineState"]
  n10["· reluApproxTaylorMachineWithWorkState"]
  n11["★ reluApproxTaylorScanStateValue_equiv_machineWithWork"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n5 --> n0
  n6 --> n1
  n7 --> n5
  n7 --> n6
  n8 --> n7
  n8 --> n2
  n9 --> n0
  n9 --> n5
  n10 --> n0
  n10 --> n7
  n10 --> n9
  n11 --> n0
  n11 --> n3
  n11 --> n4
  n11 --> n8
  n11 --> n10
  n11 --> n9
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
