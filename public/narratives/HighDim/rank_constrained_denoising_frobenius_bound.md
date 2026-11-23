# Proof narrative — rank_constrained_denoising_frobenius_bound

Root: **rank_constrained_denoising_frobenius_bound** (theorem) `Statlib/HighDim/MatrixRecovery/RankConstrainedDenoising.lean:2198` · topic `HighDim`
Closure: 36 declarations across 15 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 24: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, rank_one_sin_theta_vec_dist, …)_
    ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 28: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, rectangular_singularValues_weyl_upper, …)_
        ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
        ★ `covering_number_euclidean_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:48`  _(also used by 2: covering_number_sparse_ball, empirical_process_nuclear_norm_bound)_
      ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 233: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 32: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      ★ `operator_norm_subgaussian_matrix` — theorem · `Statlib/HighDim/Concentration/OperatorNormSubgaussian.lean:26`  _(also used by 1: rank_constrained_denoising_frobenius_bound_s1)_
          · `norm_normalized_sub_le_two_mul` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:911`  _(also used by 1: exists_l1_l2_shell_sparse_unit_net)_
        · `finset_cover_to_unit_l2_euclidean_cover` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:946`
      · `covering_number_ball_to_unit_l2_euclidean_cover` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:1016`  _(also used by 1: indexed_covering_number_ball_to_l1_shell_cover_exists)_
    · `opNorm_nonneg` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2569`  _(also used by 7: column_alpha_bound, wedin_sin_theta, dual_certificate_criterion, …)_
    ★ `rank_constrained_denoising_frobenius_bound_s1K` — theorem · `Statlib/HighDim/MatrixRecovery/RankConstrainedDenoising.lean:268`
    ◆ `traceInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:18`  _(also used by 11: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, …)_
      ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 3: fenchel_dual_nuclear_norm_prox, svd_sorted_exists, leftSingularVectors)_
    ◆ `nuclearNorm` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:151`  _(also used by 17: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, …)_
        ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 43: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
        ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 13: sorted_svd_exists, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
        ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
      ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 37: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
        ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 11: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
        ★ `nuclearNorm_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:22`  _(also used by 8: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
      ★ `nuclearNorm_eq_iSup_opNorm_le_one` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:1269`  _(also used by 6: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
    ★ `trace_dual_nuclear_op` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2847`  _(also used by 7: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
      ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 49: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
      ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 225: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
      ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 28: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
      · `sparse_l1Norm_of_euclidean_le_sqrt_s_mul_norm` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:819`  _(also used by 2: sparse_euclidean_cover_to_l1_cover, normalized_sparse_euclidean_cover_to_unit_l1_cover)_
      · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 8: covering_number_sparse_ball, log_covering_number_sparse, extendByEquiv_norm, …)_
      · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 11: ky_fan_singular_values_product, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
      ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: balanced_factor_gram_error_le, low_rank_frobenius_error_decomposition, singularValues_sq_sub_le_frobeniusNorm_sq, …)_
    ★ `nuclear_norm_le_sqrt_rank_mul_frobenius` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormLeSqrtRank.lean:14`  _(also used by 3: nuclear_subgradient_compact, nuclearNorm_le_sqrt_two_mul_rank_mul_frobenius_of_rank_le, soft_threshold_denoising_guarantee)_
      ◆ `frobeniusNormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:105`  _(also used by 62: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, diag_sq_sum_le_frobeniusNormSq, …)_
      · `frobeniusNormSq_nonneg` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:402`  _(also used by 5: decoupledOffDiagQuadForm_const_right_abs_tail_real_frobenius, decoupledOffDiagQuadForm_prod_tail_le_markov_plus_good_ofReal, hanson_high_frobenius_pos, …)_
    ★ `rank_constrained_denoising_frobenius_bound_s2` — theorem · `Statlib/HighDim/MatrixRecovery/RankConstrainedDenoising.lean:57`
  ★ `rank_constrained_denoising_frobenius_bound_s3` — theorem · `Statlib/HighDim/MatrixRecovery/RankConstrainedDenoising.lean:1028`
★ `rank_constrained_denoising_frobenius_bound` — theorem · `Statlib/HighDim/MatrixRecovery/RankConstrainedDenoising.lean:2198` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ frobeniusNorm"]
  n1["◆ opNorm"]
  n2["◆ F"]
  n3["★ covering_number_euclidean_ball"]
  n4["◆ l2NormSq"]
  n5["· euclidean_norm_sq"]
  n6["★ operator_norm_subgaussian_matrix"]
  n7["· norm_normalized_sub_le_two_mul"]
  n8["· finset_cover_to_unit_l2_euclidean_cover"]
  n9["· covering_number_ball_to_unit_l2_euclidean_cover"]
  n10["· opNorm_nonneg"]
  n11["★ rank_constrained_denoising_frobenius_bound_s1K"]
  n12["◆ traceInner"]
  n13["◆ singularValues"]
  n14["◆ nuclearNorm"]
  n15["▣ SVD"]
  n16["★ svd_exists"]
  n17["◆ singularValue"]
  n18["◆ singularValues"]
  n19["★ svd_singular_values_unique"]
  n20["★ nuclearNorm_nonneg"]
  n21["★ nuclearNorm_eq_iSup_opNorm_le_one"]
  n22["★ trace_dual_nuclear_op"]
  n23["◆ IsSparse"]
  n24["◆ l1Norm"]
  n25["◆ toEuclidean"]
  n26["· sparse_l1Norm_of_euclidean_le_sqrt_s_mul_norm"]
  n27["· euclidean_norm_eq"]
  n28["· singularValues_eq_vocabulary"]
  n29["★ frobenius_norm_svd_relation"]
  n30["★ nuclear_norm_le_sqrt_rank_mul_frobenius"]
  n31["◆ frobeniusNormSq"]
  n32["· frobeniusNormSq_nonneg"]
  n33["★ rank_constrained_denoising_frobenius_bound_s2"]
  n34["★ rank_constrained_denoising_frobenius_bound_s3"]
  n35["★ rank_constrained_denoising_frobenius_bound"]
  n3 --> n2
  n5 --> n4
  n6 --> n3
  n6 --> n5
  n6 --> n4
  n8 --> n7
  n9 --> n3
  n9 --> n8
  n10 --> n1
  n11 --> n1
  n11 --> n6
  n11 --> n9
  n11 --> n5
  n11 --> n4
  n11 --> n10
  n14 --> n13
  n16 --> n15
  n19 --> n15
  n20 --> n14
  n20 --> n18
  n21 --> n14
  n21 --> n1
  n21 --> n12
  n21 --> n15
  n21 --> n16
  n21 --> n17
  n21 --> n5
  n21 --> n4
  n21 --> n2
  n21 --> n18
  n21 --> n19
  n21 --> n20
  n22 --> n12
  n22 --> n14
  n22 --> n1
  n22 --> n21
  n26 --> n23
  n26 --> n24
  n26 --> n4
  n26 --> n5
  n27 --> n4
  n27 --> n5
  n28 --> n18
  n29 --> n18
  n30 --> n14
  n30 --> n0
  n30 --> n23
  n30 --> n18
  n30 --> n24
  n30 --> n4
  n30 --> n25
  n30 --> n26
  n30 --> n27
  n30 --> n28
  n30 --> n29
  n32 --> n31
  n33 --> n0
  n33 --> n1
  n33 --> n12
  n33 --> n31
  n33 --> n32
  n33 --> n14
  n33 --> n22
  n33 --> n30
  n33 --> n10
  n34 --> n0
  n34 --> n11
  n34 --> n1
  n34 --> n12
  n34 --> n14
  n34 --> n22
  n34 --> n30
  n34 --> n10
  n34 --> n33
  n35 --> n0
  n35 --> n34
  class n35 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
