# Proof narrative — mann_whitney_u_consistent

Root: **mann_whitney_u_consistent** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:6365` · topic `HypothesisTesting`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 20: mann_whitney_u_expectation, mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, …)_
  · `measure_eq_integral_indicator` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:593`  _(also used by 6: off_tangent_residual_operator_bound, integral_cdf_toReal_prod_gt, mann_whitney_u_variance, …)_
★ `mann_whitney_u_consistent` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:6365` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ mannWhitneyU"]
  n1["· measure_eq_integral_indicator"]
  n2["★ mann_whitney_u_consistent"]
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
