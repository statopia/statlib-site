# Proof narrative — gue_mixed_edge_hermite_kernel_formula_and_limit

Root: **gue_mixed_edge_hermite_kernel_formula_and_limit** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:17203` · topic `RandomMatrix`
Closure: 11 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 39: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
  ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 43: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `hermiteEdgePoint` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:33`  _(also used by 51: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
  ◆ `scaledHermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:36`  _(also used by 18: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
  ★ `hermiteKernel_eq_christoffelDarboux` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1394`  _(also used by 1: scaledHermiteKernel_offDiag_identity)_
      ★ `hermite_derivative` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:24`  _(also used by 6: hermite_recurrence_and_derivative, hermite_generating_series, hermiteFunction_lowering_and_derivative, …)_
      ★ `contDiff_hermiteFunction` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1364`  _(also used by 9: kernelDet_marginal_and_mass, scaledHermite_derivative_change_variables, scaledHermiteFunction_smoothness_and_ode_aux, …)_
    ★ `gue_hermite_function_lowering_identities` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:16633`
    ★ `exists_pos_scaledHermiteFunction_bound` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10716`  _(also used by 1: scaledHermiteKernel_halfLine_bound_aux)_
  ★ `gue_mixed_edge_hermite_kernel_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:16812`
★ `gue_mixed_edge_hermite_kernel_formula_and_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:17203` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermiteFunction"]
  n1["◆ hermiteKernel"]
  n2["◆ hermiteEdgePoint"]
  n3["◆ scaledHermiteFunction"]
  n4["★ hermiteKernel_eq_christoffelDarboux"]
  n5["★ hermite_derivative"]
  n6["★ contDiff_hermiteFunction"]
  n7["★ gue_hermite_function_lowering_identities"]
  n8["★ exists_pos_scaledHermiteFunction_bound"]
  n9["★ gue_mixed_edge_hermite_kernel_limit"]
  n10["★ gue_mixed_edge_hermite_kernel_formula_and_limit"]
  n1 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n1
  n4 --> n0
  n6 --> n0
  n7 --> n0
  n7 --> n2
  n7 --> n3
  n7 --> n5
  n7 --> n6
  n8 --> n3
  n9 --> n1
  n9 --> n2
  n9 --> n0
  n9 --> n3
  n9 --> n7
  n9 --> n4
  n9 --> n8
  n10 --> n1
  n10 --> n2
  n10 --> n3
  n10 --> n0
  n10 --> n4
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
