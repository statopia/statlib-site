# Proof narrative — kernel_density_mean_variance

Root: **kernel_density_mean_variance** (theorem) `Statlib/Nonparametric/DensityEstimation/Kernel.lean:286` · topic `Nonparametric`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `variance` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:32`  _(also used by 1: pointwiseVariance)_
  ★ `kernel_density_mean_variance_step_1` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:12`
  ★ `kernel_density_mean_variance_step_2` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:215`
★ `kernel_density_mean_variance` — theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:286` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ variance"]
  n1["★ kernel_density_mean_variance_step_1"]
  n2["★ kernel_density_mean_variance_step_2"]
  n3["★ kernel_density_mean_variance"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n3 --> n1
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
