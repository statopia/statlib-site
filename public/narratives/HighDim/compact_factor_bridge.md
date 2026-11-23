# Proof narrative — compact_factor_bridge

Root: **compact_factor_bridge** (theorem) `Statlib/HighDim/MatrixCompletion/CompactFactorBridge.lean:11` · topic `HighDim`
Closure: 4 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 44: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
  ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
  ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 11: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
★ `compact_factor_bridge` — theorem · `Statlib/HighDim/MatrixCompletion/CompactFactorBridge.lean:11` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ SVD"]
  n1["◆ singularValue"]
  n2["★ svd_singular_values_unique"]
  n3["★ compact_factor_bridge"]
  n2 --> n0
  n3 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
