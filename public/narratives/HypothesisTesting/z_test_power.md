# Proof narrative — z_test_power

Root: **z_test_power** (theorem) `Statlib/HypothesisTesting/NormalTheory/ZTest.lean:123` · topic `HypothesisTesting`
Closure: 2 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ★ `sample_mean_normal` — theorem · `Statlib/HypothesisTesting/NormalTheory/SampleMean.lean:9`  _(also used by 2: anova_F_test_level, two_sample_mean_diff_normal)_
★ `z_test_power` — theorem · `Statlib/HypothesisTesting/NormalTheory/ZTest.lean:123` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ sample_mean_normal"]
  n1["★ z_test_power"]
  n1 --> n0
  class n1 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
