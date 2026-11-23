# Proof narrative — integratedPointwiseVariance

Root: **integratedPointwiseVariance** (noncomputable def) `Statlib/Nonparametric/Vocabulary/Estimator.lean:64` · topic `Nonparametric`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `variance` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:32`  _(also used by 1: kernel_density_mean_variance)_
  ◆ `pointwiseVariance` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:49`
◆ `integratedPointwiseVariance` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:64` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ variance"]
  n1["◆ pointwiseVariance"]
  n2["◆ integratedPointwiseVariance"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
