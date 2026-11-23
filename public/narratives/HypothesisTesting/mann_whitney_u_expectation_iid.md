# Proof narrative — mann_whitney_u_expectation_iid

Root: **mann_whitney_u_expectation_iid** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:267` · topic `HypothesisTesting`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 19: mann_whitney_u_expectation, rank_sum_eq_mn_sub_u, mann_whitney_u_variance, …)_
  ★ `mann_whitney_u_expectation_general` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:209`
★ `mann_whitney_u_expectation_iid` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:267` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ mannWhitneyU"]
  n1["★ mann_whitney_u_expectation_general"]
  n2["★ mann_whitney_u_expectation_iid"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
