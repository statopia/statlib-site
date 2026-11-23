# Proof narrative — gue_largest_eigenvalue_tracy_widom_limit

Root: **gue_largest_eigenvalue_tracy_widom_limit** (theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15420` · topic `RandomMatrix`
Closure: 13 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `fredholmCoefficient` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:41`  _(also used by 13: fredholmCoefficient_scaledHermiteKernel_tendsto_aux, fredholmCoefficient_exp_bound_aux, gapSeries_airyFredholmDeterminant_tendsto_aux, …)_
      ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:22`  _(also used by 30: airy_parameter_integral, deriv_airy_parameter_integral, deriv_deriv_airy_aux, …)_
    ◆ `airyKernel` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:28`  _(also used by 28: airyKernel_off_diagonal, airyKernel_diagonal, airyKernel_gram_integral_and_nonneg, …)_
  ◆ `airyFredholmDeterminant` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:46`  _(also used by 13: gapSeries_airyFredholmDeterminant_tendsto_aux, airy_fredholm_series_and_gue_gap_limit, tendsto_gapSeries_airyFredholmDeterminant, …)_
    ◆ `coordinateLaw` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:14`  _(also used by 20: eigenvalues_measurable_and_antitone, measure_not_strictAnti_eigenvalues_eq_zero, map_gaussian_block_coordinates, …)_
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
          ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 8: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
        ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 5: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 104: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
    ◆ `largest_eigenvalue_fluctuation` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:53`  _(also used by 3: largest_eigenvalue_fluctuation_edge_event, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, gue_largest_eigenvalue_tracy_widom_limit_full)_
    ★ `measurable_eigenvalues` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14330`  _(also used by 4: gue_tailCount_first_and_second_factorial_moments, gapSeries_mul_tailTrace_le_one, cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, …)_
  ◆ `largest_eigenvalue_fluctuation_law` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:59`  _(also used by 2: cdf_largest_eigenvalue_fluctuation_law_eq_gap_series, gue_largest_eigenvalue_tracy_widom_limit_full)_
★ `gue_largest_eigenvalue_tracy_widom_limit` — theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:15420` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fredholmCoefficient"]
  n1["◆ airy"]
  n2["◆ airyKernel"]
  n3["◆ airyFredholmDeterminant"]
  n4["◆ coordinateLaw"]
  n5["◆ upperCoordinates"]
  n6["◆ matrix"]
  n7["★ matrix_isHermitian"]
  n8["◆ eigenvalues"]
  n9["◆ largest_eigenvalue_fluctuation"]
  n10["★ measurable_eigenvalues"]
  n11["◆ largest_eigenvalue_fluctuation_law"]
  n12["★ gue_largest_eigenvalue_tracy_widom_limit"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n6 --> n5
  n7 --> n6
  n8 --> n7
  n9 --> n8
  n10 --> n8
  n11 --> n4
  n11 --> n9
  n11 --> n8
  n11 --> n10
  n12 --> n3
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
