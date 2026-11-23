# Proof narrative — reluApproxTaylorCoeffRecursionCertificate

Root: **reluApproxTaylorCoeffRecursionCertificate** (private def) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31456` · topic `Nonparametric`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 144: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
  ◆ `shallowReLUResolutionRate` — noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30698`  _(also used by 32: reluApprox_blockDeltaSum_rate_from_component_rates, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, reluApprox_blockwiseFineGrid_hstate_from_variable_block_witnesses, …)_
◆ `reluApproxTaylorCoeffRecursionCertificate` — private def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31456` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ shallowReLUResolutionRate"]
  n2["◆ reluApproxTaylorCoeffRecursionCertificate"]
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
