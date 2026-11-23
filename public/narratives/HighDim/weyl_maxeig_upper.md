# Proof narrative — weyl_maxeig_upper

Root: **weyl_maxeig_upper** (lemma) `Statlib/HighDim/SpectralPerturbation/Weyl.lean:67` · topic `HighDim`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 26: fischer_inequality, rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, …)_
  · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 5: abs_quadratic_le_opNorm_mul_norm_sq, inner_self_op_le_l2_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, …)_
      · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 5: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, sortedEigenvalues_lt_card_le_sorted, …)_
    · `eigenvalue_le_sortedEigenvalues_last` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:60`  _(also used by 4: topEigenvalue_brackets_of_quadraticForm, topEigenvalue_eq_last_eigenvalue, topEigenvalue_eq_of_charpoly_eq, …)_
  · `rayleigh_le_sortedEigenvalues_last` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:894`  _(also used by 2: topEigenvalue_brackets_of_quadraticForm, topEigenvalue_nonneg_and_rayleigh_bound)_
· `weyl_maxeig_upper` — lemma · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:67` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ sortedEigenvalues"]
  n1["· abs_rayleigh_le_l2_opNorm"]
  n2["· sortedEigenvalues_mono"]
  n3["· eigenvalue_le_sortedEigenvalues_last"]
  n4["· rayleigh_le_sortedEigenvalues_last"]
  n5["· weyl_maxeig_upper"]
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  n5 --> n0
  n5 --> n4
  n5 --> n1
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
