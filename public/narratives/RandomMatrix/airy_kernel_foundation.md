# Proof narrative — airy_kernel_foundation

Root: **airy_kernel_foundation** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3063` · topic `RandomMatrix`
Closure: 14 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:24`  _(also used by 18: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
  ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:30`  _(also used by 26: airyKernel_formula, continuous_airyKernel, airyKernel_posSemidefinite, …)_
      ★ `exists_pos_airy_deriv_bound` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2361`
    ★ `airy_coarse_decay_and_endpoint_limits` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2371`
    ★ `airy_product_uniform_domination` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2501`
  ★ `integrableOn_airy_product` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2710`
  ★ `continuous_airyKernel_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2942`
    ★ `deriv_deriv_airy` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2344`  _(also used by 3: airyKernel_unitInterval_integral, scaledHermiteFunction_compact_C2_control, scaledHermiteKernel_airy_uniform_aux)_
  ★ `airyKernel_off_diagonal` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2749`
    ★ `contDiff_airy` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2340`  _(also used by 1: airyKernel_unitInterval_integral)_
  ★ `airyKernel_diagonal` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2824`
  ★ `airyKernel_gram_integral_and_nonneg` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2905`
  ★ `integrableOn_airyKernel_diag_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2986`
★ `airy_kernel_foundation` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3063` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ airy"]
  n1["◆ airyKernel"]
  n2["★ exists_pos_airy_deriv_bound"]
  n3["★ airy_coarse_decay_and_endpoint_limits"]
  n4["★ airy_product_uniform_domination"]
  n5["★ integrableOn_airy_product"]
  n6["★ continuous_airyKernel_aux"]
  n7["★ deriv_deriv_airy"]
  n8["★ airyKernel_off_diagonal"]
  n9["★ contDiff_airy"]
  n10["★ airyKernel_diagonal"]
  n11["★ airyKernel_gram_integral_and_nonneg"]
  n12["★ integrableOn_airyKernel_diag_aux"]
  n13["★ airy_kernel_foundation"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n5 --> n0
  n5 --> n3
  n5 --> n4
  n6 --> n1
  n6 --> n0
  n6 --> n3
  n6 --> n4
  n7 --> n0
  n8 --> n1
  n8 --> n0
  n8 --> n7
  n8 --> n5
  n9 --> n0
  n10 --> n1
  n10 --> n0
  n10 --> n3
  n10 --> n5
  n10 --> n9
  n10 --> n7
  n11 --> n1
  n11 --> n0
  n11 --> n5
  n12 --> n1
  n12 --> n3
  n12 --> n0
  n12 --> n5
  n13 --> n0
  n13 --> n1
  n13 --> n5
  n13 --> n6
  n13 --> n8
  n13 --> n10
  n13 --> n11
  n13 --> n12
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
