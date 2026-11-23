# Proof narrative — exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound

Root: **exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound** (theorem) `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:6520` · topic `Nonparametric`
Closure: 39 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 23: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 23: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 9: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, fixedDirectionalDerivative_isHolderSmooth, fixedDirectionalDerivative_taylor_remainder_bound_on_box, …)_
    ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
  ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 104: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, exists_reluNetworkClass_holderSmooth_local_approx_on_centered_box_with_symbolic_budget, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 100: exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 31: exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_uniform_resolution_size_bound, …)_
  ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 138: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 3: parameterCount, mulPolarizationReLUHingeNet, oneHiddenReLUEmpiricalRisk)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 145: exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_uniform_resolution_size_bound, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 219: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 120: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 52: exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_uniform_resolution_size_bound, …)_
    ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 40: exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 54: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, …)_
    ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 53: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, …)_
      ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 73: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        ◆ `intervalSquareReLUHingeNet` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:292`  _(also used by 1: mulPolarizationReLUHingeNet)_
      ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 136: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, …)_
        ◆ `squareReLUHingeInterpolant` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:270`  _(also used by 1: exists_reluNetworkClass_unitInterval_square_fixed_width_depth_rate)_
        ◆ `unitIntervalSquareReLUHingeNet` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:277`  _(also used by 1: exists_fullyConnectedReLUNet_unitInterval_square_approx)_
        ★ `unitIntervalSquareReLUHingeNet_realize` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:494`  _(also used by 1: exists_fullyConnectedReLUNet_unitInterval_square_approx)_
        ◆ `toFullyConnected` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:207`  _(also used by 2: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_uniform_resolution_size_bound)_
        ◆ `intervalSquareReLUHingeInterpolant` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:286`
            ◆ `squareSecantInterpolant` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:260`
            ◆ `squareCellInterpolant` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:265`
          ★ `squareReLUHingeInterpolant_error_le_of_mem_cell` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:352`
        ★ `squareReLUHingeInterpolant_error_le_of_mem_unitInterval` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:525`  _(also used by 2: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_reluNetworkClass_unitInterval_square_fixed_width_depth_rate)_
      ★ `exists_fullyConnectedReLUNet_interval_square_approx` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:587`
    ★ `exists_fullyConnectedReLUNet_mul_approx_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:796`  _(also used by 5: exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ★ `exists_fullyConnectedReLUNet_linear_combination_two` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:1048`  _(also used by 2: exists_fullyConnectedReLUNet_quadratic_two_term_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_uniform_resolution_size_bound)_
      ★ `exists_fullyConnectedReLUNet_linear_combination_two_approx` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:1178`  _(also used by 1: exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box)_
    ★ `exists_fullyConnectedReLUNet_finite_linear_combination_approx` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:1298`
  ★ `exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box_with_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:3080`  _(also used by 1: exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_depth_bound)_
      ★ `isHolderSmoothFunction_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:2867`  _(also used by 1: fixedDirectionalDerivative_taylor_remainder_bound_on_box)_
    ★ `holderSmoothBall_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:3063`  _(also used by 4: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_and_domain_output_bound, …)_
    ★ `taylor_polynomial_as_finite_centered_coordinate_polynomial` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4667`  _(also used by 6: exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_depth_bound, …)_
  ★ `holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4804`  _(also used by 9: exists_reluNetworkClass_holderSmooth_local_approx_on_centered_box_with_symbolic_budget, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_bound, holderSmoothBall_taylor_coefficients_admit_uniform_bound, …)_
★ `exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:6520` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ FunctionClass"]
  n1["◆ IsHolderFunction"]
  n2["◆ IsHolderSmoothFunction"]
  n3["◆ holderBall"]
  n4["◆ holderSmoothBall"]
  n5["◆ bias"]
  n6["▣ DenseLayer"]
  n7["▣ FullyConnectedReLUNet"]
  n8["▣ OneHiddenReLUNet"]
  n9["◆ relu"]
  n10["◆ apply"]
  n11["◆ realize"]
  n12["◆ finiteLinearCombination"]
  n13["◆ reluVec"]
  n14["◆ reluApply"]
  n15["◆ hiddenState"]
  n16["◆ parameterCount"]
  n17["◆ intervalSquareReLUHingeNet"]
  n18["◆ fullyConnectedReLUParameterCount"]
  n19["◆ squareReLUHingeInterpolant"]
  n20["◆ unitIntervalSquareReLUHingeNet"]
  n21["★ unitIntervalSquareReLUHingeNet_realize"]
  n22["◆ toFullyConnected"]
  n23["◆ intervalSquareReLUHingeInterpolant"]
  n24["◆ squareSecantInterpolant"]
  n25["◆ squareCellInterpolant"]
  n26["★ squareReLUHingeInterpolant_error_le_of_mem_cell"]
  n27["★ squareReLUHingeInterpolant_error_le_of_mem_unitInterval"]
  n28["★ exists_fullyConnectedReLUNet_interval_square_approx"]
  n29["★ exists_fullyConnectedReLUNet_mul_approx_on_box"]
  n30["★ exists_fullyConnectedReLUNet_linear_combination_two"]
  n31["★ exists_fullyConnectedReLUNet_linear_combination_two_approx"]
  n32["★ exists_fullyConnectedReLUNet_finite_linear_combination_approx"]
  n33["★ exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box_with_depth_bound"]
  n34["★ isHolderSmoothFunction_taylor_remainder_bound_on_box"]
  n35["★ holderSmoothBall_taylor_remainder_bound_on_box"]
  n36["★ taylor_polynomial_as_finite_centered_coordinate_polynomial"]
  n37["★ holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball"]
  n38["★ exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound"]
  n2 --> n1
  n3 --> n0
  n3 --> n1
  n4 --> n0
  n4 --> n2
  n4 --> n1
  n4 --> n3
  n6 --> n5
  n7 --> n6
  n8 --> n6
  n10 --> n6
  n10 --> n5
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n13 --> n9
  n14 --> n6
  n14 --> n13
  n14 --> n10
  n15 --> n7
  n15 --> n14
  n16 --> n6
  n17 --> n8
  n17 --> n5
  n19 --> n9
  n20 --> n8
  n20 --> n5
  n21 --> n20
  n21 --> n11
  n21 --> n19
  n21 --> n10
  n21 --> n9
  n22 --> n8
  n22 --> n7
  n23 --> n9
  n23 --> n19
  n25 --> n24
  n26 --> n19
  n26 --> n25
  n26 --> n9
  n26 --> n10
  n26 --> n24
  n27 --> n19
  n27 --> n26
  n28 --> n7
  n28 --> n16
  n28 --> n11
  n28 --> n17
  n28 --> n18
  n28 --> n19
  n28 --> n9
  n28 --> n10
  n28 --> n20
  n28 --> n21
  n28 --> n22
  n28 --> n15
  n28 --> n14
  n28 --> n13
  n28 --> n23
  n28 --> n27
  n29 --> n7
  n29 --> n16
  n29 --> n11
  n29 --> n28
  n29 --> n5
  n29 --> n18
  n29 --> n10
  n29 --> n15
  n29 --> n14
  n29 --> n13
  n29 --> n9
  n30 --> n7
  n30 --> n16
  n30 --> n11
  n30 --> n5
  n30 --> n18
  n30 --> n15
  n30 --> n14
  n30 --> n13
  n30 --> n10
  n31 --> n7
  n31 --> n11
  n31 --> n16
  n31 --> n30
  n32 --> n7
  n32 --> n11
  n32 --> n16
  n32 --> n12
  n32 --> n5
  n32 --> n6
  n32 --> n18
  n32 --> n31
  n33 --> n7
  n33 --> n11
  n33 --> n12
  n33 --> n9
  n33 --> n15
  n33 --> n10
  n33 --> n14
  n33 --> n13
  n33 --> n29
  n33 --> n6
  n33 --> n5
  n33 --> n32
  n34 --> n2
  n34 --> n1
  n34 --> n10
  n35 --> n4
  n35 --> n2
  n35 --> n34
  n36 --> n12
  n36 --> n10
  n37 --> n4
  n37 --> n12
  n37 --> n35
  n37 --> n36
  n38 --> n4
  n38 --> n7
  n38 --> n11
  n38 --> n12
  n38 --> n33
  n38 --> n37
  class n38 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
