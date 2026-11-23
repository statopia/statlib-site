# Proof narrative — dual_certificate_criterion

Root: **dual_certificate_criterion** (theorem) `Statlib/HighDim/MatrixCompletion/DualCertificateCriterion.lean:43` · topic `HighDim`
Closure: 55 declarations across 17 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `outerSelf` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:182`  _(also used by 4: tangent_projection_algebra, rankoneVec, tangent_rankone_vectorization, …)_
  ◆ `vec` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:171`  _(also used by 8: hilbertSchmidtVecOne, leftMulKronecker_mulVec_vec, rightMulKronecker_mulVec_vec, …)_
  ◆ `projTangent` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:142`  _(also used by 9: off_tangent_residual_operator_bound, projected_coordinate_spread_bricks, tangent_entry_incoherence, …)_
  ◆ `stdBasis` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:175`  _(also used by 8: bernoulli_mask_algebra, projected_coordinate_spread_bricks, tangent_entry_incoherence, …)_
  ◆ `vecTangentProjector` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:190`  _(also used by 3: tangent_projection_algebra, tangent_rankone_vectorization, tangent_sampling_isometry)_
  ◆ `entryMaskVec` — noncomputable def · `Statlib/HighDim/MatrixCompletion/DualCertificateCriterion.lean:24`
  ◆ `entryMask` — noncomputable def · `Statlib/HighDim/MatrixCompletion/DualCertificateCriterion.lean:17`
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 25: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, rank_one_sin_theta_vec_dist, …)_
  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 25: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, singularValues_tail_le_of_rank_add_opNorm_le, …)_
  ◆ `projTangentOrth` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:147`  _(also used by 2: off_tangent_residual_operator_bound, tangent_projection_algebra)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 3: fenchel_dual_nuclear_norm_prox, svd_sorted_exists, leftSingularVectors)_
  ◆ `nuclearNorm` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:151`  _(also used by 13: fenchel_dual_nuclear_norm_prox, proxObjective, svSoftThreshold_eq_prox_nuclearNorm, …)_
  ◆ `vecTangentProjectorOrth` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:195`
  ◆ `traceInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:18`  _(also used by 9: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  · `orth_proj_idem` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2644`
  · `orth_proj_symm` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2637`
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 34: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
  ★ `nuclearNorm_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:22`  _(also used by 6: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 41: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
  ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 10: sorted_svd_exists, rank_svSoftThreshold_le_of_tail_singularValues_le, svSoftThreshold, …)_
  ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 27: fenchel_dual_nuclear_norm_prox, von_neumann_trace_inequality, svd_rank1_decomposition, …)_
  ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 232: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 33: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 55: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 10: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
    ★ `nuclearNorm_eq_iSup_opNorm_le_one` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:1269`  _(also used by 5: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  ★ `trace_dual_nuclear_op` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2847`  _(also used by 7: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  · `matrix_mulVec_l2NormSq_eq_sum_row_dot_sq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:904`  _(also used by 5: subgaussian_sparse_quadratic_deviation_tail, subgaussian_quadratic_deviation_small_sample, subgaussian_l1_unit_l2_quadratic_rsc_tail, …)_
  ◆ `frobInner` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:201`  _(also used by 6: projected_coordinate_spread_bricks, tangent_entry_incoherence, tangent_projection_algebra, …)_
  ◆ `nuclearNormSubdifferential` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/FenchelDualNuclearNormProx.lean:15`  _(also used by 1: fenchel_dual_nuclear_norm_prox)_
    ◆ `MemTangent` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:130`  _(also used by 4: off_tangent_residual_operator_bound, tangent_entry_incoherence, tangent_projection_algebra, …)_
  · `toEuclideanLin_mul` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:938`  _(also used by 10: mem_span_cols_of_mul, proj_fix_col, col_isometry, …)_
      · `sym_idem_contraction` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1793`
    · `col_transpose_contraction` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1869`  _(also used by 1: tail_residual_le)_
    · `opNorm_eq_l2` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2561`  _(also used by 6: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, opNorm_transpose, …)_
  · `opNorm_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2551`  _(also used by 7: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, column_alpha_bound, …)_
  · `opNorm_transpose_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2575`  _(also used by 3: fenchel_dual_nuclear_norm_prox, column_alpha_bound, rank1_top_singular_vector_recovery)_
    ★ `nuclearNorm_add_le` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:171`  _(also used by 3: fenchel_dual_nuclear_norm_prox, approximate_nuclear_tail_cone_of_minimality, matrix_rip_recovery_bound)_
    · `nuclearNorm_neg` — lemma · `Statlib/HighDim/MatrixRecovery/MatrixRipRecoveryBound.lean:81`  _(also used by 2: approximate_nuclear_tail_cone_of_minimality, matrix_rip_recovery_bound)_
      ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 49: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
      ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 225: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
      ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 28: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
      · `sparse_l1Norm_of_euclidean_le_sqrt_s_mul_norm` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:819`  _(also used by 2: sparse_euclidean_cover_to_l1_cover, normalized_sparse_euclidean_cover_to_unit_l1_cover)_
    · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 7: covering_number_sparse_ball, log_covering_number_sparse, extendByEquiv_norm, …)_
      · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 11: ky_fan_singular_values_product, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
      ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: balanced_factor_gram_error_le, low_rank_frobenius_error_decomposition, singularValues_sq_sub_le_frobeniusNorm_sq, …)_
    ★ `nuclear_norm_le_sqrt_rank_mul_frobenius` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormLeSqrtRank.lean:14`  _(also used by 4: nuclearNorm_le_sqrt_two_mul_rank_mul_frobenius_of_rank_le, rank_constrained_denoising_frobenius_bound_s2, rank_constrained_denoising_frobenius_bound_s3, …)_
    ◆ `colOf` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:927`  _(also used by 27: frobSq_mul_col, toEuclideanLin_eq_sum_col_smul, mem_span_cols_of_mul, …)_
    · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 26: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_vector_coord, …)_
    · `toEuclideanLin_col` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:1970`  _(also used by 3: svd_A_apply_Vcol, svd_At_apply_Ucol, gram_left_eigen)_
  · `orth_proj_contraction` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2666`  _(also used by 2: column_alpha_bound, off_tangent_residual_operator_bound)_
  ★ `nuclear_subgradient_compact` — theorem · `Statlib/HighDim/MatrixCompletion/NuclearSubgradientCompact.lean:35`
  · `opNorm_nonneg` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2569`  _(also used by 9: column_alpha_bound, wedin_sin_theta, off_tangent_residual_operator_bound, …)_
  ★ `nuclearNorm_eq_svd_singularValue_sum` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2989`  _(also used by 2: caiZhang_quadratic_polarization, matrix_rip_recovery_bound)_
★ `dual_certificate_criterion` — theorem · `Statlib/HighDim/MatrixCompletion/DualCertificateCriterion.lean:43` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ outerSelf"]
  n1["◆ vec"]
  n2["◆ projTangent"]
  n3["◆ stdBasis"]
  n4["◆ vecTangentProjector"]
  n5["◆ entryMaskVec"]
  n6["◆ entryMask"]
  n7["◆ frobeniusNorm"]
  n8["◆ opNorm"]
  n9["◆ projTangentOrth"]
  n10["◆ singularValues"]
  n11["◆ nuclearNorm"]
  n12["◆ vecTangentProjectorOrth"]
  n13["◆ traceInner"]
  n14["· orth_proj_idem"]
  n15["· orth_proj_symm"]
  n16["◆ singularValues"]
  n17["★ nuclearNorm_nonneg"]
  n18["▣ SVD"]
  n19["★ svd_exists"]
  n20["◆ singularValue"]
  n21["◆ l2NormSq"]
  n22["· euclidean_norm_sq"]
  n23["◆ F"]
  n24["★ svd_singular_values_unique"]
  n25["★ nuclearNorm_eq_iSup_opNorm_le_one"]
  n26["★ trace_dual_nuclear_op"]
  n27["· matrix_mulVec_l2NormSq_eq_sum_row_dot_sq"]
  n28["◆ frobInner"]
  n29["◆ nuclearNormSubdifferential"]
  n30["◆ MemTangent"]
  n31["· toEuclideanLin_mul"]
  n32["· sym_idem_contraction"]
  n33["· col_transpose_contraction"]
  n34["· opNorm_eq_l2"]
  n35["· opNorm_vec_le"]
  n36["· opNorm_transpose_vec_le"]
  n37["★ nuclearNorm_add_le"]
  n38["· nuclearNorm_neg"]
  n39["◆ IsSparse"]
  n40["◆ l1Norm"]
  n41["◆ toEuclidean"]
  n42["· sparse_l1Norm_of_euclidean_le_sqrt_s_mul_norm"]
  n43["· euclidean_norm_eq"]
  n44["· singularValues_eq_vocabulary"]
  n45["★ frobenius_norm_svd_relation"]
  n46["★ nuclear_norm_le_sqrt_rank_mul_frobenius"]
  n47["◆ colOf"]
  n48["· inner_eq_sum"]
  n49["· toEuclideanLin_col"]
  n50["· orth_proj_contraction"]
  n51["★ nuclear_subgradient_compact"]
  n52["· opNorm_nonneg"]
  n53["★ nuclearNorm_eq_svd_singularValue_sum"]
  n54["★ dual_certificate_criterion"]
  n4 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  n9 --> n2
  n11 --> n10
  n12 --> n4
  n17 --> n11
  n17 --> n16
  n19 --> n18
  n22 --> n21
  n24 --> n18
  n25 --> n11
  n25 --> n8
  n25 --> n13
  n25 --> n18
  n25 --> n19
  n25 --> n20
  n25 --> n22
  n25 --> n21
  n25 --> n23
  n25 --> n16
  n25 --> n24
  n25 --> n17
  n26 --> n13
  n26 --> n11
  n26 --> n8
  n26 --> n25
  n27 --> n21
  n29 --> n11
  n29 --> n13
  n32 --> n31
  n33 --> n32
  n33 --> n31
  n34 --> n8
  n35 --> n8
  n36 --> n8
  n36 --> n34
  n36 --> n35
  n37 --> n11
  n37 --> n13
  n37 --> n8
  n37 --> n19
  n37 --> n20
  n37 --> n23
  n37 --> n16
  n37 --> n18
  n38 --> n11
  n38 --> n16
  n42 --> n39
  n42 --> n40
  n42 --> n21
  n42 --> n22
  n43 --> n21
  n43 --> n22
  n44 --> n16
  n45 --> n16
  n46 --> n11
  n46 --> n7
  n46 --> n39
  n46 --> n16
  n46 --> n40
  n46 --> n21
  n46 --> n41
  n46 --> n42
  n46 --> n43
  n46 --> n44
  n46 --> n45
  n49 --> n47
  n50 --> n32
  n50 --> n15
  n50 --> n14
  n51 --> n28
  n51 --> n11
  n51 --> n29
  n51 --> n8
  n51 --> n7
  n51 --> n2
  n51 --> n9
  n51 --> n30
  n51 --> n13
  n51 --> n33
  n51 --> n36
  n51 --> n31
  n51 --> n26
  n51 --> n17
  n51 --> n25
  n51 --> n34
  n51 --> n37
  n51 --> n38
  n51 --> n21
  n51 --> n46
  n51 --> n43
  n51 --> n47
  n51 --> n48
  n51 --> n49
  n51 --> n35
  n51 --> n50
  n51 --> n23
  n52 --> n8
  n53 --> n11
  n53 --> n19
  n53 --> n20
  n53 --> n23
  n53 --> n16
  n54 --> n4
  n54 --> n5
  n54 --> n6
  n54 --> n7
  n54 --> n2
  n54 --> n8
  n54 --> n9
  n54 --> n11
  n54 --> n1
  n54 --> n12
  n54 --> n3
  n54 --> n0
  n54 --> n13
  n54 --> n14
  n54 --> n15
  n54 --> n17
  n54 --> n26
  n54 --> n21
  n54 --> n22
  n54 --> n27
  n54 --> n51
  n54 --> n29
  n54 --> n28
  n54 --> n19
  n54 --> n50
  n54 --> n31
  n54 --> n35
  n54 --> n36
  n54 --> n52
  n54 --> n18
  n54 --> n53
  n54 --> n24
  n54 --> n20
  class n54 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
