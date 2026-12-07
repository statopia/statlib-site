# Proof narrative — uncentered_covariance_and_score_bernstein

Root: **uncentered_covariance_and_score_bernstein** (theorem) `Statlib/StatFoundation/RandomVariable/HilbertValue/UncenteredCovarianceScore.lean:12` · topic `StatFoundation`
Closure: 11 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `hilbert_bernstein_parameter_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:1027`
        ★ `bounded_hilbert_partial_sum_integrable` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:610`
            ★ `hilbert_cosh_smooth_derivatives` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:10`
          ★ `hilbert_cosh_increment_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:379`
        ★ `centered_hilbert_cosh_integral_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:495`
      ★ `independent_hilbert_cosh_integral_bound` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:664`
      · `meas_ge_le_ofReal_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:26`  _(also used by 2: ae_moments_tendsto_of_variance_bound, gaussian_quadraticForm_fourth_moment_and_tail)_
    ★ `independent_hilbert_exponential_tail` — private theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:893`
  ★ `hilbert_bernstein_bounded_independent_sum` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/HilbertBernstein.lean:1069`  _(also used by 3: hilbert_mean_empirical_bernstein_confidence_ball, bounded_random_design_ridge_population_risk, kernel_mmd_two_sample_test_level_power)_
  ★ `empirical_covariance_operator_bernstein` — theorem · `Statlib/StatFoundation/RandomVariable/HilbertValue/CovarianceConcentration.lean:44`  _(also used by 1: bounded_random_design_ridge_population_risk)_
★ `uncentered_covariance_and_score_bernstein` — theorem · `Statlib/StatFoundation/RandomVariable/HilbertValue/UncenteredCovarianceScore.lean:12` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ hilbert_bernstein_parameter_bound"]
  n1["★ bounded_hilbert_partial_sum_integrable"]
  n2["★ hilbert_cosh_smooth_derivatives"]
  n3["★ hilbert_cosh_increment_bound"]
  n4["★ centered_hilbert_cosh_integral_bound"]
  n5["★ independent_hilbert_cosh_integral_bound"]
  n6["· meas_ge_le_ofReal_integral_div"]
  n7["★ independent_hilbert_exponential_tail"]
  n8["★ hilbert_bernstein_bounded_independent_sum"]
  n9["★ empirical_covariance_operator_bernstein"]
  n10["★ uncentered_covariance_and_score_bernstein"]
  n3 --> n2
  n4 --> n3
  n5 --> n1
  n5 --> n4
  n7 --> n5
  n7 --> n6
  n8 --> n0
  n8 --> n7
  n9 --> n8
  n10 --> n8
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
