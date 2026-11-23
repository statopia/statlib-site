# Proof narrative — reluApproxFiniteBaseTail_sentinel_zero

Root: **reluApproxFiniteBaseTail_sentinel_zero** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2651` · topic `Nonparametric`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `reluApproxFiniteBaseTail` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1310`  _(also used by 6: reluApproxFiniteBaseTail_succ, reluApproxTaylorTailRecursion_eq_finiteBaseTail, reluApproxTaylorTailRecursion_base_eq_digit_add_tail, …)_
  ◆ `reluApproxSentinelDigit` — def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2624`  _(also used by 5: reluApproxTaylorTailRecursion_eq_finiteBaseTail, reluApproxTaylorTailRecursion_base_eq_digit_add_tail, reluApproxTaylorTailRecursion_floor_exact, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 228: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
★ `reluApproxFiniteBaseTail_sentinel_zero` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2651` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ reluApproxFiniteBaseTail"]
  n1["◆ reluApproxSentinelDigit"]
  n2["◆ bias"]
  n3["▣ DenseLayer"]
  n4["◆ apply"]
  n5["★ reluApproxFiniteBaseTail_sentinel_zero"]
  n3 --> n2
  n4 --> n3
  n4 --> n2
  n5 --> n0
  n5 --> n1
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
