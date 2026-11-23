# Proof narrative — indep_cdf_projection_second_moment_eq

Root: **indep_cdf_projection_second_moment_eq** (lemma) `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:776` · topic `HypothesisTesting`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `measurable_cdf_toReal` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:606`  _(also used by 2: indep_cdf_projection_first_moment_zero, mann_whitney_u_fluctuation_clt_local)_
      · `measure_eq_integral_indicator` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:593`  _(also used by 6: off_tangent_residual_operator_bound, mann_whitney_u_variance, mann_whitney_u_asymptotic_normal, …)_
    · `integral_cdf_toReal_prod_gt` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:631`
    · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 9: two_sample_ks_distribution_freeness_step_2, prob_gt_half, mann_whitney_u_variance, …)_
  · `indep_cdf_expect_eq_compare_prob` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:669`  _(also used by 1: indep_cdf_projection_first_moment_zero)_
· `indep_cdf_projection_second_moment_eq` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:776` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· measurable_cdf_toReal"]
  n1["· measure_eq_integral_indicator"]
  n2["· integral_cdf_toReal_prod_gt"]
  n3["· indepFun_map_pair"]
  n4["· indep_cdf_expect_eq_compare_prob"]
  n5["· indep_cdf_projection_second_moment_eq"]
  n2 --> n1
  n4 --> n0
  n4 --> n2
  n4 --> n3
  n5 --> n4
  n5 --> n0
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
