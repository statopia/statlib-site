# Proof narrative — hermiteFunction_orthonormal_and_kernel_identities

Root: **hermiteFunction_orthonormal_and_kernel_identities** (private theorem) `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1018` · topic `RandomMatrix`
Closure: 15 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 41: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
  ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 43: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `hermite_eval` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:58`  _(also used by 16: hermiteFunction_eq_normalized_polynomial, exists_monic_hermite_polynomial, det_hermiteFunction_matrix, …)_
  ◆ `hermite_normalized` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:219`  _(also used by 2: integral_hermite_normalized_mul_eq, integral_deriv_mul_hermite_normalized)_
  · `hermite_normalized_eq` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:222`
    ★ `hermite_derivative` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:24`  _(also used by 5: hermite_generating_series, hermiteFunction_lowering_and_derivative, gue_hermite_reflection_identities, …)_
  ★ `hermite_normalized_recurrence` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:250`
      ★ `hermite_recurrence_and_derivative` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:237`
      ★ `polynomial_mul_gaussian_integrable_and_decay` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:45`
      ★ `hermite_integration_by_parts` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:324`
    ★ `integral_hermite_mul_gaussian` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:491`
  ★ `hermiteFunction_orthonormal` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:946`
    ★ `hermiteKernel_mul_sub_eq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:704`
  ★ `hermiteKernel_diag_eq_wronskian` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:860`  _(also used by 1: scaledHermiteKernel_diag_identity)_
★ `hermiteFunction_orthonormal_and_kernel_identities` — private theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1018` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermiteFunction"]
  n1["◆ hermiteKernel"]
  n2["◆ hermite_eval"]
  n3["◆ hermite_normalized"]
  n4["· hermite_normalized_eq"]
  n5["★ hermite_derivative"]
  n6["★ hermite_normalized_recurrence"]
  n7["★ hermite_recurrence_and_derivative"]
  n8["★ polynomial_mul_gaussian_integrable_and_decay"]
  n9["★ hermite_integration_by_parts"]
  n10["★ integral_hermite_mul_gaussian"]
  n11["★ hermiteFunction_orthonormal"]
  n12["★ hermiteKernel_mul_sub_eq"]
  n13["★ hermiteKernel_diag_eq_wronskian"]
  n14["★ hermiteFunction_orthonormal_and_kernel_identities"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n4 --> n2
  n6 --> n3
  n6 --> n2
  n6 --> n4
  n6 --> n5
  n7 --> n5
  n9 --> n8
  n9 --> n7
  n10 --> n7
  n10 --> n8
  n10 --> n9
  n11 --> n0
  n11 --> n10
  n12 --> n1
  n12 --> n0
  n13 --> n1
  n13 --> n0
  n13 --> n12
  n14 --> n0
  n14 --> n1
  n14 --> n2
  n14 --> n3
  n14 --> n4
  n14 --> n6
  n14 --> n11
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
