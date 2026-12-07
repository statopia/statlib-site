# Proof narrative — reluApprox_normalized_directional_taylor_remainder_bound

Root: **reluApprox_normalized_directional_taylor_remainder_bound** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:309` · topic `Nonparametric`
Closure: 20 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 29: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 8: holderSmoothBall_taylor_remainder_bound_on_box, holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, reluApprox_directional_taylor_remainder_bound_raw, …)_
  ◆ `fixedDirectionalDerivative` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:16`  _(also used by 3: reluApproxDirectionalTaylorPredictorRaw, reluApprox_directional_taylor_remainder_bound_raw, reluApprox_rawTaylorPredictor_eq_transport)_
  · `reluApproxDirectionalTaylorPredictor` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:277`
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
      ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 244: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ★ `isHolderSmoothFunction_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:2867`  _(also used by 1: holderSmoothBall_taylor_remainder_bound_on_box)_
      ★ `fixedDirectionalDerivative_eq_iteratedFDeriv` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:23`  _(also used by 1: reluApprox_rawTaylorTransport_residual_bound)_
      ★ `fixedDirectionalDerivative_contDiff` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:75`
        ◆ `fixedDirectionAppend` — def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:44`  _(also used by 1: reluApproxTaylorDirections_extension)_
          ★ `fixedDirectionalDerivative_comp` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:50`
        ★ `fixedDirectionalDerivative_iteratedFDeriv` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:94`  _(also used by 1: reluApprox_rawTaylorPredictor_eq_transport)_
          ★ `fixedDirectionAppend_left` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:108`  _(also used by 1: reluApproxTaylorDirections_extension)_
          ★ `fixedDirectionAppend_right` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:120`  _(also used by 1: reluApproxTaylorDirections_extension)_
        ★ `fixedDirectionAppend_prod_norm` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:130`
      ★ `norm_iteratedFDeriv_fixedDirectionalDerivative_sub_le` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:150`
    ★ `fixedDirectionalDerivative_isHolderSmooth` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:181`
  ★ `fixedDirectionalDerivative_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:242`  _(also used by 1: reluApprox_directional_taylor_remainder_bound_raw)_
★ `reluApprox_normalized_directional_taylor_remainder_bound` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:309` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsHolderFunction"]
  n1["◆ IsHolderSmoothFunction"]
  n2["◆ fixedDirectionalDerivative"]
  n3["· reluApproxDirectionalTaylorPredictor"]
  n4["◆ bias"]
  n5["▣ DenseLayer"]
  n6["◆ apply"]
  n7["★ isHolderSmoothFunction_taylor_remainder_bound_on_box"]
  n8["★ fixedDirectionalDerivative_eq_iteratedFDeriv"]
  n9["★ fixedDirectionalDerivative_contDiff"]
  n10["◆ fixedDirectionAppend"]
  n11["★ fixedDirectionalDerivative_comp"]
  n12["★ fixedDirectionalDerivative_iteratedFDeriv"]
  n13["★ fixedDirectionAppend_left"]
  n14["★ fixedDirectionAppend_right"]
  n15["★ fixedDirectionAppend_prod_norm"]
  n16["★ norm_iteratedFDeriv_fixedDirectionalDerivative_sub_le"]
  n17["★ fixedDirectionalDerivative_isHolderSmooth"]
  n18["★ fixedDirectionalDerivative_taylor_remainder_bound_on_box"]
  n19["★ reluApprox_normalized_directional_taylor_remainder_bound"]
  n1 --> n0
  n3 --> n2
  n5 --> n4
  n6 --> n5
  n6 --> n4
  n7 --> n1
  n7 --> n0
  n7 --> n6
  n8 --> n2
  n9 --> n2
  n11 --> n2
  n11 --> n10
  n12 --> n2
  n12 --> n10
  n12 --> n8
  n12 --> n9
  n12 --> n11
  n13 --> n10
  n14 --> n10
  n15 --> n10
  n15 --> n6
  n15 --> n13
  n15 --> n14
  n16 --> n2
  n16 --> n6
  n16 --> n12
  n16 --> n10
  n16 --> n15
  n17 --> n1
  n17 --> n2
  n17 --> n0
  n17 --> n8
  n17 --> n9
  n17 --> n16
  n18 --> n1
  n18 --> n2
  n18 --> n7
  n18 --> n17
  n19 --> n1
  n19 --> n2
  n19 --> n3
  n19 --> n18
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
