# Proof narrative — reluApproxFineGridDecodedTaylorSum_eq_flat_sum_of_block_equiv

Root: **reluApproxFineGridDecodedTaylorSum_eq_flat_sum_of_block_equiv** (private theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31569` · topic `Nonparametric`
Closure: 13 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 141: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
  ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 18: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
          ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 153: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
        ◆ `coordinateTentReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:339`  _(also used by 15: coordinateTentReLUNet_realize, coordinateTentReLUFunction_mem_reluNetworkClass_with_parameter_bound, axisAlignedBoxTentWeight_bounds_and_support, …)_
  ◆ `axisAlignedBoxTentWeight` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:379`  _(also used by 65: axisAlignedBoxTentWeight_bounds_and_support, axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, …)_
  · `reluApproxDecodedTaylorTerm` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30736`  _(also used by 5: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, ReLUApproxExactComponentSchedule, …)_
  · `reluApproxCoarseBlockTarget` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30744`  _(also used by 10: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
  · `reluApproxFineGridDecodedTaylorSum` — private noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30752`  _(also used by 9: reluApprox_blockwiseFineGrid_hstate_from_variable_block_witnesses, reluApprox_flatFineGrid_hstate_from_common_block_evaluator_errors_and_component_rates, reluApprox_flatFineGrid_hstate_from_per_block_evaluator_exists_and_component_rates, …)_
  ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 56: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `reluApproxFineGridDecodedTaylorSum_eq_flat_sum_of_block_equiv` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:31569` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ unitCubeSet"]
  n2["◆ relu"]
  n3["◆ coordinateTentReLUFunction"]
  n4["◆ axisAlignedBoxTentWeight"]
  n5["· reluApproxDecodedTaylorTerm"]
  n6["· reluApproxCoarseBlockTarget"]
  n7["· reluApproxFineGridDecodedTaylorSum"]
  n8["◆ finiteLinearCombination"]
  n9["◆ bias"]
  n10["▣ DenseLayer"]
  n11["◆ apply"]
  n12["★ reluApproxFineGridDecodedTaylorSum_eq_flat_sum_of_block_equiv"]
  n3 --> n2
  n4 --> n3
  n5 --> n0
  n6 --> n0
  n6 --> n4
  n6 --> n5
  n7 --> n0
  n7 --> n6
  n10 --> n9
  n11 --> n10
  n11 --> n9
  n12 --> n0
  n12 --> n1
  n12 --> n7
  n12 --> n4
  n12 --> n8
  n12 --> n6
  n12 --> n5
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
