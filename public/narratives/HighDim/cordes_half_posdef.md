# Proof narrative — cordes_half_posdef

Root: **cordes_half_posdef** (lemma) `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:151` · topic `HighDim`
Closure: 12 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `matrix_cstar_norm_mul_self_le` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:24`
    · `matrix_norm_star` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:28`  _(also used by 1: k3_cordes_one_third_posdef_product)_
  · `matrix_norm_sq_eq_norm_star_mul_self` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:35`  _(also used by 1: k3_cordes_one_third_posdef_product)_
    · `matrix_rpow_half_mul_self` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:49`
  · `matrix_star_rpow_half` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:57`
  · `matrix_star_half_mul_self` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:64`
  · `matrix_cordes_spectrum_swap` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:89`
      · `hermitian_norm_eq_diagonal_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:42`
      · `pi_real_norm_eq_sup_abs` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:62`
    · `hermitian_norm_eq_sup_abs_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:72`  _(also used by 9: hermitian_norm_le_two_net_sup, k3_cordes_one_third_posdef_product, norm_weighted_resolvent_le, …)_
  · `matrix_norm_le_of_spectrum_eq` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:111`  _(also used by 1: k3_cordes_one_third_posdef_product)_
· `cordes_half_posdef` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:151` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· matrix_cstar_norm_mul_self_le"]
  n1["· matrix_norm_star"]
  n2["· matrix_norm_sq_eq_norm_star_mul_self"]
  n3["· matrix_rpow_half_mul_self"]
  n4["· matrix_star_rpow_half"]
  n5["· matrix_star_half_mul_self"]
  n6["· matrix_cordes_spectrum_swap"]
  n7["· hermitian_norm_eq_diagonal_eigenvalues"]
  n8["· pi_real_norm_eq_sup_abs"]
  n9["· hermitian_norm_eq_sup_abs_eigenvalues"]
  n10["· matrix_norm_le_of_spectrum_eq"]
  n11["· cordes_half_posdef"]
  n2 --> n0
  n2 --> n1
  n5 --> n3
  n5 --> n4
  n6 --> n3
  n9 --> n7
  n9 --> n8
  n10 --> n9
  n11 --> n2
  n11 --> n5
  n11 --> n4
  n11 --> n6
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
