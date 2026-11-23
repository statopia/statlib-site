# Proof narrative — k3_diagonal_left_lieb_thirring_core_from_certificate

Root: **k3_diagonal_left_lieb_thirring_core_from_certificate** (theorem) `Statlib/HighDim/MatrixAnalysis/LiebThirringReduction.lean:133` · topic `HighDim`
Closure: 4 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ★ `k3_diagonal_trace_entry_expansions` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:766`
    ★ `lieb_thirring_k3_diagonal_trace_defect_identity` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:805`
  ★ `k3_total_defect_symm_entrywise_identity` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirringK3Trace.lean:12`
★ `k3_diagonal_left_lieb_thirring_core_from_certificate` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirringReduction.lean:133` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ k3_diagonal_trace_entry_expansions"]
  n1["★ lieb_thirring_k3_diagonal_trace_defect_identity"]
  n2["★ k3_total_defect_symm_entrywise_identity"]
  n3["★ k3_diagonal_left_lieb_thirring_core_from_certificate"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
