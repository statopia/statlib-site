# Proof narrative — two_sample_ks_distribution_freeness_of_strictMono_cdf

Root: **two_sample_ks_distribution_freeness_of_strictMono_cdf** (theorem) `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:645` · topic `HypothesisTesting`
Closure: 8 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ★ `two_sample_ks_distribution_freeness_step_5` — private theorem · `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:347`
  ★ `two_sample_ks_distribution_freeness_step_4` — private theorem · `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:181`
  ★ `two_sample_ks_distribution_freeness_step_1` — private theorem · `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:11`
    ★ `two_sample_ks_distribution_freeness_step_3` — private theorem · `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:98`
  ★ `two_sample_ks_distribution_freeness_step_6` — private theorem · `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:522`
    · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 9: prob_gt_half, indep_cdf_expect_eq_compare_prob, mann_whitney_u_variance, …)_
  ★ `two_sample_ks_distribution_freeness_step_2` — private theorem · `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:37`
★ `two_sample_ks_distribution_freeness_of_strictMono_cdf` — theorem · `Statlib/HypothesisTesting/Nonparametric/KolmogorovSmirnov.lean:645` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ two_sample_ks_distribution_freeness_step_5"]
  n1["★ two_sample_ks_distribution_freeness_step_4"]
  n2["★ two_sample_ks_distribution_freeness_step_1"]
  n3["★ two_sample_ks_distribution_freeness_step_3"]
  n4["★ two_sample_ks_distribution_freeness_step_6"]
  n5["· indepFun_map_pair"]
  n6["★ two_sample_ks_distribution_freeness_step_2"]
  n7["★ two_sample_ks_distribution_freeness_of_strictMono_cdf"]
  n4 --> n3
  n6 --> n5
  n7 --> n0
  n7 --> n1
  n7 --> n2
  n7 --> n4
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
