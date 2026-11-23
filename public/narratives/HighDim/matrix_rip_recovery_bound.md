# Proof narrative — matrix_rip_recovery_bound

Root: **matrix_rip_recovery_bound** (theorem) `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:4599` · topic `HighDim`
Closure: 45 declarations across 16 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 24: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, rank_one_sin_theta_vec_dist, …)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 2: fenchel_dual_nuclear_norm_prox, leftSingularVectors)_
  ◆ `nuclearNorm` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:151`  _(also used by 12: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, trace_dual_nuclear_op, …)_
    · `ground_truth_feasible_of_observation` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:24`
  · `nuclear_min_le_ground_truth_of_observation` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:33`
  · `measurement_residual_norm_bound_of_observation` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:43`
  · `measurement_residual_sq_bound_of_observation` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:62`
  ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 31: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
  ★ `nuclearNorm_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:22`  _(also used by 6: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  · `nuclearNorm_neg` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:81`  _(also used by 1: nuclear_subgradient_compact)_
  ◆ `traceInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:18`  _(also used by 11: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, trace_dual_nuclear_op, …)_
  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 30: fenchel_dual_nuclear_norm_prox, trace_dual_nuclear_op, rectangular_singularValues_weyl_upper, …)_
  ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 38: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
  ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 8: sorted_svd_exists, rank_svSoftThreshold_le_of_tail_singularValues_le, svSoftThreshold, …)_
  ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 25: fenchel_dual_nuclear_norm_prox, von_neumann_trace_inequality, diagBlock, …)_
  ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 55: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  ★ `nuclearNorm_add_le` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:171`  _(also used by 2: fenchel_dual_nuclear_norm_prox, nuclear_subgradient_compact)_
  · `approximate_nuclear_tail_cone_of_minimality` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:92`
      ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 49: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
      ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 225: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
    ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 234: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 28: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
  · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 33: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      · `sparse_l1Norm_of_euclidean_le_sqrt_s_mul_norm` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:819`  _(also used by 2: sparse_euclidean_cover_to_l1_cover, normalized_sparse_euclidean_cover_to_unit_l1_cover)_
      · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 8: covering_number_sparse_ball, log_covering_number_sparse, extendByEquiv_norm, …)_
      · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 11: ky_fan_singular_values_product, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
      ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: balanced_factor_gram_error_le, low_rank_frobenius_error_decomposition, singularValues_sq_sub_le_frobeniusNorm_sq, …)_
    ★ `nuclear_norm_le_sqrt_rank_mul_frobenius` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormLeSqrtRank.lean:14`  _(also used by 4: nuclear_subgradient_compact, rank_constrained_denoising_frobenius_bound_s2, rank_constrained_denoising_frobenius_bound_s3, …)_
  · `nuclearNorm_le_sqrt_two_mul_rank_mul_frobenius_of_rank_le` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:136`
  ★ `nuclearNorm_eq_svd_singularValue_sum` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2989`  _(also used by 1: dual_certificate_criterion)_
  ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 9: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
  ★ `nuclearNorm_eq_iSup_opNorm_le_one` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:1269`  _(also used by 6: fenchel_dual_nuclear_norm_prox, trace_dual_nuclear_op, svSoftThreshold_eq_prox_nuclearNorm, …)_
  · `matrix_mulVec_l2NormSq_eq_sum_row_dot_sq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:904`  _(also used by 5: subgaussian_sparse_quadratic_deviation_tail, subgaussian_quadratic_deviation_small_sample, subgaussian_l1_unit_l2_quadratic_rsc_tail, …)_
  · `toEuclideanLin_mul` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:938`  _(also used by 13: mem_span_cols_of_mul, proj_fix_col, sym_idem_contraction, …)_
  ◆ `colOf` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:927`  _(also used by 27: frobSq_mul_col, toEuclideanLin_eq_sum_col_smul, mem_span_cols_of_mul, …)_
  · `colOf_eq_toEuclideanLin_single` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1162`  _(also used by 1: proj_fix_col)_
  · `opNorm_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2551`  _(also used by 9: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, opNorm_transpose_vec_le, …)_
  · `col_norm_sq` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:932`  _(also used by 4: fenchel_dual_nuclear_norm_prox, frobSq_mul_col, diagBlock_norm_le, …)_
  ◆ `frobeniusNormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:105`  _(also used by 61: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, diag_sq_sum_le_frobeniusNormSq, …)_
    ★ `svd_sorted_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SvdSortedExists.lean:13`  _(also used by 5: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, rank_svSoftThreshold_le_of_tail_singularValues_le, …)_
    · `svd_rank1_decomposition` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1428`  _(also used by 1: A_block_decomp)_
    · `singularValues_antitone` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2349`  _(also used by 5: singularValues_strict_gt_tail, sigma_gap_col, column_alpha_j, …)_
    · `frobeniusNormSq_nonneg` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:402`  _(also used by 5: decoupledOffDiagQuadForm_const_right_abs_tail_real_frobenius, decoupledOffDiagQuadForm_prod_tail_le_markov_plus_good_ofReal, hanson_high_frobenius_pos, …)_
  · `caiZhang_quadratic_polarization` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:205`
★ `matrix_rip_recovery_bound` — theorem · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:4599` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ frobeniusNorm"]
  n1["◆ singularValues"]
  n2["◆ nuclearNorm"]
  n3["· ground_truth_feasible_of_observation"]
  n4["· nuclear_min_le_ground_truth_of_observation"]
  n5["· measurement_residual_norm_bound_of_observation"]
  n6["· measurement_residual_sq_bound_of_observation"]
  n7["◆ singularValues"]
  n8["★ nuclearNorm_nonneg"]
  n9["· nuclearNorm_neg"]
  n10["◆ traceInner"]
  n11["◆ opNorm"]
  n12["▣ SVD"]
  n13["★ svd_exists"]
  n14["◆ singularValue"]
  n15["◆ F"]
  n16["★ nuclearNorm_add_le"]
  n17["· approximate_nuclear_tail_cone_of_minimality"]
  n18["◆ IsSparse"]
  n19["◆ l1Norm"]
  n20["◆ l2NormSq"]
  n21["◆ toEuclidean"]
  n22["· euclidean_norm_sq"]
  n23["· sparse_l1Norm_of_euclidean_le_sqrt_s_mul_norm"]
  n24["· euclidean_norm_eq"]
  n25["· singularValues_eq_vocabulary"]
  n26["★ frobenius_norm_svd_relation"]
  n27["★ nuclear_norm_le_sqrt_rank_mul_frobenius"]
  n28["· nuclearNorm_le_sqrt_two_mul_rank_mul_frobenius_of_rank_le"]
  n29["★ nuclearNorm_eq_svd_singularValue_sum"]
  n30["★ svd_singular_values_unique"]
  n31["★ nuclearNorm_eq_iSup_opNorm_le_one"]
  n32["· matrix_mulVec_l2NormSq_eq_sum_row_dot_sq"]
  n33["· toEuclideanLin_mul"]
  n34["◆ colOf"]
  n35["· colOf_eq_toEuclideanLin_single"]
  n36["· opNorm_vec_le"]
  n37["· col_norm_sq"]
  n38["◆ frobeniusNormSq"]
  n39["★ svd_sorted_exists"]
  n40["· svd_rank1_decomposition"]
  n41["· singularValues_antitone"]
  n42["· frobeniusNormSq_nonneg"]
  n43["· caiZhang_quadratic_polarization"]
  n44["★ matrix_rip_recovery_bound"]
  n2 --> n1
  n4 --> n2
  n4 --> n3
  n6 --> n5
  n8 --> n2
  n8 --> n7
  n9 --> n2
  n9 --> n7
  n13 --> n12
  n16 --> n2
  n16 --> n10
  n16 --> n11
  n16 --> n13
  n16 --> n14
  n16 --> n15
  n16 --> n7
  n16 --> n12
  n17 --> n2
  n17 --> n16
  n17 --> n9
  n22 --> n20
  n23 --> n18
  n23 --> n19
  n23 --> n20
  n23 --> n22
  n24 --> n20
  n24 --> n22
  n25 --> n7
  n26 --> n7
  n27 --> n2
  n27 --> n0
  n27 --> n18
  n27 --> n7
  n27 --> n19
  n27 --> n20
  n27 --> n21
  n27 --> n23
  n27 --> n24
  n27 --> n25
  n27 --> n26
  n28 --> n2
  n28 --> n0
  n28 --> n27
  n29 --> n2
  n29 --> n13
  n29 --> n14
  n29 --> n15
  n29 --> n7
  n30 --> n12
  n31 --> n2
  n31 --> n11
  n31 --> n10
  n31 --> n12
  n31 --> n13
  n31 --> n14
  n31 --> n22
  n31 --> n20
  n31 --> n15
  n31 --> n7
  n31 --> n30
  n31 --> n8
  n32 --> n20
  n35 --> n34
  n36 --> n11
  n39 --> n12
  n39 --> n1
  n39 --> n13
  n40 --> n12
  n40 --> n14
  n41 --> n7
  n42 --> n38
  n43 --> n0
  n43 --> n2
  n43 --> n12
  n43 --> n14
  n43 --> n7
  n43 --> n39
  n43 --> n40
  n43 --> n41
  n43 --> n13
  n43 --> n29
  n43 --> n30
  n43 --> n38
  n43 --> n42
  n43 --> n10
  n43 --> n8
  n44 --> n0
  n44 --> n2
  n44 --> n4
  n44 --> n5
  n44 --> n6
  n44 --> n8
  n44 --> n9
  n44 --> n16
  n44 --> n12
  n44 --> n13
  n44 --> n17
  n44 --> n28
  n44 --> n7
  n44 --> n29
  n44 --> n10
  n44 --> n31
  n44 --> n11
  n44 --> n22
  n44 --> n32
  n44 --> n33
  n44 --> n15
  n44 --> n34
  n44 --> n35
  n44 --> n36
  n44 --> n37
  n44 --> n38
  n44 --> n14
  n44 --> n30
  n44 --> n43
  class n44 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
