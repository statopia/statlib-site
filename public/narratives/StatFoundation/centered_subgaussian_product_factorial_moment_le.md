# Proof narrative — centered_subgaussian_product_factorial_moment_le

Root: **centered_subgaussian_product_factorial_moment_le** (theorem) `Statlib/StatFoundation/RandomVariable/SubExponential/ProductMoments.lean:301` · topic `StatFoundation`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `centered_subgaussian_product_factorial_moment_le_step_1` — private theorem · `Statlib/StatFoundation/RandomVariable/SubExponential/ProductMoments.lean:10`
  ★ `centered_subgaussian_product_factorial_moment_le_step_2` — private theorem · `Statlib/StatFoundation/RandomVariable/SubExponential/ProductMoments.lean:169`
  · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 4: kernel_density_l1_error_concentration, integratedSquaredError_eq_norm_toLp_sub_sq, tendsto_semicircle_of_moments, …)_
★ `centered_subgaussian_product_factorial_moment_le` — theorem · `Statlib/StatFoundation/RandomVariable/SubExponential/ProductMoments.lean:301` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ centered_subgaussian_product_factorial_moment_le_step_1"]
  n1["★ centered_subgaussian_product_factorial_moment_le_step_2"]
  n2["· integral_eq_lintegral_toReal_of_nonneg"]
  n3["★ centered_subgaussian_product_factorial_moment_le"]
  n1 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
