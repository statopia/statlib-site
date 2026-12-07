# Proof narrative — exists_reluApproxCanonicalCommonFinePathData

Root: **exists_reluApproxCanonicalCommonFinePathData** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1195` · topic `Nonparametric`
Closure: 11 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsSerpentineGridOrder` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:412`
      ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 152: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
        ◆ `coordinateTentReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:339`  _(also used by 15: coordinateTentReLUNet_realize, coordinateTentReLUFunction_mem_reluNetworkClass_with_parameter_bound, axisAlignedBoxTentWeight_bounds_and_support, …)_
      ◆ `axisAlignedBoxTentWeight` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:379`  _(also used by 66: axisAlignedBoxTentWeight_bounds_and_support, axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, …)_
    ◆ `IsTwoScaleSerpentineLayout` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:389`  _(also used by 3: exists_unitCube_twoScale_serpentine_tent_layout, holderSmoothBall_unitCube_recursiveTaylorSum_error_rate, exists_unitCube_canonicalTwoScale_serpentine_tent_layout)_
  ◆ `IsCanonicalTwoScaleLayout` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:425`  _(also used by 1: exists_unitCube_canonicalTwoScale_serpentine_tent_layout)_
  ◆ `reluApproxCoordinateStep` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:416`  _(also used by 10: reluApproxCoordinateStep_eq_smul, iteratedFDeriv_coordinateStep, reluApprox_rawTaylorPredictor_eq_transport, …)_
    · `reluApproxFrozenCenterPath` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1086`
  ★ `exists_reluApproxFrozenCenterPathData` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1096`  _(also used by 2: exists_reluApproxPhaseShiftedFinePathData, exists_reluApproxPhaseShiftedCommonFinePathData)_
★ `exists_reluApproxCanonicalCommonFinePathData` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1195` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsSerpentineGridOrder"]
  n1["◆ unitCubeSet"]
  n2["◆ relu"]
  n3["◆ coordinateTentReLUFunction"]
  n4["◆ axisAlignedBoxTentWeight"]
  n5["◆ IsTwoScaleSerpentineLayout"]
  n6["◆ IsCanonicalTwoScaleLayout"]
  n7["◆ reluApproxCoordinateStep"]
  n8["· reluApproxFrozenCenterPath"]
  n9["★ exists_reluApproxFrozenCenterPathData"]
  n10["★ exists_reluApproxCanonicalCommonFinePathData"]
  n3 --> n2
  n4 --> n3
  n5 --> n1
  n5 --> n4
  n5 --> n2
  n6 --> n0
  n6 --> n5
  n9 --> n7
  n9 --> n8
  n10 --> n6
  n10 --> n7
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
