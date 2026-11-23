# Proof narrative — ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_of_ne

Root: **ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_of_ne** (theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7684` · topic `Nonparametric`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `ReLUApproxMacroProgram` — structure · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7450`  _(also used by 16: reluApproxInputRegisterProgram, ReLUApproxMacroProgram.run, ReLUApproxMacroProgram.appendNetwork, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 107: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 146: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluApproxRegisterReadMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7213`  _(also used by 8: reluApproxRegisterReadMatrix_exact, ReLUApproxMacroProgram.run_appendNetwork_registerRead, ReLUApproxMacroProgram.run_appendNetwork_registerRead_at_dst, …)_
★ `ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_of_ne` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7684` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ ReLUApproxMacroProgram"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["▣ FullyConnectedReLUNet"]
  n4["◆ reluApproxRegisterReadMatrix"]
  n5["★ ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_of_ne"]
  n2 --> n1
  n3 --> n2
  n5 --> n0
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
