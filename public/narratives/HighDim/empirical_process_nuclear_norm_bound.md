# Proof narrative — empirical_process_nuclear_norm_bound

Root: **empirical_process_nuclear_norm_bound** (theorem) `Statlib/HighDim/MatrixRecovery/EmpiricalProcessNuclearNormBound.lean:24` · topic `HighDim`
Closure: 20 declarations across 11 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 3: fenchel_dual_nuclear_norm_prox, svd_sorted_exists, leftSingularVectors)_
  ◆ `nuclearNorm` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:151`  _(also used by 19: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 27: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 31: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, rectangular_singularValues_weyl_upper, …)_
  ◆ `traceInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:18`  _(also used by 12: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, …)_
      ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 43: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
      ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 13: sorted_svd_exists, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
      ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
  ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 236: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 35: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
      ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 40: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
      ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 11: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
      ★ `nuclearNorm_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:22`  _(also used by 8: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  ★ `nuclearNorm_eq_iSup_opNorm_le_one` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:1269`  _(also used by 5: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  ★ `trace_dual_nuclear_op` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2847`  _(also used by 8: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  · `subgaussian_mgf_eq_of_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_mgf_eq_of_gaussian.lean:8`  _(also used by 3: gaussianMax_standardized_expectation_bound, max_expectation_le_sqrt_two_log_of_marginalStandard, gaussianVector_max_deviation_le_exp)_
  ★ `covering_number_euclidean_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:48`  _(also used by 3: operator_norm_subgaussian_matrix, covering_number_sparse_ball, covering_number_ball_to_unit_l2_euclidean_cover)_
  · `matrix_mulVec_l2NormSq_eq_sum_row_dot_sq` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:904`  _(also used by 5: subgaussian_sparse_quadratic_deviation_tail, subgaussian_quadratic_deviation_small_sample, subgaussian_l1_unit_l2_quadratic_rsc_tail, …)_
★ `empirical_process_nuclear_norm_bound` — theorem · `Statlib/HighDim/MatrixRecovery/EmpiricalProcessNuclearNormBound.lean:24` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ singularValues"]
  n1["◆ nuclearNorm"]
  n2["◆ frobeniusNorm"]
  n3["◆ opNorm"]
  n4["◆ traceInner"]
  n5["▣ SVD"]
  n6["★ svd_exists"]
  n7["◆ singularValue"]
  n8["◆ l2NormSq"]
  n9["· euclidean_norm_sq"]
  n10["◆ F"]
  n11["◆ singularValues"]
  n12["★ svd_singular_values_unique"]
  n13["★ nuclearNorm_nonneg"]
  n14["★ nuclearNorm_eq_iSup_opNorm_le_one"]
  n15["★ trace_dual_nuclear_op"]
  n16["· subgaussian_mgf_eq_of_gaussian"]
  n17["★ covering_number_euclidean_ball"]
  n18["· matrix_mulVec_l2NormSq_eq_sum_row_dot_sq"]
  n19["★ empirical_process_nuclear_norm_bound"]
  n1 --> n0
  n6 --> n5
  n9 --> n8
  n12 --> n5
  n13 --> n1
  n13 --> n11
  n14 --> n1
  n14 --> n3
  n14 --> n4
  n14 --> n5
  n14 --> n6
  n14 --> n7
  n14 --> n9
  n14 --> n8
  n14 --> n10
  n14 --> n11
  n14 --> n12
  n14 --> n13
  n15 --> n4
  n15 --> n1
  n15 --> n3
  n15 --> n14
  n17 --> n10
  n18 --> n8
  n19 --> n1
  n19 --> n2
  n19 --> n3
  n19 --> n4
  n19 --> n15
  n19 --> n16
  n19 --> n17
  n19 --> n9
  n19 --> n8
  n19 --> n10
  n19 --> n14
  n19 --> n18
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
