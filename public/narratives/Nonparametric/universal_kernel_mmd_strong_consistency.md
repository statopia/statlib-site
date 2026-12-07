# Proof narrative — universal_kernel_mmd_strong_consistency

Root: **universal_kernel_mmd_strong_consistency** (theorem) `Statlib/Nonparametric/Testing/UniversalMMD.lean:17` · topic `Nonparametric`
Closure: 15 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 132: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ★ `hilbert_bernstein_parameter_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:1027`
          ★ `bounded_hilbert_partial_sum_integrable` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:610`
            ★ `hilbert_cosh_smooth_derivatives` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:10`
            ★ `hilbert_cosh_increment_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:379`
          ★ `centered_hilbert_cosh_integral_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:495`
        ★ `independent_hilbert_cosh_integral_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:664`
        · `meas_ge_le_ofReal_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:26`  _(also used by 2: ae_moments_tendsto_of_variance_bound, gaussian_quadraticForm_fourth_moment_and_tail)_
      ★ `independent_hilbert_exponential_tail` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:893`
    ★ `hilbert_bernstein_bounded_independent_sum` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:1069`  _(also used by 4: hilbert_mean_empirical_bernstein_confidence_ball, bounded_random_design_ridge_population_risk, empirical_covariance_operator_bernstein, …)_
  ★ `kernel_mmd_two_sample_test_level_power` — theorem · `Statlib/Nonparametric/Testing/KernelMMD.lean:15`
★ `universal_kernel_mmd_strong_consistency` — theorem · `Statlib/Nonparametric/Testing/UniversalMMD.lean:17` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["◆ apply"]
  n4["★ hilbert_bernstein_parameter_bound"]
  n5["★ bounded_hilbert_partial_sum_integrable"]
  n6["★ hilbert_cosh_smooth_derivatives"]
  n7["★ hilbert_cosh_increment_bound"]
  n8["★ centered_hilbert_cosh_integral_bound"]
  n9["★ independent_hilbert_cosh_integral_bound"]
  n10["· meas_ge_le_ofReal_integral_div"]
  n11["★ independent_hilbert_exponential_tail"]
  n12["★ hilbert_bernstein_bounded_independent_sum"]
  n13["★ kernel_mmd_two_sample_test_level_power"]
  n14["★ universal_kernel_mmd_strong_consistency"]
  n2 --> n1
  n3 --> n2
  n3 --> n1
  n7 --> n6
  n8 --> n7
  n9 --> n5
  n9 --> n8
  n11 --> n9
  n11 --> n10
  n12 --> n4
  n12 --> n11
  n13 --> n0
  n13 --> n3
  n13 --> n12
  n14 --> n0
  n14 --> n3
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
