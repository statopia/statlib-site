# Proof narrative — reluApproxParallelFloorDigitRecursionFrom_withZeroWork

Root: **reluApproxParallelFloorDigitRecursionFrom_withZeroWork** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3363` · topic `Nonparametric`
Closure: 9 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 103: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 16: reluApproxTypedMacroRecursion, reluApproxTypedMacroRecursionFrom, reluApproxTypedMacroRecursion_reindex, …)_
    · `reluApproxParallelFloorDigitState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2242`  _(also used by 6: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxTaylorMachineDigitState_exact, reluApproxParallelFloorDigitState_withPersistentWork, …)_
  · `reluApproxParallelFloorDigitRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2251`  _(also used by 4: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, …)_
  · `reluApproxAffineMapWithZeroWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3318`  _(also used by 2: reluApproxParallelFloorState_withZeroWork, reluApproxParallelFloorMacroRecursionFrom_withZeroWork)_
  · `reluApproxBiasWithZeroWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3324`  _(also used by 2: reluApproxParallelFloorState_withZeroWork, reluApproxParallelFloorMacroRecursionFrom_withZeroWork)_
  · `reluApproxDigitCoeffWithZeroWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3330`  _(also used by 2: reluApproxParallelFloorState_withZeroWork, reluApproxParallelFloorMacroRecursionFrom_withZeroWork)_
  ★ `reluApproxParallelFloorDigitState_withZeroWork` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3337`
★ `reluApproxParallelFloorDigitRecursionFrom_withZeroWork` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3363` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["· reluApproxTypedAffineMap"]
  n2["· reluApproxParallelFloorDigitState"]
  n3["· reluApproxParallelFloorDigitRecursionFrom"]
  n4["· reluApproxAffineMapWithZeroWork"]
  n5["· reluApproxBiasWithZeroWork"]
  n6["· reluApproxDigitCoeffWithZeroWork"]
  n7["★ reluApproxParallelFloorDigitState_withZeroWork"]
  n8["★ reluApproxParallelFloorDigitRecursionFrom_withZeroWork"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n5 --> n0
  n7 --> n0
  n7 --> n2
  n7 --> n4
  n7 --> n5
  n7 --> n6
  n7 --> n1
  n8 --> n0
  n8 --> n3
  n8 --> n4
  n8 --> n5
  n8 --> n6
  n8 --> n7
  class n8 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
