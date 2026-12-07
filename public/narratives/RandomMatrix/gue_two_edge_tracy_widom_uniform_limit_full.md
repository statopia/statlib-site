# Proof narrative — gue_two_edge_tracy_widom_uniform_limit_full

Root: **gue_two_edge_tracy_widom_uniform_limit_full** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15744` · topic `RandomMatrix`
Closure: 27 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

          ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
  ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 10: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 6: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 110: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `reflected_smallest_eigenvalue_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:79`  _(also used by 4: gue_tracy_widom_critical_value_calibration, gue_two_tail_gap_expansion, gue_extreme_eigenvalues_asymptotically_independent, …)_
  ◆ `largest_eigenvalue_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:55`  _(also used by 8: largest_eigenvalue_fluctuation_edge_event, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, gue_largest_eigenvalue_tracy_widom_limit_full, …)_
    ◆ `coordinateLaw` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:14`  _(also used by 26: eigenvalues_measurable_and_antitone, measure_not_strictAnti_eigenvalues_eq_zero, map_gaussian_block_coordinates, …)_
  ★ `measurable_eigenvalues` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14330`  _(also used by 8: gue_tailCount_first_and_second_factorial_moments, gapSeries_mul_tailTrace_le_one, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, …)_
  ◆ `reflected_smallest_eigenvalue_fluctuation_law` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:85`  _(also used by 3: gue_two_edge_tracy_widom_uniform_limit, gue_tracy_widom_critical_value_calibration, gue_tracy_widom_right_tail_and_positive_moments)_
  ◆ `largest_eigenvalue_fluctuation_law` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:61`  _(also used by 5: cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, gue_largest_eigenvalue_tracy_widom_limit_full, gue_two_edge_tracy_widom_uniform_limit, …)_
    ◆ `fredholmCoefficient` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:43`  _(also used by 15: fredholmCoefficient_scaledHermiteKernel_tendsto_aux, fredholmCoefficient_exp_bound_aux, gapSeries_airyFredholmDeterminant_tendsto_aux, …)_
      ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:24`  _(also used by 30: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
    ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:30`  _(also used by 31: airyKernel_off_diagonal, airyKernel_diagonal, airyKernel_gram_integral_and_nonneg, …)_
  ◆ `airyFredholmDeterminant` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:48`  _(also used by 18: gapSeries_airyFredholmDeterminant_tendsto_aux, airy_fredholm_series_and_gue_gap_limit, tendsto_gapSeries_airyFredholmDeterminant, …)_
    ★ `gue_spectral_extrema` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15469`
  ★ `gue_normalized_spectral_minimum` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15599`
      ★ `gue_matrix_neg_coordinates` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15443`
    ★ `gue_largest_eigenvalue_neg_coordinates` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15530`
  ★ `reflected_smallest_eigenvalue_fluctuation_eq_largest_neg` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15649`
    ★ `gue_coordinate_law_neg_invariant` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15661`
  ★ `reflected_smallest_eigenvalue_fluctuation_law_eq_largest` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15687`
  ★ `gue_largest_eigenvalue_tracy_widom_limit` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15425`  _(also used by 1: gue_tracy_widom_right_tail_and_positive_moments)_
    · `uniform_of_pointwise_on_rationals` — lemma · `Statlib/StatFoundation/Convergence/LawOfLargeNumbers/GlivenkoCantelli.lean:131`  _(also used by 1: glivenko_cantelli_continuous_cdf)_
    ★ `continuous_airyFredholmDeterminant` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15005`  _(also used by 2: gue_largest_eigenvalue_tracy_widom_limit_full, gue_tracy_widom_critical_value_calibration)_
  ★ `tendsto_uniformly_largest_eigenvalue_fluctuation_cdf` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15710`
  ★ `exists_unique_probabilityMeasure_airyFredholmDeterminant` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15008`  _(also used by 1: gue_largest_eigenvalue_tracy_widom_limit_full)_
★ `gue_two_edge_tracy_widom_uniform_limit_full` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15744` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ upperCoordinates"]
  n1["◆ matrix"]
  n2["★ matrix_isHermitian"]
  n3["◆ eigenvalues"]
  n4["◆ reflected_smallest_eigenvalue_fluctuation"]
  n5["◆ largest_eigenvalue_fluctuation"]
  n6["◆ coordinateLaw"]
  n7["★ measurable_eigenvalues"]
  n8["◆ reflected_smallest_eigenvalue_fluctuation_law"]
  n9["◆ largest_eigenvalue_fluctuation_law"]
  n10["◆ fredholmCoefficient"]
  n11["◆ airy"]
  n12["◆ airyKernel"]
  n13["◆ airyFredholmDeterminant"]
  n14["★ gue_spectral_extrema"]
  n15["★ gue_normalized_spectral_minimum"]
  n16["★ gue_matrix_neg_coordinates"]
  n17["★ gue_largest_eigenvalue_neg_coordinates"]
  n18["★ reflected_smallest_eigenvalue_fluctuation_eq_largest_neg"]
  n19["★ gue_coordinate_law_neg_invariant"]
  n20["★ reflected_smallest_eigenvalue_fluctuation_law_eq_largest"]
  n21["★ gue_largest_eigenvalue_tracy_widom_limit"]
  n22["· uniform_of_pointwise_on_rationals"]
  n23["★ continuous_airyFredholmDeterminant"]
  n24["★ tendsto_uniformly_largest_eigenvalue_fluctuation_cdf"]
  n25["★ exists_unique_probabilityMeasure_airyFredholmDeterminant"]
  n26["★ gue_two_edge_tracy_widom_uniform_limit_full"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  n4 --> n3
  n5 --> n3
  n7 --> n3
  n8 --> n6
  n8 --> n4
  n8 --> n3
  n8 --> n7
  n9 --> n6
  n9 --> n5
  n9 --> n3
  n9 --> n7
  n12 --> n11
  n13 --> n10
  n13 --> n12
  n14 --> n1
  n14 --> n3
  n14 --> n2
  n15 --> n1
  n15 --> n3
  n15 --> n14
  n16 --> n1
  n17 --> n3
  n17 --> n14
  n17 --> n1
  n17 --> n16
  n18 --> n4
  n18 --> n5
  n18 --> n17
  n19 --> n6
  n20 --> n8
  n20 --> n9
  n20 --> n19
  n20 --> n5
  n20 --> n3
  n20 --> n7
  n20 --> n4
  n20 --> n18
  n20 --> n6
  n21 --> n13
  n21 --> n9
  n23 --> n13
  n24 --> n9
  n24 --> n13
  n24 --> n21
  n24 --> n22
  n24 --> n23
  n25 --> n13
  n26 --> n4
  n26 --> n1
  n26 --> n3
  n26 --> n5
  n26 --> n8
  n26 --> n9
  n26 --> n13
  n26 --> n7
  n26 --> n15
  n26 --> n18
  n26 --> n20
  n26 --> n21
  n26 --> n24
  n26 --> n25
  class n26 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
