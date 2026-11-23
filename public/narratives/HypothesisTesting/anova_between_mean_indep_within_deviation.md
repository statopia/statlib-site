# Proof narrative — anova_between_mean_indep_within_deviation

Root: **anova_between_mean_indep_within_deviation** (theorem) `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:288` · topic `HypothesisTesting`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `sampleMean` — def · `Statlib/HypothesisTesting/NormalTheory/VarianceTest.lean:15`  _(also used by 34: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, waldStatistic_aemeasurable, …)_
  ◆ `groupMean` — def · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:16`  _(also used by 5: betweenSS, withinSS, anova_total_ss_decomposition, …)_
★ `anova_between_mean_indep_within_deviation` — theorem · `Statlib/HypothesisTesting/NormalTheory/ANOVA.lean:288` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ sampleMean"]
  n1["◆ groupMean"]
  n2["★ anova_between_mean_indep_within_deviation"]
  n1 --> n0
  n2 --> n1
  n2 --> n0
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
