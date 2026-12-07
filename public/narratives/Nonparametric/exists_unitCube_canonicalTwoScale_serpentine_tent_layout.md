# Proof narrative — exists_unitCube_canonicalTwoScale_serpentine_tent_layout

Root: **exists_unitCube_canonicalTwoScale_serpentine_tent_layout** (theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:34486` · topic `Nonparametric`
Closure: 12 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsSerpentineGridOrder` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:412`
      ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
  ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 151: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
  ◆ `coordinateTentReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:339`  _(also used by 14: coordinateTentReLUNet_realize, coordinateTentReLUFunction_mem_reluNetworkClass_with_parameter_bound, axisAlignedBoxTentWeight_bounds_and_support, …)_
  ◆ `axisAlignedBoxTentWeight` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:379`  _(also used by 65: axisAlignedBoxTentWeight_bounds_and_support, axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, …)_
  ◆ `IsTwoScaleSerpentineLayout` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:389`  _(also used by 2: exists_unitCube_twoScale_serpentine_tent_layout, holderSmoothBall_unitCube_recursiveTaylorSum_error_rate)_
  ◆ `IsCanonicalTwoScaleLayout` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:425`  _(also used by 1: exists_reluApproxCanonicalCommonFinePathData)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ★ `exists_reluApprox_serpentine_fineGrid_equiv` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:33245`  _(also used by 2: exists_unitCube_twoScale_serpentine_tent_layout, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
★ `exists_unitCube_canonicalTwoScale_serpentine_tent_layout` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:34486` **← headline**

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
  n7["◆ bias"]
  n8["▣ DenseLayer"]
  n9["◆ apply"]
  n10["★ exists_reluApprox_serpentine_fineGrid_equiv"]
  n11["★ exists_unitCube_canonicalTwoScale_serpentine_tent_layout"]
  n3 --> n2
  n4 --> n3
  n5 --> n1
  n5 --> n4
  n5 --> n2
  n6 --> n0
  n6 --> n5
  n8 --> n7
  n9 --> n8
  n9 --> n7
  n10 --> n9
  n11 --> n6
  n11 --> n10
  n11 --> n5
  n11 --> n9
  n11 --> n2
  n11 --> n3
  n11 --> n4
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
