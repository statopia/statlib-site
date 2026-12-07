# Proof narrative — hermite_airy_kernel_convergence

Root: **hermite_airy_kernel_convergence** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12005` · topic `RandomMatrix`
Closure: 33 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 35: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
  ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 36: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `hermiteEdgePoint` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:33`  _(also used by 48: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
  ◆ `scaledHermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:39`  _(also used by 17: scaledHermiteKernel_posSemidefinite, scaledHermiteKernel_airy_uniform, exists_pos_scaledHermiteKernel_bound, …)_
    ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:24`  _(also used by 24: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
  ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:30`  _(also used by 26: airyKernel_off_diagonal, airyKernel_diagonal, airyKernel_gram_integral_and_nonneg, …)_
  ◆ `scaledHermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:36`  _(also used by 12: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
    ★ `contDiff_hermiteFunction` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1364`  _(also used by 7: kernelDet_marginal_and_mass, scaledHermite_derivative_change_variables, scaledHermiteFunction_smoothness_and_ode_aux, …)_
  ★ `scaledHermiteKernel_gram_properties` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11725`
    ★ `scaledHermiteFunction_airy_uniform` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10709`
    ★ `scaledHermiteFunction_smoothness_and_ode` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10723`
    ★ `deriv_deriv_airy` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2344`  _(also used by 2: airyKernel_off_diagonal, airyKernel_diagonal)_
    ★ `scaledHermiteFunction_compact_C2_control` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11271`
          ★ `hermite_derivative` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:24`  _(also used by 6: hermite_recurrence_and_derivative, hermite_generating_series, gue_hermite_reflection_identities, …)_
            ◆ `hermite_eval` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:58`  _(also used by 19: hermiteFunction_eq_normalized_polynomial, exists_monic_hermite_polynomial, det_hermiteFunction_matrix, …)_
          · `hasDerivAt_hermite_eval` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:60`  _(also used by 3: hasDerivAt_hermite_eval_mul, integral_hermite_eval_eq_zero, hasDerivAt_hermite_eval_mul_gaussianPDF)_
        ★ `hermiteFunction_lowering_and_derivative` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10814`
          ★ `hermiteKernel_mul_sub_eq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:704`
        ★ `hermiteKernel_diag_eq_wronskian` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:860`  _(also used by 1: hermiteFunction_orthonormal_and_kernel_identities)_
    ★ `scaledHermiteKernel_diag_identity` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10959`
        ★ `hermiteKernel_eq_christoffelDarboux` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1394`  _(also used by 2: gue_mixed_edge_hermite_kernel_limit, gue_mixed_edge_hermite_kernel_formula_and_limit)_
      ★ `scaledHermiteKernel_offDiag_identity` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11049`
      ★ `wronskian_quotient_eq_unitInterval_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10732`
    ★ `scaledHermiteKernel_unitInterval_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11185`
      ★ `contDiff_airy` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2340`  _(also used by 1: airyKernel_diagonal)_
    ★ `airyKernel_unitInterval_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11240`
  ★ `scaledHermiteKernel_airy_uniform_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11563`
    ★ `exists_pos_scaledHermiteFunction_bound` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10716`  _(also used by 1: gue_mixed_edge_hermite_kernel_limit)_
  ★ `scaledHermiteKernel_halfLine_bound_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11788`
    ★ `integrable_hermiteKernel_diag` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1386`  _(also used by 3: integral_kernelDet_last_coordinate, gue_tailCount_first_and_second_factorial_moments, gue_tracy_widom_right_tail_and_positive_moments)_
    ★ `integrableOn_airyKernel_diag` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3103`  _(also used by 1: airyKernel_diag_pos_and_fredholmCoefficient_lower_bound)_
  ★ `scaledHermiteKernel_diag_integrable_and_L1` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11904`
★ `hermite_airy_kernel_convergence` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12005` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermiteFunction"]
  n1["◆ hermiteKernel"]
  n2["◆ hermiteEdgePoint"]
  n3["◆ scaledHermiteKernel"]
  n4["◆ airy"]
  n5["◆ airyKernel"]
  n6["◆ scaledHermiteFunction"]
  n7["★ contDiff_hermiteFunction"]
  n8["★ scaledHermiteKernel_gram_properties"]
  n9["★ scaledHermiteFunction_airy_uniform"]
  n10["★ scaledHermiteFunction_smoothness_and_ode"]
  n11["★ deriv_deriv_airy"]
  n12["★ scaledHermiteFunction_compact_C2_control"]
  n13["★ hermite_derivative"]
  n14["◆ hermite_eval"]
  n15["· hasDerivAt_hermite_eval"]
  n16["★ hermiteFunction_lowering_and_derivative"]
  n17["★ hermiteKernel_mul_sub_eq"]
  n18["★ hermiteKernel_diag_eq_wronskian"]
  n19["★ scaledHermiteKernel_diag_identity"]
  n20["★ hermiteKernel_eq_christoffelDarboux"]
  n21["★ scaledHermiteKernel_offDiag_identity"]
  n22["★ wronskian_quotient_eq_unitInterval_integral"]
  n23["★ scaledHermiteKernel_unitInterval_integral"]
  n24["★ contDiff_airy"]
  n25["★ airyKernel_unitInterval_integral"]
  n26["★ scaledHermiteKernel_airy_uniform_aux"]
  n27["★ exists_pos_scaledHermiteFunction_bound"]
  n28["★ scaledHermiteKernel_halfLine_bound_aux"]
  n29["★ integrable_hermiteKernel_diag"]
  n30["★ integrableOn_airyKernel_diag"]
  n31["★ scaledHermiteKernel_diag_integrable_and_L1"]
  n32["★ hermite_airy_kernel_convergence"]
  n1 --> n0
  n3 --> n1
  n3 --> n2
  n5 --> n4
  n6 --> n0
  n6 --> n2
  n7 --> n0
  n8 --> n3
  n8 --> n2
  n8 --> n0
  n8 --> n7
  n8 --> n1
  n9 --> n6
  n9 --> n4
  n10 --> n6
  n11 --> n4
  n12 --> n6
  n12 --> n4
  n12 --> n9
  n12 --> n10
  n12 --> n11
  n15 --> n14
  n16 --> n0
  n16 --> n13
  n16 --> n15
  n17 --> n1
  n17 --> n0
  n18 --> n1
  n18 --> n0
  n18 --> n17
  n19 --> n3
  n19 --> n6
  n19 --> n1
  n19 --> n2
  n19 --> n0
  n19 --> n16
  n19 --> n18
  n19 --> n7
  n19 --> n10
  n20 --> n1
  n20 --> n0
  n21 --> n3
  n21 --> n6
  n21 --> n2
  n21 --> n20
  n21 --> n16
  n21 --> n0
  n21 --> n1
  n21 --> n7
  n23 --> n3
  n23 --> n6
  n23 --> n10
  n23 --> n19
  n23 --> n21
  n23 --> n22
  n24 --> n4
  n25 --> n5
  n25 --> n4
  n25 --> n11
  n25 --> n24
  n25 --> n22
  n26 --> n3
  n26 --> n5
  n26 --> n12
  n26 --> n9
  n26 --> n23
  n26 --> n25
  n26 --> n6
  n26 --> n4
  n26 --> n10
  n26 --> n11
  n27 --> n6
  n28 --> n3
  n28 --> n5
  n28 --> n27
  n28 --> n19
  n28 --> n6
  n28 --> n8
  n28 --> n26
  n29 --> n1
  n30 --> n5
  n31 --> n3
  n31 --> n5
  n31 --> n1
  n31 --> n29
  n31 --> n2
  n31 --> n28
  n31 --> n8
  n31 --> n30
  n31 --> n26
  n32 --> n3
  n32 --> n5
  n32 --> n2
  n32 --> n6
  n32 --> n0
  n32 --> n1
  n32 --> n8
  n32 --> n26
  n32 --> n28
  n32 --> n31
  class n32 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
