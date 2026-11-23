# Proof narrative — k3_fin3_pullback_block_certificate

Root: **k3_fin3_pullback_block_certificate** (theorem) `Statlib/HighDim/MatrixAnalysis/LiebThirringK3Blocks.lean:185` · topic `HighDim`
Closure: 11 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `posSemidef_principal_three_scalar_hypotheses` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:893`
      ★ `k3_total_defect_scalar_nonneg_of_triple_nonneg` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:372`
            ★ `scalar_pair_quadratic_nonneg_of_sq_le_mul` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:317`
          ★ `k3_ordered_shift_coefficient_nonneg` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:350`
          ★ `k3_ordered_total_zero_base_nonneg` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:443`
          ★ `k3_ordered_total_split_identity` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:416`
        ★ `k3_total_defect_scalar_nonneg_of_triple_nonpos_ordered` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:597`
      ★ `k3_total_defect_scalar_nonneg_of_triple_nonpos` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:666`
    ★ `lieb_thirring_k3_scalar_trace_defect_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:745`
  ★ `k3_total_defect_fin3_block_certificate` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirringK3Blocks.lean:10`
★ `k3_fin3_pullback_block_certificate` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirringK3Blocks.lean:185` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ posSemidef_principal_three_scalar_hypotheses"]
  n1["★ k3_total_defect_scalar_nonneg_of_triple_nonneg"]
  n2["★ scalar_pair_quadratic_nonneg_of_sq_le_mul"]
  n3["★ k3_ordered_shift_coefficient_nonneg"]
  n4["★ k3_ordered_total_zero_base_nonneg"]
  n5["★ k3_ordered_total_split_identity"]
  n6["★ k3_total_defect_scalar_nonneg_of_triple_nonpos_ordered"]
  n7["★ k3_total_defect_scalar_nonneg_of_triple_nonpos"]
  n8["★ lieb_thirring_k3_scalar_trace_defect_nonneg"]
  n9["★ k3_total_defect_fin3_block_certificate"]
  n10["★ k3_fin3_pullback_block_certificate"]
  n3 --> n2
  n4 --> n2
  n6 --> n3
  n6 --> n4
  n6 --> n5
  n7 --> n6
  n8 --> n1
  n8 --> n7
  n9 --> n0
  n9 --> n8
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
