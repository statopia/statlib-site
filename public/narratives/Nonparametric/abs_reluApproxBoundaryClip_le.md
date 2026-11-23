# Proof narrative — abs_reluApproxBoundaryClip_le

Root: **abs_reluApproxBoundaryClip_le** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7236` · topic `Nonparametric`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 152: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxBoundaryClip` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7212`  _(also used by 8: abs_reluApproxBoundaryClip_le_complement, abs_reluApproxBoundaryClip_le_complement_of_le, reluApproxBoundaryClip_eq_raw, …)_
  ★ `abs_reluApproxBoundaryClip_le_abs` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7217`  _(also used by 1: reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error)_
★ `abs_reluApproxBoundaryClip_le` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7236` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ relu"]
  n1["◆ reluApproxBoundaryClip"]
  n2["★ abs_reluApproxBoundaryClip_le_abs"]
  n3["★ abs_reluApproxBoundaryClip_le"]
  n1 --> n0
  n2 --> n1
  n2 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
