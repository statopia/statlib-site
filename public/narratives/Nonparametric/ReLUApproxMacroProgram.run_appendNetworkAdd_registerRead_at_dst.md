# Proof narrative — ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_at_dst

Root: **ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_at_dst** (theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7673` · topic `Nonparametric`
Closure: 10 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `ReLUApproxMacroProgram` — structure · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7450`  _(also used by 16: reluApproxInputRegisterProgram, ReLUApproxMacroProgram.run, ReLUApproxMacroProgram.appendNetwork, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 35: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 146: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluApproxRegisterReadMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7213`  _(also used by 8: reluApproxRegisterReadMatrix_exact, ReLUApproxMacroProgram.run_appendNetwork_registerRead, ReLUApproxMacroProgram.run_appendNetwork_registerRead_at_dst, …)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 153: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 127: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
★ `ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_at_dst` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7673` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ ReLUApproxMacroProgram"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["▣ FullyConnectedReLUNet"]
  n4["◆ reluApproxRegisterReadMatrix"]
  n5["▣ OneHiddenReLUNet"]
  n6["◆ relu"]
  n7["◆ apply"]
  n8["◆ realize"]
  n9["★ ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead_at_dst"]
  n2 --> n1
  n3 --> n2
  n5 --> n2
  n7 --> n2
  n7 --> n1
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n9 --> n0
  n9 --> n3
  n9 --> n4
  n9 --> n8
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
