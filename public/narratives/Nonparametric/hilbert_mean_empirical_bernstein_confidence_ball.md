# Proof narrative — hilbert_mean_empirical_bernstein_confidence_ball

Root: **hilbert_mean_empirical_bernstein_confidence_ball** (theorem) `Statlib/Nonparametric/FunctionalData/HilbertEmpiricalBernstein.lean:15` · topic `Nonparametric`
Closure: 18 declarations across 9 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `FunctionalData` — abbrev · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:15`  _(also used by 5: meanEstimator_pointwise_holder, leading_functional_pca_perturbation_bound, bounded_random_design_ridge_population_risk, …)_
  ◆ `functionalMeanEstimator` — noncomputable def · `Statlib/Nonparametric/FunctionalData/Vocabulary.lean:23`  _(also used by 5: meanEstimator_unbiased, meanEstimator_l2_error, meanEstimator_pointwise_holder, …)_
    ◆ `hilbertMean` — noncomputable def · `Statlib/StatFoundation/RandomVariable/HilbertValue/Vocabulary.lean:22`  _(also used by 5: meanEstimator_unbiased, meanEstimator_l2_error, meanEstimator_pointwise_holder, …)_
  ★ `hv_orthogonality` — theorem · `Statlib/StatFoundation/RandomVariable/HilbertValue/Covariance.lean:55`
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ★ `bernstein_bounded_sum_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/bernstein_bounded_sum_meas_ge_le_exp.lean:9`  _(also used by 1: matrix_bernstein_one_sided)_
    ★ `hilbert_bernstein_parameter_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:1027`
        ★ `bounded_hilbert_partial_sum_integrable` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:610`
            ★ `hilbert_cosh_smooth_derivatives` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:10`
          ★ `hilbert_cosh_increment_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:379`
        ★ `centered_hilbert_cosh_integral_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:495`
      ★ `independent_hilbert_cosh_integral_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:664`
      · `meas_ge_le_ofReal_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:26`  _(also used by 2: ae_moments_tendsto_of_variance_bound, gaussian_quadraticForm_fourth_moment_and_tail)_
    ★ `independent_hilbert_exponential_tail` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:893`
  ★ `hilbert_bernstein_bounded_independent_sum` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:1069`  _(also used by 4: bounded_random_design_ridge_population_risk, kernel_mmd_two_sample_test_level_power, empirical_covariance_operator_bernstein, …)_
★ `hilbert_mean_empirical_bernstein_confidence_ball` — theorem · `Statlib/Nonparametric/FunctionalData/HilbertEmpiricalBernstein.lean:15` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ FunctionalData"]
  n1["◆ functionalMeanEstimator"]
  n2["◆ hilbertMean"]
  n3["★ hv_orthogonality"]
  n4["◆ bias"]
  n5["▣ DenseLayer"]
  n6["◆ apply"]
  n7["★ bernstein_bounded_sum_meas_ge_le_exp"]
  n8["★ hilbert_bernstein_parameter_bound"]
  n9["★ bounded_hilbert_partial_sum_integrable"]
  n10["★ hilbert_cosh_smooth_derivatives"]
  n11["★ hilbert_cosh_increment_bound"]
  n12["★ centered_hilbert_cosh_integral_bound"]
  n13["★ independent_hilbert_cosh_integral_bound"]
  n14["· meas_ge_le_ofReal_integral_div"]
  n15["★ independent_hilbert_exponential_tail"]
  n16["★ hilbert_bernstein_bounded_independent_sum"]
  n17["★ hilbert_mean_empirical_bernstein_confidence_ball"]
  n1 --> n0
  n3 --> n2
  n5 --> n4
  n6 --> n5
  n6 --> n4
  n11 --> n10
  n12 --> n11
  n13 --> n9
  n13 --> n12
  n15 --> n13
  n15 --> n14
  n16 --> n8
  n16 --> n15
  n17 --> n1
  n17 --> n3
  n17 --> n6
  n17 --> n7
  n17 --> n16
  n17 --> n0
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
