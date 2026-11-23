# Proof narrative — reluApproxFloorTailDecoderNet_parameterCount

Root: **reluApproxFloorTailDecoderNet_parameterCount** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3473` · topic `Nonparametric`
Closure: 20 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 101: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 32: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 144: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 3: reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
      · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`  _(also used by 2: reluApproxSignedMacroInputLayer_reluApply, reluApproxSignedMacroRecursionNet_hiddenState_even)_
      · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 3: reluApproxSignedMacroFeatureLayer_reluApply, reluApproxSignedMacroStep_exact, reluApproxSignedMacroRecursionNet_hiddenState_even)_
        · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
        · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
        · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
      · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 3: reluApproxSignedMacroUpdateLayer_reluApply, reluApproxSignedMacroStep_exact, reluApproxSignedMacroRecursionNet_hiddenState_even)_
    · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 8: reluApproxSignedMacroRecursionNet_depth, reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_hiddenState_even, …)_
    · `reluApproxFloorTailInputMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3397`  _(also used by 1: reluApproxFloorTailMacroRecursion_eq)_
    · `reluApproxFloorTailFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3274`  _(also used by 3: reluApproxFloorTailMacro_exact, reluApproxFloorTailMacro_eq_floor_on_gap, reluApproxFloorTailMacroRecursion_eq)_
      ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 13: reluApproxTruncatedFloorNet_realize, reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, …)_
    · `reluApproxFloorTailFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3283`  _(also used by 3: reluApproxFloorTailMacro_exact, reluApproxFloorTailMacro_eq_floor_on_gap, reluApproxFloorTailMacroRecursion_eq)_
    · `reluApproxFloorTailUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3290`  _(also used by 3: reluApproxFloorTailMacro_exact, reluApproxFloorTailMacro_eq_floor_on_gap, reluApproxFloorTailMacroRecursion_eq)_
  · `reluApproxFloorTailDecoderNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3403`  _(also used by 3: reluApproxFloorTailMacroRecursion_eq, reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxFloorTailDecoderNet_realize)_
  ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 77: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 139: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
★ `reluApproxFloorTailDecoderNet_parameterCount` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3473` **← headline**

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
  n11["· reluApproxFloorTailInputMatrix"]
  n12["· reluApproxFloorTailFeatureMatrix"]
  n13["◆ reluApproxTruncatedFloorNet"]
  n14["· reluApproxFloorTailFeatureBias"]
  n15["· reluApproxFloorTailUpdateMatrix"]
  n16["· reluApproxFloorTailDecoderNet"]
  n17["◆ parameterCount"]
  n18["◆ fullyConnectedReLUParameterCount"]
  n19["★ reluApproxFloorTailDecoderNet_parameterCount"]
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
  n13 --> n2
  n13 --> n0
  n14 --> n13
  n14 --> n0
  n15 --> n13
  n16 --> n2
  n16 --> n10
  n16 --> n11
  n16 --> n12
  n16 --> n14
  n16 --> n15
  n17 --> n1
  n19 --> n16
  n19 --> n17
  n19 --> n18
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
