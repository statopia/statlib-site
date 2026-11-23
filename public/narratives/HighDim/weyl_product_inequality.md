# Proof narrative — weyl_product_inequality

Root: **weyl_product_inequality** (theorem) `Statlib/HighDim/MatrixAnalysis/Weyl.lean:21` · topic `HighDim`
Closure: 19 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 37: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
    ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 42: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
  ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 11: nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, nuclearNorm_eq_svd_singularValue_sum, …)_
  ★ `sorted_svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:17`  _(also used by 2: sv_diag_singularValues, low_rank_frobenius_error_decomposition)_
    · `orth_square_mul_transpose` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:439`  _(also used by 1: low_rank_frobenius_error_decomposition)_
  · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 10: sv_diag_singularValues, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ★ `singular_value_properties` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:39`  _(also used by 10: k3_svlog_j1_from_cordes_norm, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
      ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
      · `sum_injective_eq_sum_subset_perm` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:511`
  · `prod_reindex_orderIsoOfFin` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:466`
      · `sum_eq_subtype_injective` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:490`
  · `cauchy_binet_diag` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:611`  _(also used by 3: kernelDet_nonneg_integrable_and_mass, integrable_kernelDet_last_coordinate, kernelDet_mass_and_explicit_formula)_
    · `matrix_eq_diagonal_of_offdiag` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:425`
    · `prod_subset_le_top` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:930`
  ★ `ky_fan_singular_values_product` — theorem · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:994`  _(also used by 1: k3_araki_heinz_svlog_full_prefix_det)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 3: fenchel_dual_nuclear_norm_prox, leftSingularVectors, nuclearNorm)_
  ★ `svd_sorted_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SvdSortedExists.lean:13`  _(also used by 5: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, rank_svSoftThreshold_le_of_tail_singularValues_le, …)_
  ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 11: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
★ `weyl_product_inequality` — theorem · `Statlib/HighDim/MatrixAnalysis/Weyl.lean:21` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ singularValues"]
  n1["▣ SVD"]
  n2["★ svd_exists"]
  n3["★ sorted_svd_exists"]
  n4["· orth_square_mul_transpose"]
  n5["· singularValues_eq_vocabulary"]
  n6["★ singular_value_properties"]
  n7["◆ F"]
  n8["· sum_injective_eq_sum_subset_perm"]
  n9["· prod_reindex_orderIsoOfFin"]
  n10["· sum_eq_subtype_injective"]
  n11["· cauchy_binet_diag"]
  n12["· matrix_eq_diagonal_of_offdiag"]
  n13["· prod_subset_le_top"]
  n14["★ ky_fan_singular_values_product"]
  n15["◆ singularValues"]
  n16["★ svd_sorted_exists"]
  n17["★ svd_singular_values_unique"]
  n18["★ weyl_product_inequality"]
  n2 --> n1
  n3 --> n1
  n3 --> n0
  n3 --> n2
  n5 --> n0
  n6 --> n0
  n8 --> n7
  n10 --> n7
  n11 --> n7
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n13 --> n9
  n14 --> n0
  n14 --> n3
  n14 --> n4
  n14 --> n5
  n14 --> n6
  n14 --> n11
  n14 --> n12
  n14 --> n13
  n16 --> n1
  n16 --> n15
  n16 --> n2
  n17 --> n1
  n18 --> n0
  n18 --> n14
  n18 --> n11
  n18 --> n2
  n18 --> n16
  n18 --> n17
  n18 --> n5
  n18 --> n3
  n18 --> n9
  n18 --> n6
  class n18 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
