# Proof narrative — signed_rank_statistic_level

Root: **signed_rank_statistic_level** (theorem) `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1001` · topic `HypothesisTesting`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `absRank` — def · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:14`  _(also used by 3: signed_rank_statistic_dist_eq_weighted, absRank_measurable, signed_rank_statistic_measurable)_
  ◆ `signedRankStatistic` — def · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:19`  _(also used by 3: signed_rank_statistic_dist_eq_weighted, signed_rank_statistic_measurable, signed_rank_statistic_asymptotic_normal)_
  ★ `signed_rank_statistic_expectation_zero` — theorem · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:28`
  ★ `signed_rank_statistic_variance` — theorem · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:298`
★ `signed_rank_statistic_level` — theorem · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1001` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ absRank"]
  n1["◆ signedRankStatistic"]
  n2["★ signed_rank_statistic_expectation_zero"]
  n3["★ signed_rank_statistic_variance"]
  n4["★ signed_rank_statistic_level"]
  n1 --> n0
  n2 --> n1
  n2 --> n0
  n3 --> n1
  n3 --> n0
  n3 --> n2
  n4 --> n1
  n4 --> n0
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
