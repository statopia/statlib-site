# Proof narrative — _root_.Matrix.IsHermitian.isUnit_sub_smul_one

Root: **_root_.Matrix.IsHermitian.isUnit_sub_smul_one** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:69` · topic `RandomMatrix`
Closure: 5 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

        ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
      ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 119: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
★ `_root_.Matrix.IsHermitian.isUnit_sub_smul_one` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:69` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ upperCoordinates"]
  n1["◆ matrix"]
  n2["★ matrix_isHermitian"]
  n3["◆ eigenvalues"]
  n4["★ _root_.Matrix.IsHermitian.isUnit_sub_smul_one"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
