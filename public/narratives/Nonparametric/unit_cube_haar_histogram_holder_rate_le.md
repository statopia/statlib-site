# Proof narrative — unit_cube_haar_histogram_holder_rate_le

Root: **unit_cube_haar_histogram_holder_rate_le** (theorem) `Statlib/Nonparametric/SeriesEstimation/HaarRate.lean:14` · topic `Nonparametric`
Closure: 29 declarations across 17 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 16: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
  ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 25: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `unitCubeDomain` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:56`  _(also used by 5: unit_cube_dyadic_grid_finite_measurable_cover_basis_rate, unit_cube_haar_selector_zero_order_uniform_sieve_holder_approximation_rate, unit_cube_haar_selector_positive_holder_uniform_sieve_approximation_rate, …)_
  ◆ `integratedSquaredError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Risk.lean:60`  _(also used by 37: supNormBall_classApproximationError_self_le_zero, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
  ◆ `seriesFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Sieve.lean:27`  _(also used by 70: selector_indicator_holder_series_pointwise_approximation_bound, selector_indicator_holder_series_integrated_squared_error_bound, selector_indicator_holder_class_approximation_error_le_of_net, …)_
    ◆ `haarDyadicCell1D` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:41`
    ◆ `dyadicGridEquiv` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:30`
    ◆ `dyadicGridIndex` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:36`
    ◆ `haarScalingCell` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:46`
  ◆ `haarScalingBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:51`  _(also used by 3: haar_wavelet_zero_order_holder_projection_rate_of_cell_selector, haar_wavelet_zero_order_uniform_sieve_holder_approximation_rate_of_projection_error, haarScalingWaveletSystem)_
    ★ `haarScalingCell_measurable` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:14`
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 225: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ★ `haarScalingBasis_measurable` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:24`  _(also used by 2: haar_wavelet_zero_order_uniform_sieve_holder_approximation_rate_of_projection_error, haarScalingWaveletSystem_isMeasurable)_
        · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 4: kernel_density_l1_error_concentration, tendsto_semicircle_of_moments, klDiv_conditional_pi_chain_step_3, …)_
      ★ `integratedSquaredError_eq_norm_toLp_sub_sq` — theorem · `Statlib/Nonparametric/Risk/L2Bridge.lean:11`  _(also used by 1: orthonormal_series_projection_ise_eq_sieveApproximationError)_
          ◆ `FunctionalData` — abbrev · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:15`  _(also used by 4: meanEstimator_pointwise_holder, leading_functional_pca_perturbation_bound, sampleNormalEquations, …)_
      ◆ `functionalMeanEstimator` — noncomputable def · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:23`  _(also used by 2: meanEstimator_unbiased, meanEstimator_pointwise_holder)_
        ◆ `hilbertMean` — noncomputable def · `Statlib/StatFoundation/RandomVariable/HilbertValue/Vocabulary.lean:22`  _(also used by 5: meanEstimator_unbiased, meanEstimator_pointwise_holder, hilbertCovarianceForm_integrability_bridge, …)_
      ★ `meanEstimator_l2_error` — theorem · `Statlib/Nonparametric/FunctionalData/Mean.lean:47`
          ★ `finite_orthonormal_norm_sq` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:10`
        ★ `finite_orthonormal_error_decomposition` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:31`
        ★ `coordinate_errors_integrable` — private theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:75`
      ★ `orthonormal_series_expected_squared_error` — theorem · `Statlib/StatFoundation/Statistics/Estimation/OrthogonalSeries.lean:94`  _(also used by 1: orthonormal_series_projection_ise_eq_sieveApproximationError)_
    ★ `orthogonal_series_density_risk_le` — theorem · `Statlib/Nonparametric/SeriesEstimation/OrthogonalDensity.lean:16`
  ★ `unit_cube_haar_histogram_holder_risk_le` — theorem · `Statlib/Nonparametric/SeriesEstimation/HaarHistogram.lean:12`
  ★ `dyadic_bias_variance_balance` — theorem · `Statlib/StatFoundation/BasicAnalysis/DyadicRateBalance.lean:10`
★ `unit_cube_haar_histogram_holder_rate_le` — theorem · `Statlib/Nonparametric/SeriesEstimation/HaarRate.lean:14` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ unitCubeSet"]
  n1["◆ IsHolderFunction"]
  n2["◆ unitCubeDomain"]
  n3["◆ integratedSquaredError"]
  n4["◆ seriesFunction"]
  n5["◆ haarDyadicCell1D"]
  n6["◆ dyadicGridEquiv"]
  n7["◆ dyadicGridIndex"]
  n8["◆ haarScalingCell"]
  n9["◆ haarScalingBasis"]
  n10["★ haarScalingCell_measurable"]
  n11["◆ bias"]
  n12["▣ DenseLayer"]
  n13["◆ apply"]
  n14["★ haarScalingBasis_measurable"]
  n15["· integral_eq_lintegral_toReal_of_nonneg"]
  n16["★ integratedSquaredError_eq_norm_toLp_sub_sq"]
  n17["◆ FunctionalData"]
  n18["◆ functionalMeanEstimator"]
  n19["◆ hilbertMean"]
  n20["★ meanEstimator_l2_error"]
  n21["★ finite_orthonormal_norm_sq"]
  n22["★ finite_orthonormal_error_decomposition"]
  n23["★ coordinate_errors_integrable"]
  n24["★ orthonormal_series_expected_squared_error"]
  n25["★ orthogonal_series_density_risk_le"]
  n26["★ unit_cube_haar_histogram_holder_risk_le"]
  n27["★ dyadic_bias_variance_balance"]
  n28["★ unit_cube_haar_histogram_holder_rate_le"]
  n2 --> n0
  n7 --> n6
  n8 --> n5
  n8 --> n7
  n9 --> n8
  n10 --> n8
  n10 --> n5
  n12 --> n11
  n13 --> n12
  n13 --> n11
  n14 --> n9
  n14 --> n10
  n16 --> n3
  n16 --> n13
  n16 --> n15
  n18 --> n17
  n20 --> n18
  n20 --> n19
  n20 --> n13
  n22 --> n21
  n24 --> n22
  n24 --> n23
  n25 --> n3
  n25 --> n4
  n25 --> n13
  n25 --> n16
  n25 --> n20
  n25 --> n18
  n25 --> n24
  n26 --> n0
  n26 --> n1
  n26 --> n2
  n26 --> n3
  n26 --> n4
  n26 --> n9
  n26 --> n8
  n26 --> n10
  n26 --> n5
  n26 --> n7
  n26 --> n13
  n26 --> n6
  n26 --> n14
  n26 --> n25
  n28 --> n0
  n28 --> n1
  n28 --> n2
  n28 --> n3
  n28 --> n4
  n28 --> n9
  n28 --> n26
  n28 --> n27
  class n28 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
