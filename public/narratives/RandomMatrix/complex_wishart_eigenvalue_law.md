# Proof narrative — complex_wishart_eigenvalue_law

Root: **complex_wishart_eigenvalue_law** (def) `Statlib/RandomMatrix/Vocabulary/ComplexWishart.lean:31` · topic `RandomMatrix`
Closure: 9 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `complex_gaussian_data_matrix` — def · `Statlib/RandomMatrix/Vocabulary/ComplexWishart.lean:14`
    ◆ `complex_wishart_matrix` — def · `Statlib/RandomMatrix/Vocabulary/ComplexWishart.lean:19`
          ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
        ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 119: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `complex_wishart_eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/ComplexWishart.lean:24`
  ◆ `complex_wishart_coordinate_law` — def · `Statlib/RandomMatrix/Vocabulary/ComplexWishart.lean:9`
◆ `complex_wishart_eigenvalue_law` — def · `Statlib/RandomMatrix/Vocabulary/ComplexWishart.lean:31` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ complex_gaussian_data_matrix"]
  n1["◆ complex_wishart_matrix"]
  n2["◆ upperCoordinates"]
  n3["◆ matrix"]
  n4["★ matrix_isHermitian"]
  n5["◆ eigenvalues"]
  n6["◆ complex_wishart_eigenvalues"]
  n7["◆ complex_wishart_coordinate_law"]
  n8["◆ complex_wishart_eigenvalue_law"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n5 --> n4
  n6 --> n1
  n6 --> n0
  n6 --> n5
  n8 --> n6
  n8 --> n7
  class n8 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
