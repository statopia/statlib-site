# Proof narrative — integer_lieb_thirring_k3_from_diagonal_left_kernel

Root: **integer_lieb_thirring_k3_from_diagonal_left_kernel** (theorem) `Statlib/HighDim/MatrixAnalysis/LiebThirringReduction.lean:155` · topic `HighDim`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `trace_pow_mul_comm` — lemma · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:183`  _(also used by 3: sandwich_trace_pow, cfc_sqrt_sandwich_trace_pow, spectralAux0100)_
  ★ `integer_lieb_thirring_of_diagonal_left_kernel` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirringReduction.lean:12`
★ `integer_lieb_thirring_k3_from_diagonal_left_kernel` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirringReduction.lean:155` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· trace_pow_mul_comm"]
  n1["★ integer_lieb_thirring_of_diagonal_left_kernel"]
  n2["★ integer_lieb_thirring_k3_from_diagonal_left_kernel"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
