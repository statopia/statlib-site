# Proof narrative — gue_tracy_widom_critical_value_calibration

Root: **gue_tracy_widom_critical_value_calibration** (theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15847` · topic `RandomMatrix`
Closure: 18 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `fredholmCoefficient` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:43`  _(also used by 15: fredholmCoefficient_scaledHermiteKernel_tendsto_aux, fredholmCoefficient_exp_bound_aux, gapSeries_airyFredholmDeterminant_tendsto_aux, …)_
      ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:24`  _(also used by 30: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
    ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:30`  _(also used by 31: airyKernel_off_diagonal, airyKernel_diagonal, airyKernel_gram_integral_and_nonneg, …)_
  ◆ `airyFredholmDeterminant` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:48`  _(also used by 19: gapSeries_airyFredholmDeterminant_tendsto_aux, airy_fredholm_series_and_gue_gap_limit, tendsto_gapSeries_airyFredholmDeterminant, …)_
  ◆ `tracy_widom_quantile` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:100`  _(also used by 1: gue_spectral_norm_tracy_widom_calibration)_
  ◆ `coordinateLaw` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:14`  _(also used by 27: eigenvalues_measurable_and_antitone, measure_not_strictAnti_eigenvalues_eq_zero, map_gaussian_block_coordinates, …)_
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
          ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
        ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 114: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `largest_eigenvalue_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:55`  _(also used by 10: largest_eigenvalue_fluctuation_edge_event, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, gue_largest_eigenvalue_tracy_widom_limit_full, …)_
  ★ `measurable_eigenvalues` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14330`  _(also used by 9: gue_tailCount_first_and_second_factorial_moments, gapSeries_mul_tailTrace_le_one, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, …)_
  ◆ `largest_eigenvalue_fluctuation_law` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:61`  _(also used by 7: cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, gue_largest_eigenvalue_tracy_widom_limit_full, gue_largest_eigenvalue_tracy_widom_limit, …)_
  ◆ `reflected_smallest_eigenvalue_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:79`  _(also used by 6: reflected_smallest_eigenvalue_fluctuation_eq_largest_neg, reflected_smallest_eigenvalue_fluctuation_law_eq_largest, gue_two_edge_tracy_widom_uniform_limit_full, …)_
  ◆ `reflected_smallest_eigenvalue_fluctuation_law` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:85`  _(also used by 3: reflected_smallest_eigenvalue_fluctuation_law_eq_largest, gue_two_edge_tracy_widom_uniform_limit_full, gue_tracy_widom_right_tail_and_positive_moments)_
  ★ `continuous_airyFredholmDeterminant` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15005`  _(also used by 2: gue_largest_eigenvalue_tracy_widom_limit_full, tendsto_uniformly_largest_eigenvalue_fluctuation_cdf)_
  ★ `gue_two_edge_tracy_widom_uniform_limit` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15825`  _(also used by 1: gue_tracy_widom_right_tail_and_positive_moments)_
★ `gue_tracy_widom_critical_value_calibration` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15847` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fredholmCoefficient"]
  n1["◆ airy"]
  n2["◆ airyKernel"]
  n3["◆ airyFredholmDeterminant"]
  n4["◆ tracy_widom_quantile"]
  n5["◆ coordinateLaw"]
  n6["◆ upperCoordinates"]
  n7["◆ matrix"]
  n8["★ matrix_isHermitian"]
  n9["◆ eigenvalues"]
  n10["◆ largest_eigenvalue_fluctuation"]
  n11["★ measurable_eigenvalues"]
  n12["◆ largest_eigenvalue_fluctuation_law"]
  n13["◆ reflected_smallest_eigenvalue_fluctuation"]
  n14["◆ reflected_smallest_eigenvalue_fluctuation_law"]
  n15["★ continuous_airyFredholmDeterminant"]
  n16["★ gue_two_edge_tracy_widom_uniform_limit"]
  n17["★ gue_tracy_widom_critical_value_calibration"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n4 --> n3
  n7 --> n6
  n8 --> n7
  n9 --> n8
  n10 --> n9
  n11 --> n9
  n12 --> n5
  n12 --> n10
  n12 --> n9
  n12 --> n11
  n13 --> n9
  n14 --> n5
  n14 --> n13
  n14 --> n9
  n14 --> n11
  n15 --> n3
  n16 --> n14
  n16 --> n12
  n16 --> n3
  n17 --> n3
  n17 --> n4
  n17 --> n12
  n17 --> n14
  n17 --> n10
  n17 --> n13
  n17 --> n9
  n17 --> n5
  n17 --> n15
  n17 --> n16
  n17 --> n11
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
