# Proof narrative — reluApproxSignedMacroRecursionNet_depth

Root: **reluApproxSignedMacroRecursionNet_depth** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1636` · topic `Nonparametric`
Closure: 12 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 103: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 146: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 3: reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
    · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`  _(also used by 2: reluApproxSignedMacroInputLayer_reluApply, reluApproxSignedMacroRecursionNet_hiddenState_even)_
    · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 3: reluApproxSignedMacroFeatureLayer_reluApply, reluApproxSignedMacroStep_exact, reluApproxSignedMacroRecursionNet_hiddenState_even)_
      · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
      · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
      · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
    · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 3: reluApproxSignedMacroUpdateLayer_reluApply, reluApproxSignedMacroStep_exact, reluApproxSignedMacroRecursionNet_hiddenState_even)_
  · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 8: reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_hiddenState_even, reluApproxSignedMacroRecursionNet_realize, …)_
★ `reluApproxSignedMacroRecursionNet_depth` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1636` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["▣ FullyConnectedReLUNet"]
  n3["· reluApproxSignedAffineInputLayer"]
  n4["· reluApproxSignedMacroInputLayer"]
  n5["· reluApproxSignedMacroFeatureLayer"]
  n6["· reluApproxSignedMacroUpdatePosRow"]
  n7["· reluApproxSignedMacroUpdateNegRow"]
  n8["· reluApproxSignedMacroUpdateStateRows"]
  n9["· reluApproxSignedMacroUpdateLayer"]
  n10["· reluApproxSignedMacroRecursionNet"]
  n11["★ reluApproxSignedMacroRecursionNet_depth"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n3 --> n0
  n4 --> n1
  n4 --> n3
  n4 --> n0
  n5 --> n1
  n5 --> n0
  n8 --> n6
  n8 --> n7
  n9 --> n1
  n9 --> n8
  n9 --> n0
  n9 --> n6
  n9 --> n7
  n10 --> n2
  n10 --> n4
  n10 --> n5
  n10 --> n9
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
