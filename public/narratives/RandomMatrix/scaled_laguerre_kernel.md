# Proof narrative — scaled_laguerre_kernel

Root: **scaled_laguerre_kernel** (def) `Statlib/RandomMatrix/Vocabulary/LaguerreEdge.lean:20` · topic `RandomMatrix`
Closure: 7 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `laguerre_edge_scale` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreEdge.lean:11`
      ◆ `laguerre_polynomial` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreKernel.lean:8`  _(also used by 5: laguerre_function_orthonormality, laguerre_function_cont_diff_on, laguerre_polynomial_basics, …)_
    ◆ `laguerre_function` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreKernel.lean:14`  _(also used by 8: laguerre_function_orthonormality, laguerre_function_cont_diff_on, laguerre_polynomial_basics, …)_
  ◆ `laguerre_kernel` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreKernel.lean:22`  _(also used by 5: laguerre_polynomial_basics, laguerre_kernel_christoffel_darboux, laguerre_kernel_projection_and_trace, …)_
    ◆ `laguerre_edge_center` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreEdge.lean:7`
  ◆ `laguerre_edge_point` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreEdge.lean:16`
◆ `scaled_laguerre_kernel` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreEdge.lean:20` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ laguerre_edge_scale"]
  n1["◆ laguerre_polynomial"]
  n2["◆ laguerre_function"]
  n3["◆ laguerre_kernel"]
  n4["◆ laguerre_edge_center"]
  n5["◆ laguerre_edge_point"]
  n6["◆ scaled_laguerre_kernel"]
  n2 --> n1
  n3 --> n2
  n5 --> n4
  n5 --> n0
  n6 --> n0
  n6 --> n3
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
