# Proof narrative — reluApproxMacroRecursionFrom_withPersistentSuffix

Root: **reluApproxMacroRecursionFrom_withPersistentSuffix** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7182` · topic `Nonparametric`
Closure: 17 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 75: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 149: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `reluApproxMacroRecursionFrom` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5857`  _(also used by 17: reluApproxMacroRecursionFrom_add_eq_offset, reluApproxSignedMacroRecursion_concat, reluApproxMacroRecursionFrom_concat, …)_
    ◆ `reluApproxMacroWithPersistentSuffixFeatureSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6985`  _(also used by 4: ReLUApproxMacroProgram.appendNetwork, ReLUApproxMacroProgram.appendNetworkAdd, exists_reluApproxPhaseShifted_twoMarginBoundaryClipNet, …)_
    · `reluApproxMacroWithPersistentSuffixFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6990`
  ◆ `reluApproxMacroScheduleWithPersistentSuffixFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7151`  _(also used by 7: reluApproxSignedMacroRecursion_withPersistentZeroSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_state, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, …)_
    · `reluApproxMacroWithPersistentSuffixFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7002`
  ◆ `reluApproxMacroScheduleWithPersistentSuffixFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7160`  _(also used by 7: reluApproxSignedMacroRecursion_withPersistentZeroSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_state, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, …)_
    · `reluApproxMacroWithPersistentSuffixUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7009`
  ◆ `reluApproxMacroScheduleWithPersistentSuffixUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7167`  _(also used by 7: reluApproxSignedMacroRecursion_withPersistentZeroSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_state, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, …)_
    · `reluApproxMacroWithPersistentSuffixUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7022`
  ◆ `reluApproxMacroScheduleWithPersistentSuffixUpdateBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7175`  _(also used by 7: reluApproxSignedMacroRecursion_withPersistentZeroSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_state, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, …)_
      · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 18: reluApprox_sum_signedEncode, reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, …)_
    ★ `reluApproxMacroWithPersistentSuffixFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7028`
    ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
  ★ `reluApproxMacroWithPersistentSuffix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7106`  _(also used by 1: reluApproxSignedMacroRecursion_withPersistentZeroSuffix)_
★ `reluApproxMacroRecursionFrom_withPersistentSuffix` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7182` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ reluApproxFiniteAffineMap"]
  n1["◆ relu"]
  n2["◆ reluApproxMacroRecursionFrom"]
  n3["◆ reluApproxMacroWithPersistentSuffixFeatureSize"]
  n4["· reluApproxMacroWithPersistentSuffixFeatureMatrix"]
  n5["◆ reluApproxMacroScheduleWithPersistentSuffixFeatureMatrix"]
  n6["· reluApproxMacroWithPersistentSuffixFeatureBias"]
  n7["◆ reluApproxMacroScheduleWithPersistentSuffixFeatureBias"]
  n8["· reluApproxMacroWithPersistentSuffixUpdateMatrix"]
  n9["◆ reluApproxMacroScheduleWithPersistentSuffixUpdateMatrix"]
  n10["· reluApproxMacroWithPersistentSuffixUpdateBias"]
  n11["◆ reluApproxMacroScheduleWithPersistentSuffixUpdateBias"]
  n12["· reluApproxSignedEncode"]
  n13["★ reluApproxMacroWithPersistentSuffixFeatures_exact"]
  n14["★ reluApproxSignedEncode_sub"]
  n15["★ reluApproxMacroWithPersistentSuffix_exact"]
  n16["★ reluApproxMacroRecursionFrom_withPersistentSuffix"]
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n5 --> n3
  n5 --> n4
  n6 --> n3
  n7 --> n3
  n7 --> n6
  n8 --> n3
  n9 --> n3
  n9 --> n8
  n11 --> n10
  n12 --> n1
  n13 --> n1
  n13 --> n0
  n13 --> n4
  n13 --> n6
  n13 --> n12
  n14 --> n1
  n15 --> n0
  n15 --> n8
  n15 --> n10
  n15 --> n1
  n15 --> n4
  n15 --> n6
  n15 --> n13
  n15 --> n3
  n15 --> n14
  n16 --> n2
  n16 --> n5
  n16 --> n7
  n16 --> n9
  n16 --> n11
  n16 --> n15
  class n16 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
