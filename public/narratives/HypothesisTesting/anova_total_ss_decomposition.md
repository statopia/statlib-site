# Proof narrative — anova_total_ss_decomposition

Root: **anova_total_ss_decomposition** (theorem) `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:38` · topic `HypothesisTesting`
Closure: 7 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `totalMean` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:20`  _(also used by 1: anova_F_test_level)_
  ◆ `totalSS` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:32`
  ◆ `sampleMean` — def · `Statlib/HypothesisTesting/NormalTheory/VarianceTest.lean:15`  _(also used by 34: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, waldStatistic_aemeasurable, …)_
  ◆ `groupMean` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:16`  _(also used by 3: anova_within_ss_chiSquared, anova_between_mean_indep_within_deviation, anova_F_test_level)_
  ◆ `betweenSS` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:24`  _(also used by 1: anova_F_test_level)_
  ◆ `withinSS` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:28`  _(also used by 2: anova_within_ss_chiSquared, anova_F_test_level)_
★ `anova_total_ss_decomposition` — theorem · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:38` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ totalMean"]
  n1["◆ totalSS"]
  n2["◆ sampleMean"]
  n3["◆ groupMean"]
  n4["◆ betweenSS"]
  n5["◆ withinSS"]
  n6["★ anova_total_ss_decomposition"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n4 --> n0
  n5 --> n3
  n6 --> n1
  n6 --> n4
  n6 --> n5
  n6 --> n3
  n6 --> n2
  n6 --> n0
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
