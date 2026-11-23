# Proof narrative — k3_araki_heinz_svlog_fin3_prefix_two

Root: **k3_araki_heinz_svlog_fin3_prefix_two** (theorem) `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:2340` · topic `HighDim`
Closure: 43 declarations across 9 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 31: frobenius_norm_svd_relation, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
  ★ `k3_posdef_half_threehalves_product_singular_values_positive` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:1780`
        ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 44: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
        ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 13: nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, nuclearNorm_eq_svd_singularValue_sum, …)_
      ★ `sorted_svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:17`  _(also used by 3: sv_diag_singularValues, low_rank_frobenius_error_decomposition, weyl_product_inequality)_
      · `orth_square_mul_transpose` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:439`  _(also used by 1: low_rank_frobenius_error_decomposition)_
      · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 11: sv_diag_singularValues, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
    ★ `singular_value_properties` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:39`  _(also used by 10: sv_diag_singularValues, low_rank_frobenius_error_decomposition, singularValues_sq_sub_le_frobeniusNorm_sq_step_4, …)_
        ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
        · `sum_injective_eq_sum_subset_perm` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:511`
        · `prod_reindex_orderIsoOfFin` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:466`  _(also used by 1: weyl_product_inequality)_
        · `sum_eq_subtype_injective` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:490`
      · `cauchy_binet_diag` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:611`  _(also used by 4: weyl_product_inequality, kernelDet_nonneg_integrable_and_mass, integrable_kernelDet_last_coordinate, …)_
      · `matrix_eq_diagonal_of_offdiag` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:425`
      · `prod_subset_le_top` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:930`
    ★ `ky_fan_singular_values_product` — theorem · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:994`  _(also used by 1: weyl_product_inequality)_
  ★ `k3_araki_heinz_svlog_full_prefix_det` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:1624`
  ★ `k3_posdef_product_inverse_power_identities` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:1548`
      · `matrix_cstar_norm_mul_self_le` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:24`
    · `matrix_norm_star` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:28`
    · `matrix_norm_sq_eq_norm_star_mul_self` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:35`  _(also used by 1: cordes_half_posdef)_
        · `hermitian_norm_eq_diagonal_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:42`
        · `pi_real_norm_eq_sup_abs` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:62`
    · `hermitian_norm_eq_sup_abs_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:72`  _(also used by 8: hermitian_norm_le_two_net_sup, norm_weighted_resolvent_le, weighted_resolvent_trace_convergence, …)_
    · `matrix_norm_le_of_spectrum_eq` — lemma · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:111`  _(also used by 1: cordes_half_posdef)_
    ◆ `realToCStarMatrix` — noncomputable abbrev · `Statlib/HighDim/Vocabulary/CStarBridge.lean:14`  _(also used by 6: realToCStarMatrix_exp, realToCStarMatrix_strictPositive_of_posDef, realToCStarMatrix_log_of_posDef, …)_
    ★ `realToCStarMatrix_nonneg_of_posSemidef` — theorem · `Statlib/HighDim/MatrixAnalysis/CStarBridge.lean:32`  _(also used by 2: realToCStarMatrix_strictPositive_of_posDef, cstar_log_real_matrix_le_of_exp_sub_posSemidef)_
      ◆ `realToCStarMatrixStarAlgHom` — noncomputable def · `Statlib/HighDim/Vocabulary/CStarBridge.lean:20`
      ★ `realToCStarMatrix_continuous` — theorem · `Statlib/HighDim/MatrixAnalysis/CStarBridge.lean:18`  _(also used by 2: realToCStarMatrix_exp, trace_exp_add_log_continuousOn_posDef)_
      ★ `realToCStarMatrix_isSelfAdjoint_of_isHermitian` — theorem · `Statlib/HighDim/MatrixAnalysis/CStarBridge.lean:112`  _(also used by 2: trace_exp_add_log_continuousOn_posDef, cstar_log_real_matrix_le_of_exp_sub_posSemidef)_
    ★ `realToCStarMatrix_cfc` — theorem · `Statlib/HighDim/MatrixAnalysis/CStarBridge.lean:123`  _(also used by 1: realToCStarMatrix_log_of_posDef)_
        ★ `real_posSemidef_of_complexification_posSemidef` — theorem · `Statlib/HighDim/MatrixAnalysis/CStarBridge.lean:44`
      ★ `realToCStarMatrix_posSemidef_of_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/CStarBridge.lean:74`
    ★ `realToCStarMatrix_le_reflects_posSemidef` — theorem · `Statlib/HighDim/MatrixAnalysis/CStarBridge.lean:86`  _(also used by 1: real_log_matrix_le_of_exp_sub_posSemidef)_
  ★ `k3_cordes_one_third_posdef_product` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:193`
  ★ `k3_cordes_operator_norm_half_threehalves_from_one_third` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:1472`
  ★ `k3_svlog_j1_from_cordes_norm` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:1499`
  ★ `k3_inverse_head_from_j1_on_inverses` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:1592`
  ★ `k3_square_gram_eigenvalues0_comm` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:2126`
  ★ `k3_fin3_singular_values_inverse_top_tail_from_spectral_cores` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:2147`
  ★ `k3_posdef_inverse_sorted_eigenvalues_top_eq_tail_inv` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:1828`
  ★ `k3_araki_heinz_fin3_prefix_two_from_full_and_inverse_head` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:2203`
★ `k3_araki_heinz_svlog_fin3_prefix_two` — theorem · `Statlib/HighDim/MatrixAnalysis/ArakiHeinzK3.lean:2340` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ singularValues"]
  n1["★ k3_posdef_half_threehalves_product_singular_values_positive"]
  n2["▣ SVD"]
  n3["★ svd_exists"]
  n4["★ sorted_svd_exists"]
  n5["· orth_square_mul_transpose"]
  n6["· singularValues_eq_vocabulary"]
  n7["★ singular_value_properties"]
  n8["◆ F"]
  n9["· sum_injective_eq_sum_subset_perm"]
  n10["· prod_reindex_orderIsoOfFin"]
  n11["· sum_eq_subtype_injective"]
  n12["· cauchy_binet_diag"]
  n13["· matrix_eq_diagonal_of_offdiag"]
  n14["· prod_subset_le_top"]
  n15["★ ky_fan_singular_values_product"]
  n16["★ k3_araki_heinz_svlog_full_prefix_det"]
  n17["★ k3_posdef_product_inverse_power_identities"]
  n18["· matrix_cstar_norm_mul_self_le"]
  n19["· matrix_norm_star"]
  n20["· matrix_norm_sq_eq_norm_star_mul_self"]
  n21["· hermitian_norm_eq_diagonal_eigenvalues"]
  n22["· pi_real_norm_eq_sup_abs"]
  n23["· hermitian_norm_eq_sup_abs_eigenvalues"]
  n24["· matrix_norm_le_of_spectrum_eq"]
  n25["◆ realToCStarMatrix"]
  n26["★ realToCStarMatrix_nonneg_of_posSemidef"]
  n27["◆ realToCStarMatrixStarAlgHom"]
  n28["★ realToCStarMatrix_continuous"]
  n29["★ realToCStarMatrix_isSelfAdjoint_of_isHermitian"]
  n30["★ realToCStarMatrix_cfc"]
  n31["★ real_posSemidef_of_complexification_posSemidef"]
  n32["★ realToCStarMatrix_posSemidef_of_nonneg"]
  n33["★ realToCStarMatrix_le_reflects_posSemidef"]
  n34["★ k3_cordes_one_third_posdef_product"]
  n35["★ k3_cordes_operator_norm_half_threehalves_from_one_third"]
  n36["★ k3_svlog_j1_from_cordes_norm"]
  n37["★ k3_inverse_head_from_j1_on_inverses"]
  n38["★ k3_square_gram_eigenvalues0_comm"]
  n39["★ k3_fin3_singular_values_inverse_top_tail_from_spectral_cores"]
  n40["★ k3_posdef_inverse_sorted_eigenvalues_top_eq_tail_inv"]
  n41["★ k3_araki_heinz_fin3_prefix_two_from_full_and_inverse_head"]
  n42["★ k3_araki_heinz_svlog_fin3_prefix_two"]
  n1 --> n0
  n3 --> n2
  n4 --> n2
  n4 --> n0
  n4 --> n3
  n6 --> n0
  n7 --> n0
  n9 --> n8
  n11 --> n8
  n12 --> n8
  n12 --> n9
  n12 --> n10
  n12 --> n11
  n14 --> n10
  n15 --> n0
  n15 --> n4
  n15 --> n5
  n15 --> n6
  n15 --> n7
  n15 --> n12
  n15 --> n13
  n15 --> n14
  n16 --> n0
  n16 --> n15
  n20 --> n18
  n20 --> n19
  n23 --> n21
  n23 --> n22
  n24 --> n23
  n26 --> n25
  n27 --> n25
  n28 --> n25
  n29 --> n25
  n30 --> n25
  n30 --> n27
  n30 --> n28
  n30 --> n29
  n32 --> n25
  n32 --> n31
  n33 --> n25
  n33 --> n32
  n34 --> n20
  n34 --> n24
  n34 --> n19
  n34 --> n25
  n34 --> n26
  n34 --> n30
  n34 --> n33
  n34 --> n23
  n36 --> n0
  n36 --> n7
  n37 --> n0
  n39 --> n0
  n41 --> n0
  n42 --> n0
  n42 --> n1
  n42 --> n16
  n42 --> n17
  n42 --> n34
  n42 --> n35
  n42 --> n36
  n42 --> n37
  n42 --> n38
  n42 --> n39
  n42 --> n40
  n42 --> n41
  class n42 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
