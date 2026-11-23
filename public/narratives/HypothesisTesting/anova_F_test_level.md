# Proof narrative — anova_F_test_level

Root: **anova_F_test_level** (theorem) `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:886` · topic `HypothesisTesting`
Closure: 14 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `sampleMean` — def · `Statlib/HypothesisTesting/NormalTheory/VarianceTest.lean:15`  _(also used by 30: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, waldStatistic_aemeasurable, …)_
  ◆ `groupMean` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:16`  _(also used by 2: anova_total_ss_decomposition, anova_between_mean_indep_within_deviation)_
  ◆ `totalMean` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:20`  _(also used by 2: totalSS, anova_total_ss_decomposition)_
  ◆ `betweenSS` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:24`  _(also used by 1: anova_total_ss_decomposition)_
  ◆ `withinSS` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:28`  _(also used by 1: anova_total_ss_decomposition)_
  ◆ `chiSquaredMeasure` — noncomputable def · `Statlib/StatFoundation/Probability/ChiSquared.lean:22`  _(also used by 22: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ◆ `sampleVariance` — def · `Statlib/HypothesisTesting/NormalTheory/VarianceTest.lean:19`  _(also used by 15: tStatistic_aemeasurable, t_statistic_asymptotic_normal, t_test_consistent, …)_
      · `chiSquared_isProbabilityMeasure` — lemma · `Statlib/StatFoundation/Probability/ChiSquared.lean:39`  _(also used by 10: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, lrt_statistic_asymptotic_chisq1, …)_
    ★ `chiSquared_additivity` — theorem · `Statlib/StatFoundation/Probability/ChiSquared.lean:392`  _(also used by 2: sum_sq_standardPi_chisq_step, two_sample_pooled_variance_chiSquared)_
  ★ `chiSquared_variance_test` — theorem · `Statlib/HypothesisTesting/NormalTheory/VarianceTest.lean:29`  _(also used by 6: one_sample_t_confidence_interval, variance_confidence_interval, one_sample_t_test, …)_
  ★ `anova_within_ss_chiSquared` — theorem · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:136`
  ★ `sample_mean_normal` — theorem · `Statlib/HypothesisTesting/NormalTheory/SampleMean.lean:9`  _(also used by 2: two_sample_mean_diff_normal, z_test_power)_
  ★ `sample_mean_indep_sample_variance` — theorem · `Statlib/HypothesisTesting/NormalTheory/TTest.lean:32`  _(also used by 1: two_sample_t_test)_
★ `anova_F_test_level` — theorem · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:886` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ sampleMean"]
  n1["◆ groupMean"]
  n2["◆ totalMean"]
  n3["◆ betweenSS"]
  n4["◆ withinSS"]
  n5["◆ chiSquaredMeasure"]
  n6["◆ sampleVariance"]
  n7["· chiSquared_isProbabilityMeasure"]
  n8["★ chiSquared_additivity"]
  n9["★ chiSquared_variance_test"]
  n10["★ anova_within_ss_chiSquared"]
  n11["★ sample_mean_normal"]
  n12["★ sample_mean_indep_sample_variance"]
  n13["★ anova_F_test_level"]
  n1 --> n0
  n3 --> n1
  n3 --> n2
  n4 --> n1
  n6 --> n0
  n7 --> n5
  n8 --> n5
  n9 --> n6
  n9 --> n5
  n9 --> n0
  n9 --> n7
  n9 --> n8
  n10 --> n4
  n10 --> n5
  n10 --> n0
  n10 --> n1
  n10 --> n6
  n10 --> n9
  n10 --> n8
  n12 --> n0
  n12 --> n6
  n13 --> n3
  n13 --> n4
  n13 --> n5
  n13 --> n10
  n13 --> n11
  n13 --> n6
  n13 --> n9
  n13 --> n0
  n13 --> n2
  n13 --> n1
  n13 --> n12
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
