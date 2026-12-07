# Proof narrative — hermite_airy_turning_point_foundation

Root: **hermite_airy_turning_point_foundation** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10678` · topic `RandomMatrix`
Closure: 49 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 33: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
    ◆ `hermiteEdgePoint` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:33`  _(also used by 36: scaledHermiteKernel_diag_identity, scaledHermiteKernel_offDiag_identity, scaledHermiteKernel_gram_properties, …)_
  ◆ `scaledHermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:36`  _(also used by 13: scaledHermiteFunction_airy_uniform, exists_pos_scaledHermiteFunction_bound, scaledHermiteFunction_smoothness_and_ode, …)_
  ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:24`  _(also used by 29: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
      ★ `exponential_prefactor_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5249`
    ★ `turningPoint_prefactors_limits_and_bounds` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5381`
    ★ `turningPoint_damping_and_gaussian_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4803`
    ◆ `turningPointScale` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3114`
      ★ `norm_exp_I_mul_sub_one_le_abs` — theorem · `Statlib/StatFoundation/BasicAnalysis/TaylorExpansions.lean:6`
        ★ `turningPoint_damping_error_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6652`
      ★ `turningPoint_damping_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6935`
          ★ `sin_cubic_remainder_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5924`
          ★ `turningPoint_phase_cubic_algebra` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6210`
          ★ `turningPoint_phase_remainder_algebra` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6068`
        ★ `turningPoint_phase_error_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6367`
      ★ `turningPoint_phase_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6581`
      ★ `turningPoint_derivative_multiplier_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5734`
    ★ `turningPoint_integrands_local_limits` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7070`
    ◆ `turningPointPrefactorS` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3108`
    ◆ `turningPointExponent` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3118`
    ◆ `turningPointPhase` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3123`
            ★ `hermite_derivative` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:24`  _(also used by 6: hermite_recurrence_and_derivative, hermiteFunction_lowering_and_derivative, gue_hermite_reflection_identities, …)_
          ★ `hermite_generating_series` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3129`
      ★ `hermite_circle_coefficient_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3345`
    ★ `hermite_circle_integral_eq_coeff` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3574`
    ★ `turningPoint_parameter_identities` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3642`
    ★ `hermiteFunction_derivative_circle_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4103`
    ★ `contDiff_hermiteFunction` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1364`  _(also used by 8: kernelDet_marginal_and_mass, scaledHermiteKernel_diag_identity, scaledHermiteKernel_offDiag_identity, …)_
        ★ `scaledHermite_derivative_change_variables` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4312`
    ★ `scaledHermite_displaced_derivative_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4501`
    ★ `scaledHermite_displaced_integral_and_derivative` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4615`
    ★ `gaussian_dominated_circle_integral_bounds` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5045`
  ★ `scaledHermiteFunction_halfline_bound_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7155`
    ★ `hermiteFunction_differential_identities` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8891`
  ★ `scaledHermiteFunction_smoothness_and_ode_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9034`
    ★ `hermiteFunction_circle_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7472`
      ★ `integrable_nonneg_abs_tail_small` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8085`
      ★ `turningPoint_value_integrand_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7591`
      ★ `gaussian_dominated_real_integral_error` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7952`
    ★ `turningPoint_value_integral_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8142`
  ★ `scaledHermiteFunction_value_uniform_limit_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8440`
    ★ `scaledHermite_derivative_integral_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10105`
        ★ `complex_exp_sub_one_local_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9344`
      ★ `turningPoint_complex_integrand_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9385`
      ★ `gaussian_dominated_complex_integral_error` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9146`
    ★ `turningPoint_derivative_integral_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9582`
  ★ `scaledHermiteFunction_derivative_uniform_limit_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10254`
  ★ `airy_gaussian_integral_and_derivative` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10546`
★ `hermite_airy_turning_point_foundation` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10678` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermiteFunction"]
  n1["◆ hermiteEdgePoint"]
  n2["◆ scaledHermiteFunction"]
  n3["◆ airy"]
  n4["★ exponential_prefactor_uniform_limit"]
  n5["★ turningPoint_prefactors_limits_and_bounds"]
  n6["★ turningPoint_damping_and_gaussian_bound"]
  n7["◆ turningPointScale"]
  n8["★ norm_exp_I_mul_sub_one_le_abs"]
  n9["★ turningPoint_damping_error_bound"]
  n10["★ turningPoint_damping_uniform_limit"]
  n11["★ sin_cubic_remainder_bound"]
  n12["★ turningPoint_phase_cubic_algebra"]
  n13["★ turningPoint_phase_remainder_algebra"]
  n14["★ turningPoint_phase_error_bound"]
  n15["★ turningPoint_phase_uniform_limit"]
  n16["★ turningPoint_derivative_multiplier_uniform_limit"]
  n17["★ turningPoint_integrands_local_limits"]
  n18["◆ turningPointPrefactorS"]
  n19["◆ turningPointExponent"]
  n20["◆ turningPointPhase"]
  n21["★ hermite_derivative"]
  n22["★ hermite_generating_series"]
  n23["★ hermite_circle_coefficient_integral"]
  n24["★ hermite_circle_integral_eq_coeff"]
  n25["★ turningPoint_parameter_identities"]
  n26["★ hermiteFunction_derivative_circle_integral"]
  n27["★ contDiff_hermiteFunction"]
  n28["★ scaledHermite_derivative_change_variables"]
  n29["★ scaledHermite_displaced_derivative_integral"]
  n30["★ scaledHermite_displaced_integral_and_derivative"]
  n31["★ gaussian_dominated_circle_integral_bounds"]
  n32["★ scaledHermiteFunction_halfline_bound_aux"]
  n33["★ hermiteFunction_differential_identities"]
  n34["★ scaledHermiteFunction_smoothness_and_ode_aux"]
  n35["★ hermiteFunction_circle_integral"]
  n36["★ integrable_nonneg_abs_tail_small"]
  n37["★ turningPoint_value_integrand_uniform_limit"]
  n38["★ gaussian_dominated_real_integral_error"]
  n39["★ turningPoint_value_integral_uniform_limit"]
  n40["★ scaledHermiteFunction_value_uniform_limit_aux"]
  n41["★ scaledHermite_derivative_integral_aux"]
  n42["★ complex_exp_sub_one_local_bound"]
  n43["★ turningPoint_complex_integrand_uniform_limit"]
  n44["★ gaussian_dominated_complex_integral_error"]
  n45["★ turningPoint_derivative_integral_uniform_limit"]
  n46["★ scaledHermiteFunction_derivative_uniform_limit_aux"]
  n47["★ airy_gaussian_integral_and_derivative"]
  n48["★ hermite_airy_turning_point_foundation"]
  n2 --> n0
  n2 --> n1
  n5 --> n4
  n6 --> n1
  n9 --> n7
  n9 --> n1
  n10 --> n1
  n10 --> n7
  n10 --> n9
  n14 --> n1
  n14 --> n7
  n14 --> n11
  n14 --> n12
  n14 --> n13
  n15 --> n1
  n15 --> n7
  n15 --> n14
  n16 --> n7
  n17 --> n7
  n17 --> n1
  n17 --> n8
  n17 --> n10
  n17 --> n15
  n17 --> n16
  n19 --> n7
  n20 --> n18
  n20 --> n19
  n20 --> n7
  n22 --> n21
  n23 --> n22
  n24 --> n0
  n24 --> n23
  n25 --> n0
  n25 --> n7
  n25 --> n2
  n25 --> n20
  n25 --> n1
  n25 --> n18
  n25 --> n19
  n26 --> n0
  n27 --> n0
  n28 --> n7
  n28 --> n0
  n28 --> n1
  n28 --> n20
  n28 --> n2
  n28 --> n27
  n29 --> n7
  n29 --> n0
  n29 --> n1
  n29 --> n20
  n29 --> n2
  n29 --> n28
  n30 --> n7
  n30 --> n1
  n30 --> n2
  n30 --> n20
  n30 --> n0
  n30 --> n24
  n30 --> n25
  n30 --> n26
  n30 --> n29
  n32 --> n2
  n32 --> n5
  n32 --> n6
  n32 --> n17
  n32 --> n18
  n32 --> n19
  n32 --> n7
  n32 --> n30
  n32 --> n20
  n32 --> n1
  n32 --> n31
  n33 --> n0
  n34 --> n2
  n34 --> n0
  n34 --> n27
  n34 --> n1
  n34 --> n33
  n35 --> n0
  n35 --> n7
  n35 --> n23
  n37 --> n1
  n37 --> n7
  n37 --> n17
  n39 --> n7
  n39 --> n1
  n39 --> n36
  n39 --> n37
  n39 --> n38
  n40 --> n2
  n40 --> n0
  n40 --> n1
  n40 --> n6
  n40 --> n5
  n40 --> n17
  n40 --> n7
  n40 --> n35
  n40 --> n20
  n40 --> n25
  n40 --> n39
  n40 --> n19
  n40 --> n18
  n41 --> n7
  n41 --> n1
  n41 --> n20
  n41 --> n19
  n41 --> n18
  n42 --> n8
  n43 --> n42
  n45 --> n7
  n45 --> n1
  n45 --> n6
  n45 --> n17
  n45 --> n36
  n45 --> n43
  n45 --> n44
  n46 --> n2
  n46 --> n5
  n46 --> n29
  n46 --> n0
  n46 --> n7
  n46 --> n1
  n46 --> n20
  n46 --> n41
  n46 --> n45
  n46 --> n18
  n46 --> n19
  n46 --> n24
  n46 --> n26
  n47 --> n3
  n48 --> n2
  n48 --> n3
  n48 --> n32
  n48 --> n34
  n48 --> n40
  n48 --> n46
  n48 --> n47
  class n48 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
