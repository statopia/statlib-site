# Proof narrative — fenchel_dual_nuclear_norm_prox

Root: **fenchel_dual_nuclear_norm_prox** (theorem) `Statlib/HighDim/MatrixAnalysis/FenchelDualNuclearNormProx.lean:44` · topic `HighDim`
Closure: 32 declarations across 11 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 26: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 1: leftSingularVectors)_
  ◆ `nuclearNorm` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:151`  _(also used by 15: nuclear_norm_le_sqrt_rank_mul_frobenius, nuclearNorm_eq_svd_singularValue_sum, svSoftThreshold_frobenius_non_expansive, …)_
  ◆ `proxObjective` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:37`  _(also used by 1: svSoftThreshold_frobenius_non_expansive)_
  ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 37: sorted_svd_exists, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
    ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 9: sorted_svd_exists, nuclearNorm_eq_svd_singularValue_sum, rank_svSoftThreshold_le_of_tail_singularValues_le, …)_
    ◆ `soft` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:22`  _(also used by 2: rank_svSoftThreshold_le_of_tail_singularValues_le, soft_threshold_denoising_guarantee)_
  ◆ `svSoftThreshold` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:31`  _(also used by 3: rank_svSoftThreshold_le_of_tail_singularValues_le, svSoftThreshold_frobenius_non_expansive, soft_threshold_denoising_guarantee)_
  ◆ `traceInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:18`  _(also used by 9: svSoftThreshold_frobenius_non_expansive, dual_certificate_criterion, nuclear_subgradient_compact, …)_
  ◆ `nuclearNormSubdifferential` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/FenchelDualNuclearNormProx.lean:15`  _(also used by 2: dual_certificate_criterion, nuclear_subgradient_compact)_
  ◆ `svdPosU` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/FenchelDualNuclearNormProx.lean:22`
  ◆ `svdPosV` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/FenchelDualNuclearNormProx.lean:29`
  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 26: rectangular_singularValues_weyl_upper, singularValues_tail_le_of_rank_add_opNorm_le, svSoftThreshold_frobenius_non_expansive, …)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 38: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
    ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: balanced_factor_gram_error_le, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 28: nuclearNorm_eq_svd_singularValue_sum, von_neumann_trace_inequality, svd_rank1_decomposition, …)_
        ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 238: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
        · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 10: sv_diag_singularValues, low_rank_frobenius_error_decomposition, rank_svSoftThreshold_le_of_tail_singularValues_le, …)_
  ★ `nuclearNorm_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:22`  _(also used by 6: svSoftThreshold_frobenius_non_expansive, dual_certificate_criterion, nuclear_subgradient_compact, …)_
  ★ `nuclearNorm_eq_iSup_opNorm_le_one` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:1269`  _(also used by 4: svSoftThreshold_frobenius_non_expansive, nuclear_subgradient_compact, empirical_process_nuclear_norm_bound, …)_
  ★ `trace_dual_nuclear_op` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2847`  _(also used by 7: svSoftThreshold_frobenius_non_expansive, dual_certificate_criterion, nuclear_subgradient_compact, …)_
  ★ `svSoftThreshold_eq_prox_nuclearNorm` — theorem · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:42`  _(also used by 1: svSoftThreshold_frobenius_non_expansive)_
  ★ `svd_sorted_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SvdSortedExists.lean:13`  _(also used by 5: rectangular_singularValues_weyl_upper, rank_svSoftThreshold_le_of_tail_singularValues_le, weyl_product_inequality, …)_
  ★ `nuclearNorm_add_le` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:171`  _(also used by 3: nuclear_subgradient_compact, approximate_nuclear_tail_cone_of_minimality, matrix_rip_recovery_bound)_
  · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 26: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_vector_coord, …)_
  · `opNorm_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2551`  _(also used by 8: rectangular_singularValues_weyl_upper, column_alpha_bound, dual_certificate_criterion, …)_
  · `opNorm_eq_l2` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2561`  _(also used by 6: rectangular_singularValues_weyl_upper, opNorm_transpose, nuclear_subgradient_compact, …)_
  · `col_norm_sq` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:932`  _(also used by 4: frobSq_mul_col, diagBlock_norm_le, matrix_rip_recovery_bound, …)_
  · `opNorm_transpose_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2575`  _(also used by 4: column_alpha_bound, dual_certificate_criterion, nuclear_subgradient_compact, …)_
★ `fenchel_dual_nuclear_norm_prox` — theorem · `Statlib/HighDim/MatrixAnalysis/FenchelDualNuclearNormProx.lean:44` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ frobeniusNorm"]
  n1["◆ singularValues"]
  n2["◆ nuclearNorm"]
  n3["◆ proxObjective"]
  n4["▣ SVD"]
  n5["★ svd_exists"]
  n6["◆ soft"]
  n7["◆ svSoftThreshold"]
  n8["◆ traceInner"]
  n9["◆ nuclearNormSubdifferential"]
  n10["◆ svdPosU"]
  n11["◆ svdPosV"]
  n12["◆ opNorm"]
  n13["◆ singularValues"]
  n14["★ frobenius_norm_svd_relation"]
  n15["◆ F"]
  n16["◆ singularValue"]
  n17["◆ l2NormSq"]
  n18["· euclidean_norm_sq"]
  n19["★ svd_singular_values_unique"]
  n20["★ nuclearNorm_nonneg"]
  n21["★ nuclearNorm_eq_iSup_opNorm_le_one"]
  n22["★ trace_dual_nuclear_op"]
  n23["★ svSoftThreshold_eq_prox_nuclearNorm"]
  n24["★ svd_sorted_exists"]
  n25["★ nuclearNorm_add_le"]
  n26["· inner_eq_sum"]
  n27["· opNorm_vec_le"]
  n28["· opNorm_eq_l2"]
  n29["· col_norm_sq"]
  n30["· opNorm_transpose_vec_le"]
  n31["★ fenchel_dual_nuclear_norm_prox"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n5 --> n4
  n7 --> n5
  n7 --> n6
  n9 --> n2
  n9 --> n8
  n10 --> n4
  n11 --> n4
  n14 --> n13
  n18 --> n17
  n19 --> n4
  n20 --> n2
  n20 --> n13
  n21 --> n2
  n21 --> n12
  n21 --> n8
  n21 --> n4
  n21 --> n5
  n21 --> n16
  n21 --> n18
  n21 --> n17
  n21 --> n15
  n21 --> n13
  n21 --> n19
  n21 --> n20
  n22 --> n8
  n22 --> n2
  n22 --> n12
  n22 --> n21
  n23 --> n3
  n23 --> n7
  n23 --> n5
  n23 --> n6
  n23 --> n0
  n23 --> n14
  n23 --> n4
  n23 --> n8
  n23 --> n2
  n23 --> n15
  n23 --> n12
  n23 --> n22
  n23 --> n20
  n23 --> n21
  n24 --> n4
  n24 --> n1
  n24 --> n5
  n25 --> n2
  n25 --> n8
  n25 --> n12
  n25 --> n5
  n25 --> n16
  n25 --> n15
  n25 --> n13
  n25 --> n4
  n27 --> n12
  n28 --> n12
  n30 --> n12
  n30 --> n28
  n30 --> n27
  n31 --> n3
  n31 --> n7
  n31 --> n4
  n31 --> n9
  n31 --> n10
  n31 --> n11
  n31 --> n12
  n31 --> n23
  n31 --> n8
  n31 --> n2
  n31 --> n24
  n31 --> n19
  n31 --> n1
  n31 --> n22
  n31 --> n20
  n31 --> n25
  n31 --> n21
  n31 --> n26
  n31 --> n27
  n31 --> n16
  n31 --> n28
  n31 --> n29
  n31 --> n30
  class n31 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
