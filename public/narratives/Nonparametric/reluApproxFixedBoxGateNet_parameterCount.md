# Proof narrative — reluApproxFixedBoxGateNet_parameterCount

Root: **reluApproxFixedBoxGateNet_parameterCount** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2437` · topic `Nonparametric`
Closure: 8 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 105: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 35: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 145: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    · `reluApproxBoxGateNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2203`  _(also used by 2: reluApproxBoxGateNet_realize, reluApproxFixedBoxGateNet_realize)_
  · `reluApproxFixedBoxGateNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2376`  _(also used by 2: reluApproxFixedBoxGateNet_realize, reluApproxFixedBoxGateNet_mem_reluNetworkClass)_
  ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 77: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 139: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
★ `reluApproxFixedBoxGateNet_parameterCount` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2437` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["▣ FullyConnectedReLUNet"]
  n3["· reluApproxBoxGateNet"]
  n4["· reluApproxFixedBoxGateNet"]
  n5["◆ parameterCount"]
  n6["◆ fullyConnectedReLUParameterCount"]
  n7["★ reluApproxFixedBoxGateNet_parameterCount"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  n3 --> n1
  n3 --> n0
  n4 --> n2
  n4 --> n3
  n4 --> n0
  n5 --> n1
  n7 --> n4
  n7 --> n5
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
