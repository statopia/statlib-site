# Proof narrative — laguerre_kernel_foundation

Root: **laguerre_kernel_foundation** (theorem) `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:1232` · topic `RandomMatrix`
Closure: 13 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `laguerre_polynomial` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreKernel.lean:8`
  ◆ `laguerre_function` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreKernel.lean:14`
  ◆ `laguerre_kernel` — def · `Statlib/RandomMatrix/Vocabulary/LaguerreKernel.lean:22`  _(also used by 1: scaled_laguerre_kernel)_
    ★ `laguerre_coefficient_inner_product` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:10`
  ★ `laguerre_function_orthonormality` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:397`
  ★ `laguerre_function_cont_diff_on` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:540`
    ★ `laguerre_polynomial_basics` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:594`
      ★ `laguerre_polynomial_recurrence` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:720`
    ★ `laguerre_function_recurrence` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:952`
  ★ `laguerre_kernel_christoffel_darboux` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:1074`
  ★ `laguerre_kernel_projection_and_trace` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:1138`
  ★ `laguerre_kernel_gram_pos_semidef` — private theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:1209`
★ `laguerre_kernel_foundation` — theorem · `Statlib/RandomMatrix/ComplexWishart/LaguerreKernel.lean:1232` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ laguerre_polynomial"]
  n1["◆ laguerre_function"]
  n2["◆ laguerre_kernel"]
  n3["★ laguerre_coefficient_inner_product"]
  n4["★ laguerre_function_orthonormality"]
  n5["★ laguerre_function_cont_diff_on"]
  n6["★ laguerre_polynomial_basics"]
  n7["★ laguerre_polynomial_recurrence"]
  n8["★ laguerre_function_recurrence"]
  n9["★ laguerre_kernel_christoffel_darboux"]
  n10["★ laguerre_kernel_projection_and_trace"]
  n11["★ laguerre_kernel_gram_pos_semidef"]
  n12["★ laguerre_kernel_foundation"]
  n1 --> n0
  n2 --> n1
  n4 --> n1
  n4 --> n0
  n4 --> n3
  n5 --> n1
  n5 --> n0
  n6 --> n0
  n6 --> n1
  n6 --> n2
  n7 --> n0
  n8 --> n1
  n8 --> n0
  n8 --> n6
  n8 --> n7
  n9 --> n2
  n9 --> n1
  n9 --> n8
  n9 --> n6
  n10 --> n2
  n10 --> n1
  n10 --> n6
  n10 --> n4
  n11 --> n2
  n11 --> n1
  n11 --> n6
  n12 --> n1
  n12 --> n2
  n12 --> n4
  n12 --> n5
  n12 --> n9
  n12 --> n10
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
