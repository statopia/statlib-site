# Proof narrative — exists_reluNetworkClass_mul_fixed_width_rate_on_box

Root: **exists_reluNetworkClass_mul_fixed_width_rate_on_box** (theorem) `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:786` · topic `Nonparametric`
Closure: 42 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 136: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 102: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 32: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 74: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 137: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 147: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 222: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 122: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 100: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `shallowReLUResolutionRate` — noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30698`  _(also used by 31: reluApprox_blockDeltaSum_rate_from_component_rates, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, reluApprox_blockwiseFineGrid_hstate_from_variable_block_witnesses, …)_
    · `reluApproxSquareNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:122`  _(also used by 1: exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate)_
    ◆ `FullyConnectedReLUNet.precomposeScalarAffine` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:317`
    · `reluApproxMulAffineCoeff` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:384`
    · `reluApproxMulSquareInput` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:390`
    ★ `reluApproxMulSquareInput_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:397`
        · `reluApproxTent` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:13`
      · `reluApproxTentIter` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:58`
    · `reluApproxSquareApprox` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:63`
          ★ `reluApproxTent_eq_left` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:16`
          ★ `reluApproxTent_eq_right` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:24`
        ★ `reluApproxTent_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:33`
      ★ `reluApproxTentIter_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:69`
        ★ `reluApproxTent_square_error_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:44`
      ★ `reluApproxSquareApprox_error_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:77`
    ★ `reluApproxSquareApprox_error_le` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:105`  _(also used by 1: exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate)_
        ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 41: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
        ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 54: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 53: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
        ★ `FullyConnectedReLUNet.precomposeScalarAffine_input_reluApply` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:329`
      ★ `FullyConnectedReLUNet.precomposeScalarAffine_hiddenState` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:351`
    ★ `FullyConnectedReLUNet.precomposeScalarAffine_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:368`
      ★ `reluApproxSquareNet_state` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:149`
    ★ `reluApproxSquareNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:285`  _(also used by 1: exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate)_
      ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20624`  _(also used by 2: exists_reluApproxBoxGateScanNet, holder_smooth_shallow_relu_neural_network_approximation_at_resolution)_
    ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22617`  _(also used by 9: finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound, twoScale_decoded_taylor_blockwise_serial_global_error_bound, …)_
    · `reluApproxMulPolarizationCoeff` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:394`
    ★ `reluApproxMul_polarization_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:425`
  ★ `exists_reluNetworkClass_mul_fixed_width_exponential_depth_rate_on_box` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:438`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_rate_scaled_family)_
  ★ `reluApprox_exponential_refinement_le_rate` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:529`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_rate_scaled_family)_
★ `exists_reluNetworkClass_mul_fixed_width_rate_on_box` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:786` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fullyConnectedReLUParameterCount"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["◆ parameterCount"]
  n4["◆ FunctionClass"]
  n5["▣ FullyConnectedReLUNet"]
  n6["▣ OneHiddenReLUNet"]
  n7["◆ relu"]
  n8["◆ apply"]
  n9["◆ realize"]
  n10["◆ reluNetworkClass"]
  n11["◆ shallowReLUResolutionRate"]
  n12["· reluApproxSquareNet"]
  n13["◆ FullyConnectedReLUNet.precomposeScalarAffine"]
  n14["· reluApproxMulAffineCoeff"]
  n15["· reluApproxMulSquareInput"]
  n16["★ reluApproxMulSquareInput_mem_unitInterval"]
  n17["· reluApproxTent"]
  n18["· reluApproxTentIter"]
  n19["· reluApproxSquareApprox"]
  n20["★ reluApproxTent_eq_left"]
  n21["★ reluApproxTent_eq_right"]
  n22["★ reluApproxTent_mem_unitInterval"]
  n23["★ reluApproxTentIter_mem_unitInterval"]
  n24["★ reluApproxTent_square_error_identity"]
  n25["★ reluApproxSquareApprox_error_identity"]
  n26["★ reluApproxSquareApprox_error_le"]
  n27["◆ reluVec"]
  n28["◆ reluApply"]
  n29["◆ hiddenState"]
  n30["★ FullyConnectedReLUNet.precomposeScalarAffine_input_reluApply"]
  n31["★ FullyConnectedReLUNet.precomposeScalarAffine_hiddenState"]
  n32["★ FullyConnectedReLUNet.precomposeScalarAffine_realize"]
  n33["★ reluApproxSquareNet_state"]
  n34["★ reluApproxSquareNet_realize"]
  n35["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound"]
  n36["★ finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound"]
  n37["· reluApproxMulPolarizationCoeff"]
  n38["★ reluApproxMul_polarization_identity"]
  n39["★ exists_reluNetworkClass_mul_fixed_width_exponential_depth_rate_on_box"]
  n40["★ reluApprox_exponential_refinement_le_rate"]
  n41["★ exists_reluNetworkClass_mul_fixed_width_rate_on_box"]
  n2 --> n1
  n3 --> n2
  n5 --> n2
  n6 --> n2
  n8 --> n2
  n8 --> n1
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n10 --> n3
  n10 --> n4
  n10 --> n5
  n10 --> n9
  n12 --> n5
  n12 --> n1
  n13 --> n5
  n13 --> n1
  n15 --> n14
  n16 --> n15
  n16 --> n14
  n17 --> n7
  n18 --> n17
  n19 --> n18
  n20 --> n17
  n20 --> n7
  n21 --> n17
  n21 --> n7
  n22 --> n17
  n22 --> n20
  n22 --> n21
  n23 --> n18
  n23 --> n22
  n24 --> n17
  n24 --> n20
  n24 --> n21
  n25 --> n19
  n25 --> n18
  n25 --> n23
  n25 --> n24
  n26 --> n19
  n26 --> n25
  n26 --> n23
  n26 --> n18
  n27 --> n7
  n28 --> n2
  n28 --> n27
  n28 --> n8
  n29 --> n5
  n29 --> n28
  n30 --> n5
  n30 --> n13
  n30 --> n28
  n30 --> n8
  n30 --> n27
  n30 --> n1
  n31 --> n5
  n31 --> n13
  n31 --> n29
  n31 --> n30
  n31 --> n28
  n32 --> n5
  n32 --> n13
  n32 --> n9
  n32 --> n31
  n32 --> n29
  n33 --> n12
  n33 --> n29
  n33 --> n19
  n33 --> n18
  n33 --> n28
  n33 --> n8
  n33 --> n27
  n33 --> n7
  n33 --> n23
  n33 --> n25
  n33 --> n17
  n33 --> n22
  n34 --> n12
  n34 --> n9
  n34 --> n19
  n34 --> n33
  n35 --> n10
  n35 --> n5
  n35 --> n3
  n35 --> n0
  n35 --> n9
  n35 --> n7
  n35 --> n28
  n35 --> n29
  n35 --> n2
  n35 --> n1
  n35 --> n27
  n35 --> n8
  n36 --> n10
  n36 --> n0
  n36 --> n5
  n36 --> n3
  n36 --> n9
  n36 --> n35
  n36 --> n8
  n38 --> n37
  n38 --> n15
  n38 --> n14
  n39 --> n0
  n39 --> n10
  n39 --> n5
  n39 --> n12
  n39 --> n13
  n39 --> n14
  n39 --> n9
  n39 --> n15
  n39 --> n3
  n39 --> n16
  n39 --> n26
  n39 --> n32
  n39 --> n19
  n39 --> n8
  n39 --> n34
  n39 --> n36
  n39 --> n37
  n39 --> n38
  n40 --> n11
  n41 --> n0
  n41 --> n10
  n41 --> n11
  n41 --> n39
  n41 --> n40
  class n41 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
