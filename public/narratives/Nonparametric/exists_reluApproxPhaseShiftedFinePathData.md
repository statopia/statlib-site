# Proof narrative — exists_reluApproxPhaseShiftedFinePathData

Root: **exists_reluApproxPhaseShiftedFinePathData** (private theorem) `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:806` · topic `Nonparametric`
Closure: 9 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `twoScaleShiftedCenter` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:236`  _(also used by 28: holder_smooth_shallow_relu_neural_network_approximation_at_resolution, abs_twoScaleShiftedCenter_le_two, exists_twoScaleShiftedCenter_near, …)_
  ◆ `reluApproxCoordinateStep` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:416`  _(also used by 10: reluApproxCoordinateStep_eq_smul, iteratedFDeriv_coordinateStep, reluApprox_rawTaylorPredictor_eq_transport, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    · `reluApproxFrozenCenterPath` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1086`
  ★ `exists_reluApproxFrozenCenterPathData` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1096`  _(also used by 2: exists_reluApproxCanonicalCommonFinePathData, exists_reluApproxPhaseShiftedCommonFinePathData)_
  ★ `twoScaleShiftedCenter_fine_adjacent` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:733`  _(also used by 1: exists_reluApproxPhaseShiftedCommonFinePathData)_
★ `exists_reluApproxPhaseShiftedFinePathData` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:806` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ twoScaleShiftedCenter"]
  n1["◆ reluApproxCoordinateStep"]
  n2["◆ bias"]
  n3["▣ DenseLayer"]
  n4["◆ apply"]
  n5["· reluApproxFrozenCenterPath"]
  n6["★ exists_reluApproxFrozenCenterPathData"]
  n7["★ twoScaleShiftedCenter_fine_adjacent"]
  n8["★ exists_reluApproxPhaseShiftedFinePathData"]
  n3 --> n2
  n4 --> n3
  n4 --> n2
  n6 --> n1
  n6 --> n5
  n7 --> n0
  n8 --> n0
  n8 --> n1
  n8 --> n4
  n8 --> n6
  n8 --> n7
  class n8 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
