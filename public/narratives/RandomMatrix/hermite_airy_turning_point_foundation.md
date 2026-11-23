# Proof narrative — hermite_airy_turning_point_foundation

Root: **hermite_airy_turning_point_foundation** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10673` · topic `RandomMatrix`
Closure: 48 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 25: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
    ◆ `hermiteEdgePoint` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:31`  _(also used by 19: scaledHermiteKernel_diag_identity, scaledHermiteKernel_offDiag_identity, scaledHermiteKernel_gram_properties, …)_
  ◆ `scaledHermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:34`  _(also used by 10: scaledHermiteFunction_airy_uniform, exists_pos_scaledHermiteFunction_bound, scaledHermiteFunction_smoothness_and_ode, …)_
  ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:22`  _(also used by 29: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
      ★ `exponential_prefactor_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5244`
    ★ `turningPoint_prefactors_limits_and_bounds` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5376`
    ★ `turningPoint_damping_and_gaussian_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4798`
    ◆ `turningPointScale` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3109`
      ★ `norm_exp_I_mul_sub_one_le_abs` — theorem · `Statlib/StatFoundation/BasicAnalysis/TaylorExpansions.lean:6`
        ★ `turningPoint_damping_error_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6647`
      ★ `turningPoint_damping_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6930`
          ★ `sin_cubic_remainder_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5919`
          ★ `turningPoint_phase_cubic_algebra` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6205`
          ★ `turningPoint_phase_remainder_algebra` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6063`
        ★ `turningPoint_phase_error_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6362`
      ★ `turningPoint_phase_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:6576`
      ★ `turningPoint_derivative_multiplier_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5729`
    ★ `turningPoint_integrands_local_limits` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7065`
    ◆ `turningPointPrefactorS` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3103`
    ◆ `turningPointExponent` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3113`
    ◆ `turningPointPhase` — private def · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3118`
          ★ `hermite_generating_series` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3124`
      ★ `hermite_circle_coefficient_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3340`
    ★ `hermite_circle_integral_eq_coeff` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3569`
    ★ `turningPoint_parameter_identities` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3637`
    ★ `hermiteFunction_derivative_circle_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4098`
    ★ `contDiff_hermiteFunction` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1364`  _(also used by 5: kernelDet_marginal_and_mass, scaledHermiteKernel_diag_identity, scaledHermiteKernel_offDiag_identity, …)_
        ★ `scaledHermite_derivative_change_variables` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4307`
    ★ `scaledHermite_displaced_derivative_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4496`
    ★ `scaledHermite_displaced_integral_and_derivative` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:4610`
    ★ `gaussian_dominated_circle_integral_bounds` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:5040`
  ★ `scaledHermiteFunction_halfline_bound_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7150`
    ★ `hermiteFunction_differential_identities` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8886`
  ★ `scaledHermiteFunction_smoothness_and_ode_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9029`
    ★ `hermiteFunction_circle_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7467`
      ★ `integrable_nonneg_abs_tail_small` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8080`
      ★ `turningPoint_value_integrand_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7586`
      ★ `gaussian_dominated_real_integral_error` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:7947`
    ★ `turningPoint_value_integral_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8137`
  ★ `scaledHermiteFunction_value_uniform_limit_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:8435`
    ★ `scaledHermite_derivative_integral_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10100`
        ★ `complex_exp_sub_one_local_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9339`
      ★ `turningPoint_complex_integrand_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9380`
      ★ `gaussian_dominated_complex_integral_error` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9141`
    ★ `turningPoint_derivative_integral_uniform_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:9577`
  ★ `scaledHermiteFunction_derivative_uniform_limit_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10249`
  ★ `airy_gaussian_integral_and_derivative` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10541`
★ `hermite_airy_turning_point_foundation` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:10673` **← headline**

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
  n21["★ hermite_generating_series"]
  n22["★ hermite_circle_coefficient_integral"]
  n23["★ hermite_circle_integral_eq_coeff"]
  n24["★ turningPoint_parameter_identities"]
  n25["★ hermiteFunction_derivative_circle_integral"]
  n26["★ contDiff_hermiteFunction"]
  n27["★ scaledHermite_derivative_change_variables"]
  n28["★ scaledHermite_displaced_derivative_integral"]
  n29["★ scaledHermite_displaced_integral_and_derivative"]
  n30["★ gaussian_dominated_circle_integral_bounds"]
  n31["★ scaledHermiteFunction_halfline_bound_aux"]
  n32["★ hermiteFunction_differential_identities"]
  n33["★ scaledHermiteFunction_smoothness_and_ode_aux"]
  n34["★ hermiteFunction_circle_integral"]
  n35["★ integrable_nonneg_abs_tail_small"]
  n36["★ turningPoint_value_integrand_uniform_limit"]
  n37["★ gaussian_dominated_real_integral_error"]
  n38["★ turningPoint_value_integral_uniform_limit"]
  n39["★ scaledHermiteFunction_value_uniform_limit_aux"]
  n40["★ scaledHermite_derivative_integral_aux"]
  n41["★ complex_exp_sub_one_local_bound"]
  n42["★ turningPoint_complex_integrand_uniform_limit"]
  n43["★ gaussian_dominated_complex_integral_error"]
  n44["★ turningPoint_derivative_integral_uniform_limit"]
  n45["★ scaledHermiteFunction_derivative_uniform_limit_aux"]
  n46["★ airy_gaussian_integral_and_derivative"]
  n47["★ hermite_airy_turning_point_foundation"]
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
  n23 --> n0
  n23 --> n22
  n24 --> n0
  n24 --> n7
  n24 --> n2
  n24 --> n20
  n24 --> n1
  n24 --> n18
  n24 --> n19
  n25 --> n0
  n26 --> n0
  n27 --> n7
  n27 --> n0
  n27 --> n1
  n27 --> n20
  n27 --> n2
  n27 --> n26
  n28 --> n7
  n28 --> n0
  n28 --> n1
  n28 --> n20
  n28 --> n2
  n28 --> n27
  n29 --> n7
  n29 --> n1
  n29 --> n2
  n29 --> n20
  n29 --> n0
  n29 --> n23
  n29 --> n24
  n29 --> n25
  n29 --> n28
  n31 --> n2
  n31 --> n5
  n31 --> n6
  n31 --> n17
  n31 --> n18
  n31 --> n19
  n31 --> n7
  n31 --> n29
  n31 --> n20
  n31 --> n1
  n31 --> n30
  n32 --> n0
  n33 --> n2
  n33 --> n0
  n33 --> n26
  n33 --> n1
  n33 --> n32
  n34 --> n0
  n34 --> n7
  n34 --> n22
  n36 --> n1
  n36 --> n7
  n36 --> n17
  n38 --> n7
  n38 --> n1
  n38 --> n35
  n38 --> n36
  n38 --> n37
  n39 --> n2
  n39 --> n0
  n39 --> n1
  n39 --> n6
  n39 --> n5
  n39 --> n17
  n39 --> n7
  n39 --> n34
  n39 --> n20
  n39 --> n24
  n39 --> n38
  n39 --> n19
  n39 --> n18
  n40 --> n7
  n40 --> n1
  n40 --> n20
  n40 --> n19
  n40 --> n18
  n41 --> n8
  n42 --> n41
  n44 --> n7
  n44 --> n1
  n44 --> n6
  n44 --> n17
  n44 --> n35
  n44 --> n42
  n44 --> n43
  n45 --> n2
  n45 --> n5
  n45 --> n28
  n45 --> n0
  n45 --> n7
  n45 --> n1
  n45 --> n20
  n45 --> n40
  n45 --> n44
  n45 --> n18
  n45 --> n19
  n45 --> n23
  n45 --> n25
  n46 --> n3
  n47 --> n2
  n47 --> n3
  n47 --> n31
  n47 --> n33
  n47 --> n39
  n47 --> n45
  n47 --> n46
  class n47 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
