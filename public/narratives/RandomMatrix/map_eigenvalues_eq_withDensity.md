# Proof narrative — map_eigenvalues_eq_withDensity

Root: **map_eigenvalues_eq_withDensity** (theorem) `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14333` · topic `RandomMatrix`
Closure: 11 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

        ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
      ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 119: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `coordinateLaw` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:14`  _(also used by 29: eigenvalues_measurable_and_antitone, measure_not_strictAnti_eigenvalues_eq_zero, map_gaussian_block_coordinates, …)_
          ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 45: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
        ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 45: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
      ◆ `kernelDet` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:35`  _(also used by 29: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
    ◆ `jointDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:38`  _(also used by 6: jointDensity_properties, eigenvalue_density_correlation_and_gap, jointDensity_nonneg, …)_
  ◆ `orderedDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:41`  _(also used by 7: jointDensity_properties, orderedDensity_mul_arrowhead_weight, integral_interlacing_density_recursion, …)_
★ `map_eigenvalues_eq_withDensity` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14333` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ upperCoordinates"]
  n1["◆ matrix"]
  n2["★ matrix_isHermitian"]
  n3["◆ eigenvalues"]
  n4["◆ coordinateLaw"]
  n5["◆ hermiteFunction"]
  n6["◆ hermiteKernel"]
  n7["◆ kernelDet"]
  n8["◆ jointDensity"]
  n9["◆ orderedDensity"]
  n10["★ map_eigenvalues_eq_withDensity"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  n6 --> n5
  n7 --> n6
  n8 --> n7
  n9 --> n8
  n10 --> n3
  n10 --> n4
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
