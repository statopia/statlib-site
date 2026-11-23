# Proof narrative — rank_r_spectral_initialization

Root: **rank_r_spectral_initialization** (theorem) `Statlib/HighDim/MatrixRecovery/SpectralInitialization.lean:22` · topic `HighDim`
Closure: 55 declarations across 9 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 30: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
  ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 36: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
  ◆ `IsTopRLeftSingularSubspace` — def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:28`  _(also used by 1: wedin_sin_theta)_
  ◆ `IsTopRRightSingularSubspace` — def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:38`  _(also used by 1: wedin_sin_theta)_
  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 29: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 26: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ★ `singular_value_properties` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:39`  _(also used by 11: k3_svlog_j1_from_cordes_norm, ky_fan_singular_values_product, sv_diag_singularValues, …)_
  · `col_norm_sq` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:932`  _(also used by 2: fenchel_dual_nuclear_norm_prox, matrix_rip_recovery_bound)_
  · `opNorm_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2551`  _(also used by 9: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, opNorm_transpose_vec_le, …)_
  ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 28: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
  · `toEuclideanLin_mul` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:938`  _(also used by 11: mem_span_cols_of_mul, proj_fix_col, sym_idem_contraction, …)_
  · `sin_theta_scalar` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1524`  _(also used by 1: column_alpha_bound)_
  · `opNorm_nonneg` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2569`  _(also used by 9: column_alpha_bound, wedin_sin_theta, dual_certificate_criterion, …)_
  ◆ `frobeniusNormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:105`  _(also used by 56: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, diag_sq_sum_le_frobeniusNormSq, …)_
  ◆ `colOf` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:927`  _(also used by 26: toEuclideanLin_eq_sum_col_smul, mem_span_cols_of_mul, colOf_orthonormal, …)_
    · `frobSq_mul_col` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:944`  _(also used by 1: davis_kahan_subspace_sharp)_
      · `frobSq_eq_trace` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:766`
      · `proj_symm_sub` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:796`
      · `proj_idem` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:773`
      · `trace_proj_eq` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:822`
      · `trace_proj_cross` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:806`
  · `frobSq_proj_diff` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:879`  _(also used by 1: davis_kahan_subspace_sharp)_
      · `proj_idem_sub` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:781`
      · `proj_symm_sub_one` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:800`
      · `trace_orth_comp` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:834`
    · `frobSq_orth_comp` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:851`  _(also used by 1: davis_kahan_subspace_sharp)_
  · `proj_diff_frob_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2891`  _(also used by 1: wedin_sin_theta)_
  ◆ `svd_transpose` — def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2617`
  ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 21: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
  · `svd_transpose_singularValue` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2857`
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 3: fenchel_dual_nuclear_norm_prox, leftSingularVectors, nuclearNorm)_
    ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 13: sorted_svd_exists, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
  ★ `svd_sorted_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SvdSortedExists.lean:13`  _(also used by 5: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, rank_svSoftThreshold_le_of_tail_singularValues_le, …)_
  ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 11: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
  · `singularValues_antitone` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2349`  _(also used by 5: singularValues_strict_gt_tail, sigma_gap_col, column_alpha_j, …)_
  · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 11: ky_fan_singular_values_product, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
    · `opNorm_eq_l2` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2561`  _(also used by 7: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, opNorm_transpose_vec_le, …)_
  · `opNorm_transpose` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2848`  _(also used by 3: rectangular_singularValues_weyl_upper, column_beta_bound, soft_threshold_denoising_guarantee)_
  ◆ `rightSingularVector` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:71`  _(also used by 1: rightSingularSubspace)_
  ◆ `topCols` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1555`  _(also used by 7: cross_top_transpose_tail_right, cross_top_transpose_tail_left, pairing_vec, …)_
  ◆ `tailCols` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1558`  _(also used by 4: cross_top_transpose_tail_right, cross_top_transpose_tail_left, column_alpha_j, …)_
  ◆ `diagBlock` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1670`
        · `svd_rank1_decomposition` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1428`  _(also used by 1: caiZhang_quadratic_polarization)_
        · `sum_univ_r_plus_q` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1630`
        · `block1_entry` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1677`
        · `block2_entry` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1711`
  · `A_block_decomp` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1744`
      · `topCols_orth` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1564`  _(also used by 2: column_alpha_j, column_beta_j)_
      · `top_transpose_tail` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1607`
      · `col_isometry` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1838`
      · `tailCols_orth` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1585`  _(also used by 2: column_alpha_j, column_beta_j)_
      · `diagBlock_norm_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2386`
    · `residual_vec_bound` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2436`  _(also used by 2: column_alpha_j, column_beta_j)_
  · `residual_vec_bound_transpose` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2943`  _(also used by 2: column_alpha_j, column_beta_j)_
★ `rank_r_spectral_initialization` — theorem · `Statlib/HighDim/MatrixRecovery/SpectralInitialization.lean:22` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ SVD"]
  n1["◆ singularValues"]
  n2["◆ IsTopRLeftSingularSubspace"]
  n3["◆ IsTopRRightSingularSubspace"]
  n4["◆ opNorm"]
  n5["◆ frobeniusNorm"]
  n6["★ singular_value_properties"]
  n7["· col_norm_sq"]
  n8["· opNorm_vec_le"]
  n9["◆ toEuclidean"]
  n10["· toEuclideanLin_mul"]
  n11["· sin_theta_scalar"]
  n12["· opNorm_nonneg"]
  n13["◆ frobeniusNormSq"]
  n14["◆ colOf"]
  n15["· frobSq_mul_col"]
  n16["· frobSq_eq_trace"]
  n17["· proj_symm_sub"]
  n18["· proj_idem"]
  n19["· trace_proj_eq"]
  n20["· trace_proj_cross"]
  n21["· frobSq_proj_diff"]
  n22["· proj_idem_sub"]
  n23["· proj_symm_sub_one"]
  n24["· trace_orth_comp"]
  n25["· frobSq_orth_comp"]
  n26["· proj_diff_frob_le"]
  n27["◆ svd_transpose"]
  n28["◆ singularValue"]
  n29["· svd_transpose_singularValue"]
  n30["◆ singularValues"]
  n31["★ svd_exists"]
  n32["★ svd_sorted_exists"]
  n33["★ svd_singular_values_unique"]
  n34["· singularValues_antitone"]
  n35["· singularValues_eq_vocabulary"]
  n36["· opNorm_eq_l2"]
  n37["· opNorm_transpose"]
  n38["◆ rightSingularVector"]
  n39["◆ topCols"]
  n40["◆ tailCols"]
  n41["◆ diagBlock"]
  n42["· svd_rank1_decomposition"]
  n43["· sum_univ_r_plus_q"]
  n44["· block1_entry"]
  n45["· block2_entry"]
  n46["· A_block_decomp"]
  n47["· topCols_orth"]
  n48["· top_transpose_tail"]
  n49["· col_isometry"]
  n50["· tailCols_orth"]
  n51["· diagBlock_norm_le"]
  n52["· residual_vec_bound"]
  n53["· residual_vec_bound_transpose"]
  n54["★ rank_r_spectral_initialization"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n1
  n6 --> n1
  n8 --> n4
  n12 --> n4
  n15 --> n13
  n15 --> n14
  n15 --> n7
  n16 --> n13
  n20 --> n13
  n20 --> n16
  n21 --> n13
  n21 --> n16
  n21 --> n17
  n21 --> n18
  n21 --> n19
  n21 --> n20
  n22 --> n18
  n24 --> n13
  n24 --> n19
  n24 --> n20
  n25 --> n13
  n25 --> n22
  n25 --> n16
  n25 --> n23
  n25 --> n24
  n26 --> n14
  n26 --> n5
  n26 --> n13
  n26 --> n15
  n26 --> n21
  n26 --> n25
  n27 --> n0
  n29 --> n0
  n29 --> n27
  n29 --> n28
  n31 --> n0
  n32 --> n0
  n32 --> n30
  n32 --> n31
  n33 --> n0
  n34 --> n1
  n35 --> n1
  n36 --> n4
  n37 --> n4
  n37 --> n36
  n41 --> n0
  n41 --> n28
  n42 --> n0
  n42 --> n28
  n44 --> n0
  n44 --> n39
  n44 --> n41
  n44 --> n28
  n45 --> n0
  n45 --> n40
  n45 --> n41
  n45 --> n28
  n46 --> n0
  n46 --> n39
  n46 --> n41
  n46 --> n40
  n46 --> n42
  n46 --> n43
  n46 --> n28
  n46 --> n44
  n46 --> n45
  n47 --> n39
  n48 --> n39
  n48 --> n40
  n49 --> n10
  n50 --> n40
  n51 --> n0
  n51 --> n28
  n51 --> n41
  n51 --> n7
  n52 --> n0
  n52 --> n28
  n52 --> n39
  n52 --> n40
  n52 --> n41
  n52 --> n46
  n52 --> n47
  n52 --> n48
  n52 --> n10
  n52 --> n49
  n52 --> n50
  n52 --> n51
  n53 --> n0
  n53 --> n28
  n53 --> n39
  n53 --> n40
  n53 --> n27
  n53 --> n29
  n53 --> n52
  n54 --> n2
  n54 --> n3
  n54 --> n1
  n54 --> n4
  n54 --> n5
  n54 --> n6
  n54 --> n7
  n54 --> n8
  n54 --> n9
  n54 --> n10
  n54 --> n11
  n54 --> n12
  n54 --> n13
  n54 --> n14
  n54 --> n26
  n54 --> n21
  n54 --> n27
  n54 --> n28
  n54 --> n29
  n54 --> n32
  n54 --> n33
  n54 --> n34
  n54 --> n35
  n54 --> n0
  n54 --> n37
  n54 --> n38
  n54 --> n39
  n54 --> n40
  n54 --> n53
  n54 --> n41
  n54 --> n46
  class n54 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
