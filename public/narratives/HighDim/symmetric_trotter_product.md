# Proof narrative — symmetric_trotter_product

Root: **symmetric_trotter_product** (theorem) `Statlib/HighDim/MatrixAnalysis/GoldenThompson.lean:44` · topic `HighDim`
Closure: 3 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  · `matrix_entry_abs_le_l2_opNorm` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:350`  _(also used by 2: diagPartMatrix_norm_le, diag_hanson_wright_tail_high)_
★ `symmetric_trotter_product` — theorem · `Statlib/HighDim/MatrixAnalysis/GoldenThompson.lean:44` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ F"]
  n1["· matrix_entry_abs_le_l2_opNorm"]
  n2["★ symmetric_trotter_product"]
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
