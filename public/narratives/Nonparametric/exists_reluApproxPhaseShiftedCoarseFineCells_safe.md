# Proof narrative — exists_reluApproxPhaseShiftedCoarseFineCells_safe

Root: **exists_reluApproxPhaseShiftedCoarseFineCells_safe** (private theorem) `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:708` · topic `Nonparametric`
Closure: 18 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `reluApproxPhaseShiftedCoarseLower` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:641`  _(also used by 6: exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNetRadius_exactDepth, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, reluApprox_phaseShiftedCoarseBoxes_pairwise_disjoint, …)_
  · `reluApproxPhaseShiftedCoarseUpper` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:648`  _(also used by 6: exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNetRadius_exactDepth, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, reluApprox_phaseShiftedCoarseBoxes_pairwise_disjoint, …)_
    ◆ `twoScaleShiftedCenter` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:236`  _(also used by 25: holder_smooth_shallow_relu_neural_network_approximation_at_resolution, abs_twoScaleShiftedCenter_le_two, reluApproxPhaseShiftedTentWeight_le_selector_margin, …)_
  · `reluApproxPhaseShiftedFineLower` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:362`  _(also used by 14: reluApprox_phaseShiftedFineBoxes_pairwise_disjoint, reluApproxPhaseShiftedTentWeight_le_selector_margin, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
  · `reluApproxPhaseShiftedFineUpper` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:368`  _(also used by 14: reluApprox_phaseShiftedFineBoxes_pairwise_disjoint, reluApproxPhaseShiftedTentWeight_le_selector_margin, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ★ `exists_reluApprox_nearbyIntegerNode` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:203`
        ◆ `reluApproxPaperPairDigitEquiv` — private def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:160`
        · `reluApproxPaperNodeGridEquiv` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:165`
        ◆ `reluApproxPaperPhaseDigitEquiv` — private def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:174`
      · `reluApproxPhaseShiftedGridEquiv` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:180`
      ★ `reluApproxPhaseShiftedGridEquiv_val` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:191`
    ★ `exists_twoScaleShiftedCenter_near` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:295`
  ★ `exists_reluApproxPhaseShiftedFineCell_safe` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:376`
  ★ `reluApproxPhaseShiftedFineBox_subset_coarse` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:656`  _(also used by 2: reluApprox_phaseShiftedAllFineBoxes_pairwise_disjoint, reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error)_
★ `exists_reluApproxPhaseShiftedCoarseFineCells_safe` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:708` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· reluApproxPhaseShiftedCoarseLower"]
  n1["· reluApproxPhaseShiftedCoarseUpper"]
  n2["◆ twoScaleShiftedCenter"]
  n3["· reluApproxPhaseShiftedFineLower"]
  n4["· reluApproxPhaseShiftedFineUpper"]
  n5["◆ bias"]
  n6["▣ DenseLayer"]
  n7["◆ apply"]
  n8["★ exists_reluApprox_nearbyIntegerNode"]
  n9["◆ reluApproxPaperPairDigitEquiv"]
  n10["· reluApproxPaperNodeGridEquiv"]
  n11["◆ reluApproxPaperPhaseDigitEquiv"]
  n12["· reluApproxPhaseShiftedGridEquiv"]
  n13["★ reluApproxPhaseShiftedGridEquiv_val"]
  n14["★ exists_twoScaleShiftedCenter_near"]
  n15["★ exists_reluApproxPhaseShiftedFineCell_safe"]
  n16["★ reluApproxPhaseShiftedFineBox_subset_coarse"]
  n17["★ exists_reluApproxPhaseShiftedCoarseFineCells_safe"]
  n3 --> n2
  n4 --> n2
  n6 --> n5
  n7 --> n6
  n7 --> n5
  n8 --> n7
  n10 --> n9
  n12 --> n10
  n12 --> n11
  n13 --> n12
  n13 --> n10
  n13 --> n9
  n13 --> n11
  n14 --> n2
  n14 --> n8
  n14 --> n12
  n14 --> n13
  n15 --> n3
  n15 --> n4
  n15 --> n14
  n15 --> n2
  n16 --> n0
  n16 --> n3
  n16 --> n4
  n16 --> n1
  n16 --> n2
  n17 --> n0
  n17 --> n1
  n17 --> n3
  n17 --> n4
  n17 --> n15
  n17 --> n16
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
