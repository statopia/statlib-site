# Proof narrative — exists_reluApprox_degreeProfiled_correction_code

Root: **exists_reluApprox_degreeProfiled_correction_code** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:795` · topic `Nonparametric`
Closure: 7 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 139: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
  ◆ `ReLUApproxTaylorCorrectionCodeSpec` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:773`  _(also used by 1: exists_reluApproxCanonicalTaylorCorrectionCode)_
  ◆ `reluApproxTaylorResidualScale` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:531`  _(also used by 9: reluApproxTaylorResidualScale_transport_term, reluApproxTaylorTransport_error_le_exp, reluApprox_approximateTaylorTransport_residual_bound, …)_
  ★ `reluApproxTaylorResidualScale_pos` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:535`  _(also used by 5: reluApproxTaylorTransport_error_le_exp, reluApprox_approximateTaylorTransport_residual_bound, reluApproxCanonicalTaylorResidual_normalized_bound, …)_
  ★ `reluApprox_normalized_rawTaylor_residual_bound` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:742`
  ★ `exists_reluApprox_bounded_correction_code` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:33046`  _(also used by 1: exists_reluApproxCanonicalTaylorCorrectionCode)_
★ `exists_reluApprox_degreeProfiled_correction_code` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:795` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ ReLUApproxTaylorCorrectionCodeSpec"]
  n2["◆ reluApproxTaylorResidualScale"]
  n3["★ reluApproxTaylorResidualScale_pos"]
  n4["★ reluApprox_normalized_rawTaylor_residual_bound"]
  n5["★ exists_reluApprox_bounded_correction_code"]
  n6["★ exists_reluApprox_degreeProfiled_correction_code"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n4 --> n2
  n4 --> n3
  n5 --> n0
  n6 --> n0
  n6 --> n1
  n6 --> n2
  n6 --> n3
  n6 --> n4
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
