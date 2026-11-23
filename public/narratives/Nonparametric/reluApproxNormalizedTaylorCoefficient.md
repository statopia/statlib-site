# Proof narrative — reluApproxNormalizedTaylorCoefficient

Root: **reluApproxNormalizedTaylorCoefficient** (private noncomputable def) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:270` · topic `Nonparametric`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 143: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
  ◆ `reluApproxTaylorDirections` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:260`  _(also used by 5: reluApproxTaylorDirections_extension, reluApproxRawTaylorCoefficient, reluApprox_rawTaylorPredictor_eq_transport, …)_
· `reluApproxNormalizedTaylorCoefficient` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:270` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ reluApproxTaylorDirections"]
  n2["· reluApproxNormalizedTaylorCoefficient"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
