# Proof narrative — exists_reluApproxBoxGateScanNet_eq_payload_of_unique

Root: **exists_reluApproxBoxGateScanNet_eq_payload_of_unique** (private theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2489` · topic `Nonparametric`
Closure: 29 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 103: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 30: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 140: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 74: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 136: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 143: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 223: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 122: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      · `reluApproxBoxViolation` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2005`  _(also used by 7: reluApproxBoxViolation_nonneg, abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, …)_
    ◆ `reluApproxBoxGate` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2012`  _(also used by 20: abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, reluApproxBoxGate_le_of_nonneg, …)_
      ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 101: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        · `reluApproxBoxGateNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2203`
      · `reluApproxFixedBoxGateNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2376`  _(also used by 1: reluApproxFixedBoxGateNet_parameterCount)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 41: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 54: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
        ★ `reluApproxBoxGateNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2242`
      ★ `reluApproxFixedBoxGateNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2398`
    ★ `reluApproxFixedBoxGateNet_mem_reluNetworkClass` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2442`
    ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20624`  _(also used by 2: finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
  ★ `exists_reluApproxBoxGateScanNet` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2456`  _(also used by 1: exists_reluApproxBoundaryCheckNet)_
      ★ `reluApproxBoxViolation_eq_zero_on_margin` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2079`
    ★ `reluApproxBoxGate_eq_value_on_margin` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2090`
      ★ `reluApproxBoxViolation_inv_le_of_outside` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2111`
    ★ `reluApproxBoxGate_eq_zero_of_outside` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2144`  _(also used by 2: reluApproxBoundaryCheck_eq_one_of_all_outside, reluApprox_sum_unitBoxGate_le_one_of_pairwise_disjoint)_
  ★ `reluApprox_sum_boxGate_eq_payload_of_unique` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2182`  _(also used by 4: reluApproxVectorBoxScanRecursion_eq_payload_of_unique, reluApproxTaylorScanState_of_unique, reluApproxFineSelectedRecursions_eq_of_unique, …)_
★ `exists_reluApproxBoxGateScanNet_eq_payload_of_unique` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2489` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ bias"]
  n1["▣ DenseLayer"]
  n2["▣ FullyConnectedReLUNet"]
  n3["◆ parameterCount"]
  n4["◆ fullyConnectedReLUParameterCount"]
  n5["▣ OneHiddenReLUNet"]
  n6["◆ relu"]
  n7["◆ apply"]
  n8["◆ realize"]
  n9["· reluApproxBoxViolation"]
  n10["◆ reluApproxBoxGate"]
  n11["◆ FunctionClass"]
  n12["◆ reluNetworkClass"]
  n13["· reluApproxBoxGateNet"]
  n14["· reluApproxFixedBoxGateNet"]
  n15["◆ reluVec"]
  n16["◆ reluApply"]
  n17["◆ hiddenState"]
  n18["★ reluApproxBoxGateNet_realize"]
  n19["★ reluApproxFixedBoxGateNet_realize"]
  n20["★ reluApproxFixedBoxGateNet_mem_reluNetworkClass"]
  n21["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound"]
  n22["★ exists_reluApproxBoxGateScanNet"]
  n23["★ reluApproxBoxViolation_eq_zero_on_margin"]
  n24["★ reluApproxBoxGate_eq_value_on_margin"]
  n25["★ reluApproxBoxViolation_inv_le_of_outside"]
  n26["★ reluApproxBoxGate_eq_zero_of_outside"]
  n27["★ reluApprox_sum_boxGate_eq_payload_of_unique"]
  n28["★ exists_reluApproxBoxGateScanNet_eq_payload_of_unique"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n5 --> n1
  n7 --> n1
  n7 --> n0
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n9 --> n6
  n10 --> n6
  n10 --> n9
  n12 --> n3
  n12 --> n11
  n12 --> n2
  n12 --> n8
  n13 --> n2
  n13 --> n1
  n13 --> n0
  n14 --> n2
  n14 --> n13
  n14 --> n0
  n15 --> n6
  n16 --> n1
  n16 --> n15
  n16 --> n7
  n17 --> n2
  n17 --> n16
  n18 --> n13
  n18 --> n8
  n18 --> n10
  n18 --> n16
  n18 --> n7
  n18 --> n6
  n18 --> n15
  n18 --> n1
  n18 --> n9
  n18 --> n17
  n19 --> n14
  n19 --> n8
  n19 --> n10
  n19 --> n13
  n19 --> n16
  n19 --> n15
  n19 --> n6
  n19 --> n7
  n19 --> n17
  n19 --> n18
  n20 --> n10
  n20 --> n12
  n20 --> n4
  n20 --> n14
  n20 --> n19
  n21 --> n12
  n21 --> n2
  n21 --> n3
  n21 --> n4
  n21 --> n8
  n21 --> n6
  n21 --> n16
  n21 --> n17
  n21 --> n1
  n21 --> n0
  n21 --> n15
  n21 --> n7
  n22 --> n2
  n22 --> n3
  n22 --> n4
  n22 --> n8
  n22 --> n10
  n22 --> n12
  n22 --> n20
  n22 --> n21
  n23 --> n9
  n23 --> n7
  n23 --> n6
  n24 --> n10
  n24 --> n23
  n24 --> n6
  n25 --> n9
  n25 --> n6
  n26 --> n10
  n26 --> n25
  n26 --> n9
  n26 --> n6
  n27 --> n10
  n27 --> n24
  n27 --> n26
  n28 --> n2
  n28 --> n3
  n28 --> n4
  n28 --> n8
  n28 --> n22
  n28 --> n27
  class n28 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
