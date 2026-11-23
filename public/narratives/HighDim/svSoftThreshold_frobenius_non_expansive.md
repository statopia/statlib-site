# Proof narrative — svSoftThreshold_frobenius_non_expansive

Root: **svSoftThreshold_frobenius_non_expansive** (theorem) `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:886` · topic `HighDim`
Closure: 22 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 25: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
    ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 42: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
    ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 11: sorted_svd_exists, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
    ◆ `soft` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:22`  _(also used by 2: rank_svSoftThreshold_le_of_tail_singularValues_le, soft_threshold_denoising_guarantee)_
  ◆ `svSoftThreshold` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:31`  _(also used by 3: fenchel_dual_nuclear_norm_prox, rank_svSoftThreshold_le_of_tail_singularValues_le, soft_threshold_denoising_guarantee)_
      ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 3: fenchel_dual_nuclear_norm_prox, svd_sorted_exists, leftSingularVectors)_
  ◆ `nuclearNorm` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:151`  _(also used by 17: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `proxObjective` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:37`  _(also used by 1: fenchel_dual_nuclear_norm_prox)_
      ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 39: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
  ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 4: balanced_factor_gram_error_le, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `traceInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:18`  _(also used by 11: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, …)_
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, rectangular_singularValues_weyl_upper, …)_
        ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
        ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 238: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
        · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
        ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 11: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
  ★ `nuclearNorm_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:22`  _(also used by 6: fenchel_dual_nuclear_norm_prox, dual_certificate_criterion, nuclear_subgradient_compact, …)_
  ★ `nuclearNorm_eq_iSup_opNorm_le_one` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:1269`  _(also used by 4: fenchel_dual_nuclear_norm_prox, nuclear_subgradient_compact, empirical_process_nuclear_norm_bound, …)_
  ★ `trace_dual_nuclear_op` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2847`  _(also used by 7: fenchel_dual_nuclear_norm_prox, dual_certificate_criterion, nuclear_subgradient_compact, …)_
  ★ `svSoftThreshold_eq_prox_nuclearNorm` — theorem · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:42`  _(also used by 1: fenchel_dual_nuclear_norm_prox)_
★ `svSoftThreshold_frobenius_non_expansive` — theorem · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:886` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ frobeniusNorm"]
  n1["▣ SVD"]
  n2["★ svd_exists"]
  n3["◆ soft"]
  n4["◆ svSoftThreshold"]
  n5["◆ singularValues"]
  n6["◆ nuclearNorm"]
  n7["◆ proxObjective"]
  n8["◆ singularValues"]
  n9["★ frobenius_norm_svd_relation"]
  n10["◆ traceInner"]
  n11["◆ F"]
  n12["◆ opNorm"]
  n13["◆ singularValue"]
  n14["◆ l2NormSq"]
  n15["· euclidean_norm_sq"]
  n16["★ svd_singular_values_unique"]
  n17["★ nuclearNorm_nonneg"]
  n18["★ nuclearNorm_eq_iSup_opNorm_le_one"]
  n19["★ trace_dual_nuclear_op"]
  n20["★ svSoftThreshold_eq_prox_nuclearNorm"]
  n21["★ svSoftThreshold_frobenius_non_expansive"]
  n2 --> n1
  n4 --> n2
  n4 --> n3
  n6 --> n5
  n7 --> n0
  n7 --> n6
  n9 --> n8
  n15 --> n14
  n16 --> n1
  n17 --> n6
  n17 --> n8
  n18 --> n6
  n18 --> n12
  n18 --> n10
  n18 --> n1
  n18 --> n2
  n18 --> n13
  n18 --> n15
  n18 --> n14
  n18 --> n11
  n18 --> n8
  n18 --> n16
  n18 --> n17
  n19 --> n10
  n19 --> n6
  n19 --> n12
  n19 --> n18
  n20 --> n7
  n20 --> n4
  n20 --> n2
  n20 --> n3
  n20 --> n0
  n20 --> n9
  n20 --> n1
  n20 --> n10
  n20 --> n6
  n20 --> n11
  n20 --> n12
  n20 --> n19
  n20 --> n17
  n20 --> n18
  n21 --> n0
  n21 --> n4
  n21 --> n7
  n21 --> n20
  n21 --> n10
  n21 --> n6
  n21 --> n9
  n21 --> n18
  n21 --> n12
  n21 --> n19
  n21 --> n17
  class n21 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
