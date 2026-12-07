# Proof narrative — unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability

Root: **unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability** (theorem) `Statlib/Nonparametric/Approximation/SplineFacts.lean:6263` · topic `Nonparametric`
Closure: 33 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `TensorProductSplineSystem` — structure · `Statlib/Nonparametric/Vocabulary/Spline.lean:21`  _(also used by 22: tensor_product_spline_sieve_series_function_measurable, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series, tensor_product_spline_sieve_holder_smooth_approximation_bound_of_pointwise_approximation, …)_
        ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
      ◆ `unitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:56`  _(also used by 11: unit_cube_dyadic_grid_finite_measurable_cover_basis_rate, unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate, unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate, …)_
  ◆ `splineUnitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/Spline.lean:170`  _(also used by 31: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, …)_
    ◆ `positiveDegreeCardinalBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:82`  _(also used by 7: sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc, positiveDegreeCardinalBSpline_nonneg, positiveDegreeCardinalBSpline_ne_zero_of_pos, …)_
    ◆ `positiveDegreeUniformBSplineIntShift` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:113`  _(also used by 7: positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled, …)_
    ◆ `positiveDegreeExtendedBSplineShift` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:120`  _(also used by 10: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled, …)_
    ◆ `positiveDegreeExtendedUniformBSpline` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:126`  _(also used by 10: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled, …)_
  ◆ `tensorProductGridEquiv` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:46`  _(also used by 4: sum_tensorProductPositiveDegreeExtendedBSplineBasis_eq_prod_sum, unitCubeBSplineTensorDual_polynomialReproduction, unitCubePositiveDegreeExtendedBSplineDual_exists_uniform_reproducing_degreeSucc_localStability, …)_
  ◆ `tensorProductGridIndex` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:52`  _(also used by 17: tensorProductLinearBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_continuous, tensorProductPositiveDegreeBSplineBasis_eq_zero_of_exists_scaled_le_index, …)_
    ◆ `tensorProductPositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:133`  _(also used by 10: tensorProductPositiveDegreeExtendedBSplineBasis_continuous, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled, …)_
  ◆ `unitCubePositiveDegreeExtendedBSplineBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:187`  _(also used by 9: unitCubePositiveDegreeExtendedBSplineDual_polynomialEval_fin_linear, unitCubePositiveDegreeExtendedBSplineBasis_ne_zero_imp_coord_scaled_mem_Ioo, unitCubePositiveDegreeExtendedBSplineBasis_continuous, …)_
  ◆ `unitCubePositiveDegreeExtendedBSplineSystem` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Spline.lean:193`  _(also used by 26: unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_grid_rate, …)_
  ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 73: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
  ◆ `tensorProductSplineSieve` — def · `Statlib/Nonparametric/Vocabulary/Spline.lean:158`  _(also used by 51: tensor_product_spline_sieve_series_function_measurable, unit_cube_bspline_sieve_approximation_error_bound_of_local_error, unit_cube_bspline_uniform_sieve_holder_approximation_error_bound_of_local_error, …)_
      ★ `positiveDegreeCardinalBSpline_eq_zero_of_nonpos` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:32`  _(also used by 4: positiveDegreeUniformBSpline_eq_zero_of_scaled_le_index, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_scaled_le_shift, sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc, …)_
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 241: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ★ `positiveDegreeCardinalBSpline_eq_zero_of_ge_degree_plus_two` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:52`  _(also used by 4: positiveDegreeUniformBSplineIntShift_eq_zero_of_shift_add_degree_plus_two_le_scaled, tensorProductPositiveDegreeExtendedBSplineBasis_eq_zero_of_exists_shift_add_degree_plus_two_le_scaled, sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc, …)_
      ★ `positiveDegreeCardinalBSpline_succ_eq_weighted_adjacent` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:1228`  _(also used by 3: sum_positiveDegreeExtendedUniformBSpline_eq_one_of_mem_Icc, positiveDegreeCardinalBSpline_nonneg, positiveDegreeCardinalBSpline_ne_zero_of_pos)_
    ★ `positiveDegreeCardinalBSpline_marsdenIdentity` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:2267`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineDual_exists_uniform_reproducing_degreeSucc_localStability)_
        ★ `positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:344`  _(also used by 1: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo)_
        ★ `positiveDegreeUniformBSplineIntShift_eq_zero_of_scaled_le_shift` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:319`  _(also used by 2: positiveDegreeExtendedUniformBSpline_ne_zero_imp_scaled_mem_Ioo, unitCubePositiveDegreeExtendedBSplineDual_exists_uniform_reproducing_degreeSucc_localStability)_
      ★ `positiveDegreeExtendedUniformBSpline_linearIndependent_on_Icc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:373`
    ★ `unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:954`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineDual_polynomialEval_fin_linear)_
        ★ `positiveDegreeCardinalBSpline_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:27`  _(also used by 1: positiveDegreeUniformBSpline_continuous)_
      ★ `positiveDegreeUniformBSplineIntShift_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:310`
    ★ `positiveDegreeExtendedUniformBSpline_continuous` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:336`  _(also used by 1: tensorProductPositiveDegreeExtendedBSplineBasis_continuous)_
  ★ `unitCubePositiveDegreeExtendedBSplineDual_exists_reproducing_degreeSucc_localStability` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:5492`  _(also used by 1: unitCubePositiveDegreeExtendedBSplineDual_exists_uniform_reproducing_degreeSucc_localStability)_
  ★ `unitCubeBSplineTensorDual_polynomialReproduction_degreeSucc` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:4156`  _(also used by 1: unitCubeBSplineTensorDual_exists_uniform_sub_reproduction_degreeSucc_localStability_of_univariate)_
  ★ `unitCubeBSplineTensorDual_localStability` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:5314`  _(also used by 1: unitCubeBSplineTensorDual_exists_uniform_sub_reproduction_degreeSucc_localStability_of_univariate)_
★ `unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability` — theorem · `Statlib/Nonparametric/Approximation/SplineFacts.lean:6263` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ TensorProductSplineSystem"]
  n1["◆ unitCubeSet"]
  n2["◆ unitCubeDomain"]
  n3["◆ splineUnitCubeDomain"]
  n4["◆ positiveDegreeCardinalBSpline"]
  n5["◆ positiveDegreeUniformBSplineIntShift"]
  n6["◆ positiveDegreeExtendedBSplineShift"]
  n7["◆ positiveDegreeExtendedUniformBSpline"]
  n8["◆ tensorProductGridEquiv"]
  n9["◆ tensorProductGridIndex"]
  n10["◆ tensorProductPositiveDegreeExtendedBSplineBasis"]
  n11["◆ unitCubePositiveDegreeExtendedBSplineBasis"]
  n12["◆ unitCubePositiveDegreeExtendedBSplineSystem"]
  n13["◆ seriesFunction"]
  n14["◆ tensorProductSplineSieve"]
  n15["★ positiveDegreeCardinalBSpline_eq_zero_of_nonpos"]
  n16["◆ bias"]
  n17["▣ DenseLayer"]
  n18["◆ apply"]
  n19["★ positiveDegreeCardinalBSpline_eq_zero_of_ge_degree_plus_two"]
  n20["★ positiveDegreeCardinalBSpline_succ_eq_weighted_adjacent"]
  n21["★ positiveDegreeCardinalBSpline_marsdenIdentity"]
  n22["★ positiveDegreeExtendedUniformBSpline_eq_zero_of_shift_add_degree_plus_two_le_scaled"]
  n23["★ positiveDegreeUniformBSplineIntShift_eq_zero_of_scaled_le_shift"]
  n24["★ positiveDegreeExtendedUniformBSpline_linearIndependent_on_Icc"]
  n25["★ unitCubePositiveDegreeExtendedBSplineBasis_linearIndependent_oneDim"]
  n26["★ positiveDegreeCardinalBSpline_continuous"]
  n27["★ positiveDegreeUniformBSplineIntShift_continuous"]
  n28["★ positiveDegreeExtendedUniformBSpline_continuous"]
  n29["★ unitCubePositiveDegreeExtendedBSplineDual_exists_reproducing_degreeSucc_localStability"]
  n30["★ unitCubeBSplineTensorDual_polynomialReproduction_degreeSucc"]
  n31["★ unitCubeBSplineTensorDual_localStability"]
  n32["★ unitCubeBSplineTensorDual_exists_sub_reproduction_degreeSucc_localStability"]
  n2 --> n1
  n3 --> n2
  n5 --> n4
  n7 --> n5
  n7 --> n6
  n9 --> n8
  n10 --> n7
  n10 --> n9
  n11 --> n3
  n11 --> n10
  n12 --> n0
  n12 --> n3
  n12 --> n11
  n12 --> n10
  n12 --> n7
  n12 --> n5
  n12 --> n4
  n14 --> n0
  n15 --> n4
  n17 --> n16
  n18 --> n17
  n18 --> n16
  n19 --> n4
  n20 --> n4
  n20 --> n15
  n20 --> n18
  n20 --> n19
  n21 --> n4
  n21 --> n15
  n21 --> n18
  n21 --> n19
  n21 --> n20
  n22 --> n6
  n22 --> n7
  n22 --> n5
  n22 --> n19
  n23 --> n5
  n23 --> n15
  n24 --> n7
  n24 --> n18
  n24 --> n22
  n24 --> n6
  n24 --> n23
  n24 --> n4
  n24 --> n5
  n25 --> n12
  n25 --> n3
  n25 --> n11
  n25 --> n9
  n25 --> n8
  n25 --> n7
  n25 --> n10
  n25 --> n24
  n26 --> n4
  n27 --> n5
  n27 --> n26
  n28 --> n7
  n28 --> n27
  n28 --> n6
  n29 --> n12
  n29 --> n3
  n29 --> n13
  n29 --> n14
  n29 --> n9
  n29 --> n4
  n29 --> n7
  n29 --> n5
  n29 --> n6
  n29 --> n21
  n29 --> n18
  n29 --> n8
  n29 --> n11
  n29 --> n10
  n29 --> n25
  n29 --> n28
  n30 --> n12
  n30 --> n3
  n30 --> n13
  n30 --> n14
  n30 --> n9
  n30 --> n10
  n30 --> n8
  n30 --> n11
  n30 --> n18
  n30 --> n25
  n30 --> n7
  n31 --> n12
  n31 --> n3
  n31 --> n14
  n31 --> n9
  n31 --> n11
  n31 --> n10
  n31 --> n8
  n31 --> n7
  n31 --> n18
  n32 --> n12
  n32 --> n3
  n32 --> n13
  n32 --> n14
  n32 --> n29
  n32 --> n9
  n32 --> n8
  n32 --> n11
  n32 --> n30
  n32 --> n31
  class n32 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
