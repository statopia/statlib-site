# Proof narrative — kernelDet_mass_and_explicit_formula

Root: **kernelDet_mass_and_explicit_formula** (private theorem) `Statlib/RandomMatrix/GaussianEdge/GUE.lean:13926` · topic `RandomMatrix`
Closure: 16 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 40: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
  ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 44: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `kernelDet` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:35`  _(also used by 29: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `explicitJointDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:45`  _(also used by 8: jointDensity_properties, orderedDensity_mul_arrowhead_weight, integral_interlacing_density_recursion, …)_
    ◆ `hermite_eval` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:58`  _(also used by 17: hermiteFunction_orthonormal_and_kernel_identities, hasDerivAt_hermite_eval, hasDerivAt_hermite_eval_mul, …)_
    ★ `exists_monic_hermite_polynomial` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:13777`
    ★ `hermiteFunction_eq_normalized_polynomial` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:13739`
  ★ `det_hermiteFunction_matrix` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:13815`
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
    · `sum_injective_eq_sum_subset_perm` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:511`
    · `prod_reindex_orderIsoOfFin` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:466`  _(also used by 2: prod_subset_le_top, weyl_product_inequality)_
    · `sum_eq_subtype_injective` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:490`
  · `cauchy_binet_diag` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:611`  _(also used by 4: ky_fan_singular_values_product, weyl_product_inequality, kernelDet_nonneg_integrable_and_mass, …)_
  ★ `integral_hermiteFunction_mul` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1372`  _(also used by 1: integral_sq_det_hermiteFunction)_
  ★ `integrable_hermiteFunction_mul` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1368`  _(also used by 2: integral_sq_det_hermiteFunction, integrable_kernelDet_last_coordinate)_
★ `kernelDet_mass_and_explicit_formula` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:13926` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermiteFunction"]
  n1["◆ hermiteKernel"]
  n2["◆ kernelDet"]
  n3["◆ explicitJointDensity"]
  n4["◆ hermite_eval"]
  n5["★ exists_monic_hermite_polynomial"]
  n6["★ hermiteFunction_eq_normalized_polynomial"]
  n7["★ det_hermiteFunction_matrix"]
  n8["◆ F"]
  n9["· sum_injective_eq_sum_subset_perm"]
  n10["· prod_reindex_orderIsoOfFin"]
  n11["· sum_eq_subtype_injective"]
  n12["· cauchy_binet_diag"]
  n13["★ integral_hermiteFunction_mul"]
  n14["★ integrable_hermiteFunction_mul"]
  n15["★ kernelDet_mass_and_explicit_formula"]
  n1 --> n0
  n2 --> n1
  n5 --> n4
  n6 --> n0
  n6 --> n4
  n7 --> n0
  n7 --> n5
  n7 --> n4
  n7 --> n6
  n9 --> n8
  n11 --> n8
  n12 --> n8
  n12 --> n9
  n12 --> n10
  n12 --> n11
  n13 --> n0
  n14 --> n0
  n15 --> n2
  n15 --> n3
  n15 --> n1
  n15 --> n0
  n15 --> n7
  n15 --> n12
  n15 --> n13
  n15 --> n14
  class n15 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
