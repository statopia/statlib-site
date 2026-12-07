# Proof narrative — reluApproxPhaseShifted_phase_robust_approximation_error

Root: **reluApproxPhaseShifted_phase_robust_approximation_error** (private theorem) `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1653` · topic `Nonparametric`
Closure: 24 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `twoScaleShiftedCenter` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:236`  _(also used by 20: holder_smooth_shallow_relu_neural_network_approximation_at_resolution, abs_twoScaleShiftedCenter_le_two, exists_twoScaleShiftedCenter_near, …)_
  · `reluApproxPhaseShiftedFineLower` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:362`  _(also used by 7: exists_reluApproxPhaseShiftedFineCell_safe, exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
  · `reluApproxPhaseShiftedFineUpper` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:368`  _(also used by 7: exists_reluApproxPhaseShiftedFineCell_safe, exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 149: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `coordinateTentReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:339`  _(also used by 13: coordinateTentReLUNet_realize, coordinateTentReLUFunction_mem_reluNetworkClass_with_parameter_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, …)_
  ◆ `axisAlignedBoxTentWeight` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:379`  _(also used by 59: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, finite_axisAligned_tent_weighted_local_reluNetworkClass_global_error_bound, …)_
  ◆ `twoScaleShiftedScale` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:289`  _(also used by 13: holder_smooth_shallow_relu_neural_network_approximation_at_resolution, reluApproxPhaseShifted_phase_robust_error_of_unsafe_bound, reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 240: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
        ★ `reluApprox_phaseShiftedFineBoxes_pairwise_disjoint` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:419`  _(also used by 1: reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error)_
          · `reluApproxPhaseShiftedCoarseUpper` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:648`  _(also used by 6: exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNetRadius_exactDepth, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
          · `reluApproxPhaseShiftedCoarseLower` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:641`  _(also used by 6: exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNetRadius_exactDepth, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
        ★ `reluApprox_phaseShiftedCoarseBoxes_pairwise_disjoint` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1065`  _(also used by 1: reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error)_
        ★ `reluApproxPhaseShiftedFineBox_subset_coarse` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:656`  _(also used by 2: exists_reluApproxPhaseShiftedCoarseFineCells_safe, reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error)_
      ★ `reluApprox_phaseShiftedAllFineBoxes_pairwise_disjoint` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1132`
    ★ `axisAlignedBoxTentWeight_bounds_and_support` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:7140`  _(also used by 15: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_holderSmooth_axisAligned_tent_partition_approximation_on_domain_bound, exists_reluNetworkClass_axisAligned_tent_partition_approximation_from_bounded_local_table_on_domain, …)_
    ★ `reluApproxPhaseShiftedTentWeight_eq_zero_of_safe_ne` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1418`
  ★ `reluApproxPhaseShifted_weighted_sum_eq_of_safe` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1519`  _(also used by 1: reluApproxPhaseShifted_phase_robust_error_of_unsafe_bound)_
      ★ `reluApproxPhaseShiftedTentWeight_le_selector_margin` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:491`  _(also used by 1: reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error)_
      ★ `reluApproxPhaseShiftedTentWeight_eq_zero_of_ne_of_nonzero` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1168`
    ★ `reluApproxPhaseShifted_phase_tent_sum_le_selector_margin` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1291`
  ★ `reluApproxPhaseShifted_phase_weighted_sum_abs_le_selector_margin` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1340`  _(also used by 1: reluApproxPhaseShifted_phase_robust_error_of_unsafe_bound)_
★ `reluApproxPhaseShifted_phase_robust_approximation_error` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1653` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ twoScaleShiftedCenter"]
  n1["· reluApproxPhaseShiftedFineLower"]
  n2["· reluApproxPhaseShiftedFineUpper"]
  n3["◆ relu"]
  n4["◆ coordinateTentReLUFunction"]
  n5["◆ axisAlignedBoxTentWeight"]
  n6["◆ twoScaleShiftedScale"]
  n7["◆ bias"]
  n8["▣ DenseLayer"]
  n9["◆ apply"]
  n10["★ reluApprox_phaseShiftedFineBoxes_pairwise_disjoint"]
  n11["· reluApproxPhaseShiftedCoarseUpper"]
  n12["· reluApproxPhaseShiftedCoarseLower"]
  n13["★ reluApprox_phaseShiftedCoarseBoxes_pairwise_disjoint"]
  n14["★ reluApproxPhaseShiftedFineBox_subset_coarse"]
  n15["★ reluApprox_phaseShiftedAllFineBoxes_pairwise_disjoint"]
  n16["★ axisAlignedBoxTentWeight_bounds_and_support"]
  n17["★ reluApproxPhaseShiftedTentWeight_eq_zero_of_safe_ne"]
  n18["★ reluApproxPhaseShifted_weighted_sum_eq_of_safe"]
  n19["★ reluApproxPhaseShiftedTentWeight_le_selector_margin"]
  n20["★ reluApproxPhaseShiftedTentWeight_eq_zero_of_ne_of_nonzero"]
  n21["★ reluApproxPhaseShifted_phase_tent_sum_le_selector_margin"]
  n22["★ reluApproxPhaseShifted_phase_weighted_sum_abs_le_selector_margin"]
  n23["★ reluApproxPhaseShifted_phase_robust_approximation_error"]
  n1 --> n0
  n2 --> n0
  n4 --> n3
  n5 --> n4
  n8 --> n7
  n9 --> n8
  n9 --> n7
  n10 --> n2
  n10 --> n1
  n10 --> n9
  n13 --> n11
  n13 --> n12
  n13 --> n9
  n14 --> n12
  n14 --> n1
  n14 --> n2
  n14 --> n11
  n14 --> n0
  n15 --> n2
  n15 --> n1
  n15 --> n9
  n15 --> n10
  n15 --> n13
  n15 --> n14
  n16 --> n5
  n16 --> n3
  n16 --> n4
  n17 --> n1
  n17 --> n2
  n17 --> n5
  n17 --> n0
  n17 --> n6
  n17 --> n15
  n17 --> n3
  n17 --> n16
  n18 --> n1
  n18 --> n2
  n18 --> n5
  n18 --> n0
  n18 --> n6
  n18 --> n9
  n18 --> n17
  n19 --> n1
  n19 --> n2
  n19 --> n5
  n19 --> n0
  n19 --> n6
  n19 --> n3
  n19 --> n4
  n19 --> n9
  n20 --> n5
  n20 --> n0
  n20 --> n6
  n20 --> n1
  n20 --> n2
  n20 --> n3
  n20 --> n16
  n20 --> n9
  n20 --> n15
  n21 --> n1
  n21 --> n2
  n21 --> n5
  n21 --> n0
  n21 --> n6
  n21 --> n19
  n21 --> n20
  n22 --> n1
  n22 --> n2
  n22 --> n5
  n22 --> n0
  n22 --> n6
  n22 --> n16
  n22 --> n9
  n22 --> n21
  n23 --> n1
  n23 --> n2
  n23 --> n5
  n23 --> n0
  n23 --> n6
  n23 --> n18
  n23 --> n22
  class n23 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
