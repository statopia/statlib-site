# Proof narrative — hermite_airy_kernel_convergence

Root: **hermite_airy_kernel_convergence** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12000` · topic `RandomMatrix`
Closure: 30 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 27: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
  ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 22: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `hermiteEdgePoint` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:31`  _(also used by 31: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
  ◆ `scaledHermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:37`  _(also used by 11: scaledHermiteKernel_posSemidefinite, scaledHermiteKernel_airy_uniform, exists_pos_scaledHermiteKernel_bound, …)_
    ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:22`  _(also used by 24: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
  ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:28`  _(also used by 23: airyKernel_off_diagonal, airyKernel_diagonal, airyKernel_gram_integral_and_nonneg, …)_
  ◆ `scaledHermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:34`  _(also used by 9: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
    ★ `contDiff_hermiteFunction` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1364`  _(also used by 4: kernelDet_marginal_and_mass, scaledHermite_derivative_change_variables, scaledHermiteFunction_smoothness_and_ode_aux, …)_
  ★ `scaledHermiteKernel_gram_properties` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11720`
    ★ `scaledHermiteFunction_airy_uniform` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10704`
    ★ `scaledHermiteFunction_smoothness_and_ode` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10718`
    ★ `deriv_deriv_airy` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2339`  _(also used by 2: airyKernel_off_diagonal, airyKernel_diagonal)_
    ★ `scaledHermiteFunction_compact_C2_control` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11266`
        ★ `hermiteFunction_lowering_and_derivative` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10809`
          ★ `hermiteKernel_mul_sub_eq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:704`
        ★ `hermiteKernel_diag_eq_wronskian` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:860`  _(also used by 1: hermiteFunction_orthonormal_and_kernel_identities)_
    ★ `scaledHermiteKernel_diag_identity` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10954`
        ★ `hermiteKernel_eq_christoffelDarboux` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1394`
      ★ `scaledHermiteKernel_offDiag_identity` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11044`
      ★ `wronskian_quotient_eq_unitInterval_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10727`
    ★ `scaledHermiteKernel_unitInterval_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11180`
      ★ `contDiff_airy` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2335`  _(also used by 1: airyKernel_diagonal)_
    ★ `airyKernel_unitInterval_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11235`
  ★ `scaledHermiteKernel_airy_uniform_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11558`
    ★ `exists_pos_scaledHermiteFunction_bound` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10711`
  ★ `scaledHermiteKernel_halfLine_bound_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11783`
    ★ `integrable_hermiteKernel_diag` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1386`  _(also used by 2: integral_kernelDet_last_coordinate, gue_tailCount_first_and_second_factorial_moments)_
    ★ `integrableOn_airyKernel_diag` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3098`  _(also used by 1: airyKernel_diag_pos_and_fredholmCoefficient_lower_bound)_
  ★ `scaledHermiteKernel_diag_integrable_and_L1` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:11899`
★ `hermite_airy_kernel_convergence` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12000` **← headline**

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
  n13["★ hermiteFunction_lowering_and_derivative"]
  n14["★ hermiteKernel_mul_sub_eq"]
  n15["★ hermiteKernel_diag_eq_wronskian"]
  n16["★ scaledHermiteKernel_diag_identity"]
  n17["★ hermiteKernel_eq_christoffelDarboux"]
  n18["★ scaledHermiteKernel_offDiag_identity"]
  n19["★ wronskian_quotient_eq_unitInterval_integral"]
  n20["★ scaledHermiteKernel_unitInterval_integral"]
  n21["★ contDiff_airy"]
  n22["★ airyKernel_unitInterval_integral"]
  n23["★ scaledHermiteKernel_airy_uniform_aux"]
  n24["★ exists_pos_scaledHermiteFunction_bound"]
  n25["★ scaledHermiteKernel_halfLine_bound_aux"]
  n26["★ integrable_hermiteKernel_diag"]
  n27["★ integrableOn_airyKernel_diag"]
  n28["★ scaledHermiteKernel_diag_integrable_and_L1"]
  n29["★ hermite_airy_kernel_convergence"]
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
  n13 --> n0
  n14 --> n1
  n14 --> n0
  n15 --> n1
  n15 --> n0
  n15 --> n14
  n16 --> n3
  n16 --> n6
  n16 --> n1
  n16 --> n2
  n16 --> n0
  n16 --> n13
  n16 --> n15
  n16 --> n7
  n16 --> n10
  n17 --> n1
  n17 --> n0
  n18 --> n3
  n18 --> n6
  n18 --> n2
  n18 --> n17
  n18 --> n13
  n18 --> n0
  n18 --> n1
  n18 --> n7
  n20 --> n3
  n20 --> n6
  n20 --> n10
  n20 --> n16
  n20 --> n18
  n20 --> n19
  n21 --> n4
  n22 --> n5
  n22 --> n4
  n22 --> n11
  n22 --> n21
  n22 --> n19
  n23 --> n3
  n23 --> n5
  n23 --> n12
  n23 --> n9
  n23 --> n20
  n23 --> n22
  n23 --> n6
  n23 --> n4
  n23 --> n10
  n23 --> n11
  n24 --> n6
  n25 --> n3
  n25 --> n5
  n25 --> n24
  n25 --> n16
  n25 --> n6
  n25 --> n8
  n25 --> n23
  n26 --> n1
  n27 --> n5
  n28 --> n3
  n28 --> n5
  n28 --> n1
  n28 --> n26
  n28 --> n2
  n28 --> n25
  n28 --> n8
  n28 --> n27
  n28 --> n23
  n29 --> n3
  n29 --> n5
  n29 --> n2
  n29 --> n6
  n29 --> n0
  n29 --> n1
  n29 --> n8
  n29 --> n23
  n29 --> n25
  n29 --> n28
  class n29 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
