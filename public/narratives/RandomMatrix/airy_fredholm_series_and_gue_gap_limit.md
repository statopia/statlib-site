# Proof narrative — airy_fredholm_series_and_gue_gap_limit

Root: **airy_fredholm_series_and_gue_gap_limit** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12771` · topic `RandomMatrix`
Closure: 30 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `fredholmCoefficient` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:43`  _(also used by 11: exists_pos_airyFredholmCoefficient_bound, fredholmCoefficient_scaledHermiteKernel_tendsto, airyFredholmDeterminant_tendsto_atTop_aux, …)_
    ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:24`  _(also used by 30: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
  ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:30`  _(also used by 25: airyKernel_off_diagonal, airyKernel_diagonal, airyKernel_gram_integral_and_nonneg, …)_
    ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 41: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
    ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 40: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `hermiteEdgePoint` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:33`  _(also used by 49: turningPoint_parameter_identities, scaledHermite_derivative_change_variables, scaledHermite_displaced_derivative_integral, …)_
  ◆ `scaledHermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:39`  _(also used by 17: scaledHermiteKernel_diag_identity, scaledHermiteKernel_offDiag_identity, scaledHermiteKernel_unitInterval_integral, …)_
    ◆ `kernelDet` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:35`  _(also used by 27: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `gapSeries` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:52`  _(also used by 10: measure_eigenvalues_le_eq_gapSeries, gapSeries_probability_and_bounds, eigenvalue_density_correlation_and_gap, …)_
  ◆ `airyFredholmDeterminant` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:48`  _(also used by 21: tendsto_gapSeries_airyFredholmDeterminant, airyFredholmDeterminant_monotone_aux, airyFredholmDeterminant_tendsto_atTop_aux, …)_
  ★ `exists_pos_scaledHermiteKernel_bound` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12062`  _(also used by 2: gue_extreme_eigenvalues_asymptotically_independent, gue_tracy_widom_right_tail_and_positive_moments)_
      ★ `halfLine_exp_product_integrable_and_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12095`
  ★ `scaledHermiteKernel_posSemidefinite` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12050`
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
            ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
            ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 118: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
        ★ `posSemidefinite_det_le_const_pow` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12129`
      ★ `posSemidefinite_det_exp_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12199`
  ★ `scaledHermiteKernel_airy_uniform` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12055`  _(also used by 1: gue_mixed_edge_block_determinant_limit)_
    ★ `fredholmCoefficient_scaledHermiteKernel_tendsto_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12289`
    ★ `fredholmCoefficient_exp_bound_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12395`
      ★ `integrable_kernelDet_restrict_tail` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14352`  _(also used by 1: gue_tailCount_first_and_second_factorial_moments)_
    ★ `scaledHermiteKernel_integral_change_of_variables` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12499`
  ★ `gapSeries_airyFredholmDeterminant_tendsto_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12682`
  ★ `continuous_airyKernel` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:3093`
    ★ `contDiff_hermiteFunction` — theorem · `Statlib/RandomMatrix/GaussianEdge/HermiteKernel.lean:1364`  _(also used by 9: kernelDet_marginal_and_mass, scaledHermite_derivative_change_variables, scaledHermiteFunction_smoothness_and_ode_aux, …)_
  ★ `continuous_scaledHermiteKernel_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12071`
  ★ `gapSeries_mem_Icc` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14357`
★ `airy_fredholm_series_and_gue_gap_limit` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:12771` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fredholmCoefficient"]
  n1["◆ airy"]
  n2["◆ airyKernel"]
  n3["◆ hermiteFunction"]
  n4["◆ hermiteKernel"]
  n5["◆ hermiteEdgePoint"]
  n6["◆ scaledHermiteKernel"]
  n7["◆ kernelDet"]
  n8["◆ gapSeries"]
  n9["◆ airyFredholmDeterminant"]
  n10["★ exists_pos_scaledHermiteKernel_bound"]
  n11["★ halfLine_exp_product_integrable_and_integral"]
  n12["★ scaledHermiteKernel_posSemidefinite"]
  n13["◆ upperCoordinates"]
  n14["◆ matrix"]
  n15["★ matrix_isHermitian"]
  n16["◆ eigenvalues"]
  n17["★ posSemidefinite_det_le_const_pow"]
  n18["★ posSemidefinite_det_exp_bound"]
  n19["★ scaledHermiteKernel_airy_uniform"]
  n20["★ fredholmCoefficient_scaledHermiteKernel_tendsto_aux"]
  n21["★ fredholmCoefficient_exp_bound_aux"]
  n22["★ integrable_kernelDet_restrict_tail"]
  n23["★ scaledHermiteKernel_integral_change_of_variables"]
  n24["★ gapSeries_airyFredholmDeterminant_tendsto_aux"]
  n25["★ continuous_airyKernel"]
  n26["★ contDiff_hermiteFunction"]
  n27["★ continuous_scaledHermiteKernel_aux"]
  n28["★ gapSeries_mem_Icc"]
  n29["★ airy_fredholm_series_and_gue_gap_limit"]
  n2 --> n1
  n4 --> n3
  n6 --> n4
  n6 --> n5
  n7 --> n4
  n8 --> n7
  n9 --> n0
  n9 --> n2
  n10 --> n6
  n10 --> n2
  n12 --> n6
  n14 --> n13
  n15 --> n14
  n16 --> n15
  n17 --> n16
  n18 --> n17
  n19 --> n6
  n19 --> n2
  n20 --> n0
  n20 --> n6
  n20 --> n2
  n20 --> n10
  n20 --> n11
  n20 --> n4
  n20 --> n5
  n20 --> n3
  n20 --> n12
  n20 --> n18
  n20 --> n19
  n21 --> n0
  n21 --> n11
  n21 --> n18
  n22 --> n7
  n23 --> n5
  n23 --> n6
  n23 --> n7
  n23 --> n4
  n23 --> n22
  n24 --> n8
  n24 --> n5
  n24 --> n9
  n24 --> n0
  n24 --> n6
  n24 --> n2
  n24 --> n10
  n24 --> n20
  n24 --> n4
  n24 --> n3
  n24 --> n12
  n24 --> n21
  n24 --> n23
  n25 --> n2
  n26 --> n3
  n27 --> n6
  n27 --> n4
  n27 --> n5
  n27 --> n3
  n27 --> n26
  n28 --> n8
  n29 --> n0
  n29 --> n2
  n29 --> n6
  n29 --> n8
  n29 --> n5
  n29 --> n9
  n29 --> n24
  n29 --> n16
  n29 --> n10
  n29 --> n25
  n29 --> n27
  n29 --> n12
  n29 --> n19
  n29 --> n28
  class n29 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
