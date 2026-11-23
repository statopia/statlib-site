# Proof narrative — prob_empiricalCovarianceGap_gt_of_expectation

Root: **prob_empiricalCovarianceGap_gt_of_expectation** (theorem) `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:640` · topic `HighDim`
Closure: 18 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 133: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ◆ `populationSecondMomentAverage` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:62`
    ◆ `sampleSecondMoment` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:199`  _(also used by 62: finite_l1_quadratic_rademacher_sample_envelope_entrywise_good_bound, sample_covariance_entry_centered_representation, sample_covariance_entry_bad_event_eq_centered_product_event, …)_
  ◆ `empiricalCovarianceGap` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:75`
      ★ `bernstein_bounded_sum_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/bernstein_bounded_sum_meas_abs_ge_le_two_exp.lean:11`  _(also used by 1: cell_fluctuation_bernstein)_
    ★ `finite_iSup_abs_mean_expectation_le_of_bernstein` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/FiniteMaxBernsteinExpectation.lean:20`
    · `populationSecondMomentAverage_apply` — lemma · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:88`
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, sparse_quadratic_bound_to_l1_bound, …)_
      · `sampleSecondMoment_entry_measurable` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:204`  _(also used by 2: sample_covariance_centered_entrywise_good_measurable, subgaussian_l1_shell_centered_quadratic_deviation_tail_from_reduced_entropy_profile_certificate)_
  · `empiricalCovarianceGap_measurable` — lemma · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:127`
    · `centered_product_mean_zero` — lemma · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:161`
    · `centered_product_var_sum_le` — lemma · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:221`
    · `centered_product_abs_le_two_mul_sq` — lemma · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:176`
  ★ `empiricalCovarianceGap_expectation_bounded` — theorem · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:370`
    · `abs_sampleSecondMoment_sub_population_le_gap` — lemma · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:95`
  · `empiricalCovarianceGap_nonneg` — lemma · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:118`
  ★ `markov_nonneg_rv_meas_gt_le_expectation_div` — theorem · `Statlib/StatFoundation/Concentration/MomentType/Markov.lean:20`  _(also used by 1: random_gaussian_quadraticForm_fourth_moment_tail)_
★ `prob_empiricalCovarianceGap_gt_of_expectation` — theorem · `Statlib/HighDim/CovarianceMatrix/CovarianceGap.lean:640` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasCovarianceMatrix"]
  n1["◆ populationSecondMomentAverage"]
  n2["◆ sampleSecondMoment"]
  n3["◆ empiricalCovarianceGap"]
  n4["★ bernstein_bounded_sum_meas_abs_ge_le_two_exp"]
  n5["★ finite_iSup_abs_mean_expectation_le_of_bernstein"]
  n6["· populationSecondMomentAverage_apply"]
  n7["◆ F"]
  n8["· sampleSecondMoment_entry_measurable"]
  n9["· empiricalCovarianceGap_measurable"]
  n10["· centered_product_mean_zero"]
  n11["· centered_product_var_sum_le"]
  n12["· centered_product_abs_le_two_mul_sq"]
  n13["★ empiricalCovarianceGap_expectation_bounded"]
  n14["· abs_sampleSecondMoment_sub_population_le_gap"]
  n15["· empiricalCovarianceGap_nonneg"]
  n16["★ markov_nonneg_rv_meas_gt_le_expectation_div"]
  n17["★ prob_empiricalCovarianceGap_gt_of_expectation"]
  n3 --> n2
  n3 --> n1
  n5 --> n4
  n6 --> n1
  n8 --> n2
  n9 --> n3
  n9 --> n2
  n9 --> n1
  n9 --> n8
  n10 --> n0
  n11 --> n0
  n11 --> n1
  n11 --> n6
  n12 --> n0
  n13 --> n0
  n13 --> n1
  n13 --> n3
  n13 --> n5
  n13 --> n2
  n13 --> n6
  n13 --> n7
  n13 --> n9
  n13 --> n10
  n13 --> n11
  n13 --> n12
  n14 --> n2
  n14 --> n1
  n14 --> n3
  n15 --> n3
  n15 --> n14
  n17 --> n0
  n17 --> n1
  n17 --> n3
  n17 --> n13
  n17 --> n9
  n17 --> n15
  n17 --> n16
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
