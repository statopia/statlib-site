# Proof narrative — reluApproxPersistentMacro_exact

Root: **reluApproxPersistentMacro_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6934` · topic `Nonparametric`
Closure: 11 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 76: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
  ◆ `reluApproxPersistentMacroFeatureSize` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6806`
  · `reluApproxPersistentMacroUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6861`
  · `reluApproxPersistentMacroUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6872`
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 150: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  · `reluApproxPersistentMacroFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6811`
  · `reluApproxPersistentMacroFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6821`
    · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 18: reluApprox_sum_signedEncode, reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, …)_
  ★ `reluApproxPersistentMacroFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6878`
  ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
★ `reluApproxPersistentMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6934` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ reluApproxFiniteAffineMap"]
  n1["◆ reluApproxPersistentMacroFeatureSize"]
  n2["· reluApproxPersistentMacroUpdateMatrix"]
  n3["· reluApproxPersistentMacroUpdateBias"]
  n4["◆ relu"]
  n5["· reluApproxPersistentMacroFeatureMatrix"]
  n6["· reluApproxPersistentMacroFeatureBias"]
  n7["· reluApproxSignedEncode"]
  n8["★ reluApproxPersistentMacroFeatures_exact"]
  n9["★ reluApproxSignedEncode_sub"]
  n10["★ reluApproxPersistentMacro_exact"]
  n2 --> n1
  n5 --> n1
  n6 --> n1
  n6 --> n5
  n7 --> n4
  n8 --> n4
  n8 --> n0
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n9 --> n4
  n10 --> n0
  n10 --> n2
  n10 --> n3
  n10 --> n4
  n10 --> n5
  n10 --> n6
  n10 --> n8
  n10 --> n1
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
