# Proof narrative — unit_cube_holder_regression_minimax_rate

Root: **unit_cube_holder_regression_minimax_rate** (theorem) `Statlib/Nonparametric/Minimax/HolderRegressionMinimax.lean:26` · topic `Nonparametric`
Closure: 35 declarations across 21 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 20: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
  ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 29: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `unitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:56`  _(also used by 9: unit_cube_dyadic_grid_finite_measurable_cover_basis_rate, unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate, unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate, …)_
  ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 73: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
  ◆ `haarDyadicCell1D` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:41`  _(also used by 1: unit_cube_haar_histogram_holder_risk_le)_
  ◆ `dyadicGridEquiv` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:30`  _(also used by 1: unit_cube_haar_histogram_holder_risk_le)_
  ◆ `dyadicGridIndex` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:36`  _(also used by 1: unit_cube_haar_histogram_holder_risk_le)_
  ◆ `haarScalingCell` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:46`  _(also used by 2: unit_cube_holder_density_minimax_rate, unit_cube_haar_histogram_holder_risk_le)_
  ◆ `haarScalingBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:51`  _(also used by 6: haar_wavelet_zero_order_holder_projection_rate_of_cell_selector, haar_wavelet_zero_order_uniform_sieve_holder_approximation_rate_of_projection_error, unit_cube_holder_density_minimax_rate, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 242: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ★ `series_function_measurable_of_basis_measurable` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:156`  _(also used by 2: tensor_product_spline_sieve_series_function_measurable, wavelet_sieve_series_function_measurable_of_system)_
  ★ `haarScalingCell_measurable` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:14`  _(also used by 1: unit_cube_haar_histogram_holder_risk_le)_
  ★ `haarScalingBasis_measurable` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:24`  _(also used by 4: haar_wavelet_zero_order_uniform_sieve_holder_approximation_rate_of_projection_error, haarScalingWaveletSystem_isMeasurable, unit_cube_holder_density_minimax_rate, …)_
  ◆ `integratedSquaredError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Risk.lean:60`  _(also used by 42: supNormBall_classApproximationError_self_le_zero, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 4: kernel_density_l1_error_concentration, tendsto_semicircle_of_moments, klDiv_conditional_pi_chain_step_3, …)_
  ★ `integratedSquaredError_eq_norm_toLp_sub_sq` — theorem · `Statlib/Nonparametric/Risk/L2Bridge.lean:11`  _(also used by 4: orthonormal_series_projection_ise_eq_sieveApproximationError, unit_cube_holder_density_minimax_lower_bound, unit_cube_holder_density_minimax_rate, …)_
  · `series_function_abs_le_sum_abs_coeff_mul_abs_basis` — lemma · `Statlib/Nonparametric/Approximation/Sieve.lean:18`
      ★ `finite_orthonormal_norm_sq` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:10`
    ★ `finite_orthonormal_error_decomposition` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:31`
    ★ `coordinate_errors_integrable` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:75`
  ★ `orthonormal_series_expected_squared_error` — theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:94`  _(also used by 2: orthonormal_series_projection_ise_eq_sieveApproximationError, orthogonal_series_density_risk_le)_
      ◆ `FunctionalData` — abbrev · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:15`  _(also used by 6: hilbert_mean_empirical_bernstein_confidence_ball, meanEstimator_pointwise_holder, leading_functional_pca_perturbation_bound, …)_
  ◆ `functionalMeanEstimator` — noncomputable def · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:23`  _(also used by 4: hilbert_mean_empirical_bernstein_confidence_ball, meanEstimator_unbiased, meanEstimator_pointwise_holder, …)_
    ◆ `hilbertMean` — noncomputable def · `Statlib/StatFoundation/RandomVariable/HilbertValue/Vocabulary.lean:22`  _(also used by 5: meanEstimator_unbiased, meanEstimator_pointwise_holder, hilbertCovarianceForm_integrability_bridge, …)_
  ★ `meanEstimator_l2_error` — theorem · `Statlib/Nonparametric/FunctionalData/Mean.lean:47`  _(also used by 1: orthogonal_series_density_risk_le)_
  ★ `dyadic_bias_variance_balance` — theorem · `Statlib/StatFoundation/BasicAnalysis/DyadicRateBalance.lean:10`  _(also used by 2: adaptive_dyadic_spline_gaussian_risk_rate, unit_cube_haar_histogram_holder_rate_le)_
    ★ `exists_unit_cube_holder_density_hypercube` — theorem · `Statlib/Nonparametric/Minimax/HolderDensityHypercube.lean:15`  _(also used by 1: unit_cube_holder_density_minimax_lower_bound)_
      ◆ `hellingerDist` — def · `Statlib/StatFoundation/InformationTheory/Hellinger.lean:9`
      ★ `hellingerDist_withDensity` — theorem · `Statlib/StatFoundation/InformationTheory/Hellinger.lean:18`
      ★ `assouad_lower_bound_of_dominated_hypercube` — theorem · `Statlib/StatFoundation/Statistics/Decision/Assouad.lean:19`
    ★ `assouad_lower_bound_of_iid_hellinger_hypercube` — theorem · `Statlib/StatFoundation/Statistics/Decision/AssouadIID.lean:12`  _(also used by 1: unit_cube_holder_density_minimax_lower_bound)_
  ★ `bernoulli_holder_regression_minimax_lower_bound` — theorem · `Statlib/Nonparametric/Minimax/HolderRegressionLower.lean:20`
★ `unit_cube_holder_regression_minimax_rate` — theorem · `Statlib/Nonparametric/Minimax/HolderRegressionMinimax.lean:26` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ unitCubeSet"]
  n1["◆ IsHolderFunction"]
  n2["◆ unitCubeDomain"]
  n3["◆ seriesFunction"]
  n4["◆ haarDyadicCell1D"]
  n5["◆ dyadicGridEquiv"]
  n6["◆ dyadicGridIndex"]
  n7["◆ haarScalingCell"]
  n8["◆ haarScalingBasis"]
  n9["◆ bias"]
  n10["▣ DenseLayer"]
  n11["◆ apply"]
  n12["★ series_function_measurable_of_basis_measurable"]
  n13["★ haarScalingCell_measurable"]
  n14["★ haarScalingBasis_measurable"]
  n15["◆ integratedSquaredError"]
  n16["· integral_eq_lintegral_toReal_of_nonneg"]
  n17["★ integratedSquaredError_eq_norm_toLp_sub_sq"]
  n18["· series_function_abs_le_sum_abs_coeff_mul_abs_basis"]
  n19["★ finite_orthonormal_norm_sq"]
  n20["★ finite_orthonormal_error_decomposition"]
  n21["★ coordinate_errors_integrable"]
  n22["★ orthonormal_series_expected_squared_error"]
  n23["◆ FunctionalData"]
  n24["◆ functionalMeanEstimator"]
  n25["◆ hilbertMean"]
  n26["★ meanEstimator_l2_error"]
  n27["★ dyadic_bias_variance_balance"]
  n28["★ exists_unit_cube_holder_density_hypercube"]
  n29["◆ hellingerDist"]
  n30["★ hellingerDist_withDensity"]
  n31["★ assouad_lower_bound_of_dominated_hypercube"]
  n32["★ assouad_lower_bound_of_iid_hellinger_hypercube"]
  n33["★ bernoulli_holder_regression_minimax_lower_bound"]
  n34["★ unit_cube_holder_regression_minimax_rate"]
  n2 --> n0
  n6 --> n5
  n7 --> n4
  n7 --> n6
  n8 --> n7
  n10 --> n9
  n11 --> n10
  n11 --> n9
  n12 --> n3
  n13 --> n7
  n13 --> n4
  n14 --> n8
  n14 --> n13
  n17 --> n15
  n17 --> n11
  n17 --> n16
  n18 --> n3
  n20 --> n19
  n22 --> n20
  n22 --> n21
  n24 --> n23
  n26 --> n24
  n26 --> n25
  n26 --> n11
  n28 --> n0
  n28 --> n1
  n28 --> n2
  n28 --> n11
  n30 --> n29
  n32 --> n29
  n32 --> n30
  n32 --> n16
  n32 --> n31
  n33 --> n0
  n33 --> n1
  n33 --> n2
  n33 --> n28
  n33 --> n17
  n33 --> n15
  n33 --> n11
  n33 --> n32
  n34 --> n0
  n34 --> n1
  n34 --> n2
  n34 --> n3
  n34 --> n8
  n34 --> n11
  n34 --> n12
  n34 --> n14
  n34 --> n15
  n34 --> n17
  n34 --> n18
  n34 --> n4
  n34 --> n7
  n34 --> n6
  n34 --> n13
  n34 --> n5
  n34 --> n22
  n34 --> n26
  n34 --> n24
  n34 --> n27
  n34 --> n33
  class n34 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
