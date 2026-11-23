# Proof narrative — exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate

Root: **exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate** (theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:298` · topic `Nonparametric`
Closure: 28 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 105: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 139: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 148: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 226: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 125: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 103: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  · `reluApproxSquareNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:122`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_exponential_depth_rate_on_box)_
      · `reluApproxTent` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:13`
    · `reluApproxTentIter` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:58`
    · `reluApproxSquareApprox` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:63`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_exponential_depth_rate_on_box)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 43: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 57: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 56: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
          ★ `reluApproxTent_eq_left` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:16`
          ★ `reluApproxTent_eq_right` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:24`
      ★ `reluApproxTent_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:33`
    ★ `reluApproxTentIter_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:69`
        ★ `reluApproxTent_square_error_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:44`
    ★ `reluApproxSquareApprox_error_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:77`
    ★ `reluApproxSquareNet_state` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:149`
  ★ `reluApproxSquareNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:285`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_exponential_depth_rate_on_box)_
  ★ `reluApproxSquareApprox_error_le` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:105`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_exponential_depth_rate_on_box)_
★ `exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:298` **← headline**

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
  n9["◆ FunctionClass"]
  n10["◆ reluNetworkClass"]
  n11["· reluApproxSquareNet"]
  n12["· reluApproxTent"]
  n13["· reluApproxTentIter"]
  n14["· reluApproxSquareApprox"]
  n15["◆ reluVec"]
  n16["◆ reluApply"]
  n17["◆ hiddenState"]
  n18["★ reluApproxTent_eq_left"]
  n19["★ reluApproxTent_eq_right"]
  n20["★ reluApproxTent_mem_unitInterval"]
  n21["★ reluApproxTentIter_mem_unitInterval"]
  n22["★ reluApproxTent_square_error_identity"]
  n23["★ reluApproxSquareApprox_error_identity"]
  n24["★ reluApproxSquareNet_state"]
  n25["★ reluApproxSquareNet_realize"]
  n26["★ reluApproxSquareApprox_error_le"]
  n27["★ exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n5 --> n1
  n7 --> n1
  n7 --> n0
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n10 --> n3
  n10 --> n9
  n10 --> n2
  n10 --> n8
  n11 --> n2
  n11 --> n0
  n12 --> n6
  n13 --> n12
  n14 --> n13
  n15 --> n6
  n16 --> n1
  n16 --> n15
  n16 --> n7
  n17 --> n2
  n17 --> n16
  n18 --> n12
  n18 --> n6
  n19 --> n12
  n19 --> n6
  n20 --> n12
  n20 --> n18
  n20 --> n19
  n21 --> n13
  n21 --> n20
  n22 --> n12
  n22 --> n18
  n22 --> n19
  n23 --> n14
  n23 --> n13
  n23 --> n21
  n23 --> n22
  n24 --> n11
  n24 --> n17
  n24 --> n14
  n24 --> n13
  n24 --> n16
  n24 --> n7
  n24 --> n15
  n24 --> n6
  n24 --> n21
  n24 --> n23
  n24 --> n12
  n24 --> n20
  n25 --> n11
  n25 --> n8
  n25 --> n14
  n25 --> n24
  n26 --> n14
  n26 --> n23
  n26 --> n21
  n26 --> n13
  n27 --> n2
  n27 --> n3
  n27 --> n4
  n27 --> n8
  n27 --> n10
  n27 --> n11
  n27 --> n25
  n27 --> n26
  class n27 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
