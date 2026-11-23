# Proof narrative — reluApproxTaylorMachineWithWorkState_eq_sumElim

Root: **reluApproxTaylorMachineWithWorkState_eq_sumElim** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3292` · topic `Nonparametric`
Closure: 8 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 140: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
      ◆ `ReLUApproxTaylorMachineRegister` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2373`  _(also used by 5: reluApproxTaylorMachineMatrix, reluApproxTaylorMachineBias, reluApproxTaylorMachineDigitCoeff, …)_
        ◆ `ReLUApproxTaylorPayload` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3098`  _(also used by 11: ReLUApproxTaylorScanState, reluApproxTaylorPayloadEquivFin, reluApproxTaylorPayloadPairEquivFin, …)_
      ◆ `ReLUApproxTaylorScanWork` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3245`
    ◆ `ReLUApproxTaylorMachineWithWork` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3250`  _(also used by 1: reluApproxTaylorMachineWithWorkEquivScanState)_
  · `reluApproxTaylorMachineState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2376`  _(also used by 7: reluApproxTaylorMachineDigitState_exact, reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, …)_
  · `reluApproxTaylorMachineWithWorkState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3285`  _(also used by 1: reluApproxTaylorScanStateValue_equiv_machineWithWork)_
★ `reluApproxTaylorMachineWithWorkState_eq_sumElim` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3292` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ ReLUApproxTaylorMachineRegister"]
  n2["◆ ReLUApproxTaylorPayload"]
  n3["◆ ReLUApproxTaylorScanWork"]
  n4["◆ ReLUApproxTaylorMachineWithWork"]
  n5["· reluApproxTaylorMachineState"]
  n6["· reluApproxTaylorMachineWithWorkState"]
  n7["★ reluApproxTaylorMachineWithWorkState_eq_sumElim"]
  n1 --> n0
  n2 --> n0
  n3 --> n2
  n4 --> n1
  n4 --> n3
  n5 --> n0
  n5 --> n1
  n6 --> n0
  n6 --> n4
  n6 --> n5
  n7 --> n0
  n7 --> n6
  n7 --> n5
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
