# Proof narrative — reluApproxBoundaryClip_eq_zero

Root: **reluApproxBoundaryClip_eq_zero** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7317` · topic `Nonparametric`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 152: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxBoundaryClip` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7212`  _(also used by 9: abs_reluApproxBoundaryClip_le_abs, abs_reluApproxBoundaryClip_le, abs_reluApproxBoundaryClip_le_complement, …)_
★ `reluApproxBoundaryClip_eq_zero` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7317` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ relu"]
  n1["◆ reluApproxBoundaryClip"]
  n2["★ reluApproxBoundaryClip_eq_zero"]
  n1 --> n0
  n2 --> n1
  n2 --> n0
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
