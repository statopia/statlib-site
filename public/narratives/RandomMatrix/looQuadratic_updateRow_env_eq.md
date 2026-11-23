# Proof narrative — looQuadratic_updateRow_env_eq

Root: **looQuadratic_updateRow_env_eq** (theorem) `Statlib/RandomMatrix/SampleCovariance/ResidualSwap.lean:84` · topic `RandomMatrix`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `looGram_updateRow_sub_outer_eq` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwap.lean:17`  _(also used by 1: looQuadratic_updateRow_env_smul_eq)_
  ★ `looQuadratic_updateRow_eq` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwap.lean:47`
★ `looQuadratic_updateRow_env_eq` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwap.lean:84` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ looGram_updateRow_sub_outer_eq"]
  n1["★ looQuadratic_updateRow_eq"]
  n2["★ looQuadratic_updateRow_env_eq"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
