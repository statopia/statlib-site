# Proof narrative — integer_lieb_thirring_sandwich_of_trace

Root: **integer_lieb_thirring_sandwich_of_trace** (theorem) `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:291` · topic `HighDim`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `posSemidef_sqrt_eq_cfc_sqrt` — private lemma · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:245`
    · `trace_pow_mul_comm` — lemma · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:183`  _(also used by 3: sandwich_trace_pow, integer_lieb_thirring_of_diagonal_left_kernel, spectralAux0100)_
  · `cfc_sqrt_sandwich_trace_pow` — lemma · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:256`
  · `cfc_sqrt_power_trace` — lemma · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:272`
★ `integer_lieb_thirring_sandwich_of_trace` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:291` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· posSemidef_sqrt_eq_cfc_sqrt"]
  n1["· trace_pow_mul_comm"]
  n2["· cfc_sqrt_sandwich_trace_pow"]
  n3["· cfc_sqrt_power_trace"]
  n4["★ integer_lieb_thirring_sandwich_of_trace"]
  n2 --> n1
  n4 --> n0
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
