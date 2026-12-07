# Proof narrative — reluApproxTaylorScanState_of_unique

Root: **reluApproxTaylorScanState_of_unique** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3204` · topic `Nonparametric`
Closure: 26 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 144: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
  ◆ `ReLUApproxTaylorPayload` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3098`  _(also used by 3: ReLUApproxTaylorScanWork, reluApproxTaylorPayloadState, ReLUApproxFineAccumulator)_
    ◆ `reluApproxVectorBoxScanStateSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4458`  _(also used by 73: reluApproxVectorBoxScanFeatureSize, reluApproxVectorBoxScanLoadedState, reluApproxVectorBoxScanDecodeRow, …)_
  ◆ `reluApproxVectorBoxScanState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4467`  _(also used by 25: reluApproxVectorBoxScanLoadUpdate_exact, reluApproxVectorBoxScanAffineLoadUpdate_exact, reluApproxVectorBoxScanCenteredLowerArg_exact, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 148: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
      · `reluApproxBoxViolation` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2005`  _(also used by 8: reluApproxBoxViolation_nonneg, abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, …)_
    ◆ `reluApproxBoxGate` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2012`  _(also used by 22: abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, reluApproxBoxGate_le_of_nonneg, …)_
  ◆ `reluApproxVectorBoxScanAccumulator` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5542`  _(also used by 5: reluApproxVectorBoxScanRecursion_even, exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, …)_
  · `reluApproxTaylorPayloadEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3108`
    ◆ `ReLUApproxTaylorScanState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3103`  _(also used by 1: reluApproxTaylorMachineWithWorkEquivScanState)_
        · `reluApproxTaylorPayloadPairEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3113`
      · `reluApproxTaylorWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3120`
    · `reluApproxTaylorAccumulatorWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3128`
  · `reluApproxTaylorScanStateEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3140`
  · `reluApproxTaylorScanStateValue` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3147`  _(also used by 1: reluApproxTaylorScanStateValue_equiv_machineWithWork)_
  ★ `reluApproxVectorBoxScanAccumulator_eq_sum` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5630`  _(also used by 2: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScanRecursion_eq_payload_of_unique)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ★ `reluApproxBoxViolation_eq_zero_on_margin` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2079`
    ★ `reluApproxBoxGate_eq_value_on_margin` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2090`
      ★ `reluApproxBoxViolation_inv_le_of_outside` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2111`
    ★ `reluApproxBoxGate_eq_zero_of_outside` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2144`  _(also used by 2: reluApproxBoundaryCheck_eq_one_of_all_outside, reluApprox_sum_unitBoxGate_le_one_of_pairwise_disjoint)_
  ★ `reluApprox_sum_boxGate_eq_payload_of_unique` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2182`  _(also used by 4: exists_reluApproxBoxGateScanNet_eq_payload_of_unique, reluApproxVectorBoxScanRecursion_eq_payload_of_unique, reluApproxFineSelectedRecursions_eq_of_unique, …)_
  ★ `reluApproxVectorBoxScanState_taylorEquiv` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3157`
★ `reluApproxTaylorScanState_of_unique` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3204` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ ReLUApproxTaylorPayload"]
  n2["◆ reluApproxVectorBoxScanStateSize"]
  n3["◆ reluApproxVectorBoxScanState"]
  n4["◆ relu"]
  n5["· reluApproxBoxViolation"]
  n6["◆ reluApproxBoxGate"]
  n7["◆ reluApproxVectorBoxScanAccumulator"]
  n8["· reluApproxTaylorPayloadEquivFin"]
  n9["◆ ReLUApproxTaylorScanState"]
  n10["· reluApproxTaylorPayloadPairEquivFin"]
  n11["· reluApproxTaylorWorkEquivFin"]
  n12["· reluApproxTaylorAccumulatorWorkEquivFin"]
  n13["· reluApproxTaylorScanStateEquivFin"]
  n14["· reluApproxTaylorScanStateValue"]
  n15["★ reluApproxVectorBoxScanAccumulator_eq_sum"]
  n16["◆ bias"]
  n17["▣ DenseLayer"]
  n18["◆ apply"]
  n19["★ reluApproxBoxViolation_eq_zero_on_margin"]
  n20["★ reluApproxBoxGate_eq_value_on_margin"]
  n21["★ reluApproxBoxViolation_inv_le_of_outside"]
  n22["★ reluApproxBoxGate_eq_zero_of_outside"]
  n23["★ reluApprox_sum_boxGate_eq_payload_of_unique"]
  n24["★ reluApproxVectorBoxScanState_taylorEquiv"]
  n25["★ reluApproxTaylorScanState_of_unique"]
  n1 --> n0
  n3 --> n2
  n5 --> n4
  n6 --> n4
  n6 --> n5
  n7 --> n6
  n8 --> n1
  n9 --> n1
  n10 --> n1
  n10 --> n8
  n11 --> n1
  n11 --> n10
  n12 --> n1
  n12 --> n8
  n12 --> n11
  n13 --> n9
  n13 --> n2
  n13 --> n1
  n13 --> n12
  n14 --> n1
  n14 --> n9
  n15 --> n7
  n15 --> n6
  n17 --> n16
  n18 --> n17
  n18 --> n16
  n19 --> n5
  n19 --> n18
  n19 --> n4
  n20 --> n6
  n20 --> n19
  n20 --> n4
  n21 --> n5
  n21 --> n4
  n22 --> n6
  n22 --> n21
  n22 --> n5
  n22 --> n4
  n23 --> n6
  n23 --> n20
  n23 --> n22
  n24 --> n1
  n24 --> n3
  n24 --> n8
  n24 --> n13
  n24 --> n14
  n25 --> n1
  n25 --> n3
  n25 --> n7
  n25 --> n8
  n25 --> n13
  n25 --> n14
  n25 --> n15
  n25 --> n23
  n25 --> n24
  class n25 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
