# Proof narrative — reluApprox_selection_accumulator_recursion_selects_active_fine_cell

Root: **reluApprox_selection_accumulator_recursion_selects_active_fine_cell** (private theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:64` · topic `Nonparametric`
Closure: 5 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 144: reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, reluApproxDecodedTaylorTerm, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `reluApprox_selection_accumulator_recursion_selects_active_fine_cell` — private theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:64` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["◆ apply"]
  n4["★ reluApprox_selection_accumulator_recursion_selects_active_fine_cell"]
  n2 --> n1
  n3 --> n2
  n3 --> n1
  n4 --> n0
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
