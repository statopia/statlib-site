# Proof narrative — wilcoxon_rank_sum_expectation

Root: **wilcoxon_rank_sum_expectation** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1874` · topic `HypothesisTesting`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `rankOf` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:21`
  ◆ `rankSum` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:30`  _(also used by 1: wilcoxon_rank_sum_variance)_
  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 18: mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, mann_whitney_u_variance, …)_
  ★ `rank_sum_eq_mn_sub_u` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:319`  _(also used by 1: wilcoxon_rank_sum_variance)_
  ★ `mann_whitney_u_expectation` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:39`  _(also used by 2: mann_whitney_u_level, mann_whitney_u_asymptotic_normal)_
★ `wilcoxon_rank_sum_expectation` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1874` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ rankOf"]
  n1["◆ rankSum"]
  n2["◆ mannWhitneyU"]
  n3["★ rank_sum_eq_mn_sub_u"]
  n4["★ mann_whitney_u_expectation"]
  n5["★ wilcoxon_rank_sum_expectation"]
  n1 --> n0
  n3 --> n1
  n3 --> n2
  n3 --> n0
  n4 --> n2
  n5 --> n1
  n5 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
