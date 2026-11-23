# Proof narrative — wilcoxon_rank_sum_variance

Root: **wilcoxon_rank_sum_variance** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2058` · topic `HypothesisTesting`
Closure: 14 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `rankOf` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:21`
  ◆ `rankSum` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:30`  _(also used by 1: wilcoxon_rank_sum_expectation)_
  · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 7: two_sample_ks_distribution_freeness_step_2, indep_cdf_expect_eq_compare_prob, mann_whitney_u_degenerate_kernel_second_moment, …)_
  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 18: mann_whitney_u_expectation, mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, …)_
  ★ `rank_sum_eq_mn_sub_u` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:319`  _(also used by 1: wilcoxon_rank_sum_expectation)_
    · `prob_gt_half` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:436`
    · `measure_eq_integral_indicator` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:593`  _(also used by 6: off_tangent_residual_operator_bound, integral_cdf_toReal_prod_gt, mann_whitney_u_asymptotic_normal, …)_
      · `prod3_max_measure` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:861`
    · `prod3_max_flat` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1094`  _(also used by 2: mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general)_
    · `prod3_min_flat` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1125`
      · `prod2_gt_measure` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:523`  _(also used by 2: mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general)_
    · `prod4_gt_flat` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1354`
  ★ `mann_whitney_u_variance` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1435`  _(also used by 2: mann_whitney_u_level, mann_whitney_u_asymptotic_normal)_
★ `wilcoxon_rank_sum_variance` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2058` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ rankOf"]
  n1["◆ rankSum"]
  n2["· indepFun_map_pair"]
  n3["◆ mannWhitneyU"]
  n4["★ rank_sum_eq_mn_sub_u"]
  n5["· prob_gt_half"]
  n6["· measure_eq_integral_indicator"]
  n7["· prod3_max_measure"]
  n8["· prod3_max_flat"]
  n9["· prod3_min_flat"]
  n10["· prod2_gt_measure"]
  n11["· prod4_gt_flat"]
  n12["★ mann_whitney_u_variance"]
  n13["★ wilcoxon_rank_sum_variance"]
  n1 --> n0
  n4 --> n1
  n4 --> n3
  n4 --> n0
  n5 --> n2
  n8 --> n7
  n11 --> n10
  n12 --> n3
  n12 --> n5
  n12 --> n2
  n12 --> n6
  n12 --> n8
  n12 --> n9
  n12 --> n11
  n13 --> n1
  n13 --> n2
  n13 --> n3
  n13 --> n4
  n13 --> n12
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
