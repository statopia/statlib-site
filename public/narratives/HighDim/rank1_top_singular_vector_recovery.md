# Proof narrative — rank1_top_singular_vector_recovery

Root: **rank1_top_singular_vector_recovery** (theorem) `Statlib/HighDim/MatrixRecovery/RankOneSpectralInitialization.lean:14` · topic `HighDim`
Closure: 14 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 29: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
    ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 45: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
  ▣ `SingularTriple` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:53`
  ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 39: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 26: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `projMatrix` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:30`
  ★ `rank_one_sin_theta_vec_dist` — theorem · `Statlib/HighDim/MatrixAnalysis/RankOneSinTheta.lean:14`
  · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 11: ky_fan_singular_values_product, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
  ★ `singular_value_properties` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:39`  _(also used by 11: k3_svlog_j1_from_cordes_norm, ky_fan_singular_values_product, sv_diag_singularValues, …)_
  · `opNorm_eq_l2` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2561`  _(also used by 6: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, opNorm_transpose, …)_
  · `opNorm_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2551`  _(also used by 8: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, column_alpha_bound, …)_
  · `opNorm_nonneg` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2569`  _(also used by 9: column_alpha_bound, wedin_sin_theta, dual_certificate_criterion, …)_
  · `opNorm_transpose_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2575`  _(also used by 4: fenchel_dual_nuclear_norm_prox, column_alpha_bound, dual_certificate_criterion, …)_
★ `rank1_top_singular_vector_recovery` — theorem · `Statlib/HighDim/MatrixRecovery/RankOneSpectralInitialization.lean:14` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ opNorm"]
  n1["▣ SVD"]
  n2["▣ SingularTriple"]
  n3["◆ singularValues"]
  n4["◆ frobeniusNorm"]
  n5["◆ projMatrix"]
  n6["★ rank_one_sin_theta_vec_dist"]
  n7["· singularValues_eq_vocabulary"]
  n8["★ singular_value_properties"]
  n9["· opNorm_eq_l2"]
  n10["· opNorm_vec_le"]
  n11["· opNorm_nonneg"]
  n12["· opNorm_transpose_vec_le"]
  n13["★ rank1_top_singular_vector_recovery"]
  n2 --> n1
  n6 --> n4
  n6 --> n5
  n7 --> n3
  n8 --> n3
  n9 --> n0
  n10 --> n0
  n11 --> n0
  n12 --> n0
  n12 --> n9
  n12 --> n10
  n13 --> n0
  n13 --> n2
  n13 --> n3
  n13 --> n6
  n13 --> n4
  n13 --> n5
  n13 --> n7
  n13 --> n8
  n13 --> n9
  n13 --> n10
  n13 --> n11
  n13 --> n12
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
