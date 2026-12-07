# Proof narrative — singularValues_sq_sub_le_frobeniusNorm_sq

Root: **singularValues_sq_sub_le_frobeniusNorm_sq** (theorem) `Statlib/HighDim/MatrixAnalysis/SingularValuePerturbation.lean:483` · topic `HighDim`
Closure: 31 declarations across 10 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 34: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 27: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `sv` — private def · `Statlib/HighDim/MatrixAnalysis/SingularValuePerturbation.lean:11`
  ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: balanced_factor_gram_error_le, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
      ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 43: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
      ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 13: sorted_svd_exists, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
      ★ `singular_value_properties` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:39`  _(also used by 10: k3_svlog_j1_from_cordes_norm, ky_fan_singular_values_product, sv_diag_singularValues, …)_
      ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
      · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 10: ky_fan_singular_values_product, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
      ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 11: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
      ◆ `eigenSubspaceGt` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:23`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, weyl_sorted_upper)_
      ◆ `eigenSubspaceLe` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:16`  _(also used by 13: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, eigenvector_mem_eigenSubspaceLe, …)_
            · `toEuclideanLin_eigenvectorBasis` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:201`  _(also used by 3: eigenvalues_lt_neg_singularValue_card_le, wedin_sin_theta, norm_weighted_resolvent_le)_
            · `toEuclideanLin_sum_repr` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:208`  _(also used by 2: eigenvector_mem_eigenSubspaceLe, toEuclideanLin_sub_smul_eq_sum_eigen_sub)_
          · `hermitian_rayleigh_eq_sum_eigen` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:226`  _(also used by 1: topEigenvalue_nonneg_and_rayleigh_bound)_
          · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 5: col_energy_eq_off_energy, off_target_energy_eq_one_sub_single_coeff_sq, gaussian_krr_empirical_prediction_risk, …)_
        · `hermitian_rayleigh_gt_of_support_eigen_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:514`
        · `eigenSubspaceGt_coeff_zero_of_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:492`
      · `eigenSubspaceGt_rayleigh_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:563`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, weyl_sorted_upper)_
        · `hermitian_rayleigh_le_of_support_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:415`
        · `eigenSubspaceLe_coeff_zero_of_lt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:448`  _(also used by 1: proj_coeff_zero_of_mem)_
      · `eigenSubspaceLe_rayleigh_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:470`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, weyl_sorted_upper)_
      · `finrank_eigenSubspaceGt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:479`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, weyl_sorted_upper)_
      · `finrank_eigenSubspaceLe` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:435`  _(also used by 5: sortedEigenvalues_le_of_add_posSemidef, orthogonal_eigen_family_card_le, finrank_eigenSubspaceLe_eq_r, …)_
    ★ `von_neumann_trace_inequality` — theorem · `Statlib/HighDim/MatrixAnalysis/VonNeumann.lean:20`  _(also used by 1: low_rank_frobenius_error_decomposition)_
        ★ `singularValues_sq_sub_le_frobeniusNorm_sq_step_2` — private theorem · `Statlib/HighDim/MatrixAnalysis/SingularValuePerturbation.lean:18`
      ★ `singularValues_sq_sub_le_frobeniusNorm_sq_step_3` — private theorem · `Statlib/HighDim/MatrixAnalysis/SingularValuePerturbation.lean:100`
    ★ `singularValues_sq_sub_le_frobeniusNorm_sq_step_4` — private theorem · `Statlib/HighDim/MatrixAnalysis/SingularValuePerturbation.lean:220`
  ★ `singularValues_sq_sub_le_frobeniusNorm_sq_step_5` — private theorem · `Statlib/HighDim/MatrixAnalysis/SingularValuePerturbation.lean:405`
★ `singularValues_sq_sub_le_frobeniusNorm_sq` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValuePerturbation.lean:483` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ singularValues"]
  n1["◆ frobeniusNorm"]
  n2["◆ sv"]
  n3["★ frobenius_norm_svd_relation"]
  n4["◆ F"]
  n5["▣ SVD"]
  n6["★ svd_exists"]
  n7["★ singular_value_properties"]
  n8["◆ singularValue"]
  n9["· singularValues_eq_vocabulary"]
  n10["★ svd_singular_values_unique"]
  n11["◆ eigenSubspaceGt"]
  n12["◆ eigenSubspaceLe"]
  n13["· toEuclideanLin_eigenvectorBasis"]
  n14["· toEuclideanLin_sum_repr"]
  n15["· hermitian_rayleigh_eq_sum_eigen"]
  n16["· orthonormalBasis_norm_sq_eq_sum_repr_sq"]
  n17["· hermitian_rayleigh_gt_of_support_eigen_gt"]
  n18["· eigenSubspaceGt_coeff_zero_of_le"]
  n19["· eigenSubspaceGt_rayleigh_gt"]
  n20["· hermitian_rayleigh_le_of_support_eigen_le"]
  n21["· eigenSubspaceLe_coeff_zero_of_lt"]
  n22["· eigenSubspaceLe_rayleigh_le"]
  n23["· finrank_eigenSubspaceGt"]
  n24["· finrank_eigenSubspaceLe"]
  n25["★ von_neumann_trace_inequality"]
  n26["★ singularValues_sq_sub_le_frobeniusNorm_sq_step_2"]
  n27["★ singularValues_sq_sub_le_frobeniusNorm_sq_step_3"]
  n28["★ singularValues_sq_sub_le_frobeniusNorm_sq_step_4"]
  n29["★ singularValues_sq_sub_le_frobeniusNorm_sq_step_5"]
  n30["★ singularValues_sq_sub_le_frobeniusNorm_sq"]
  n2 --> n0
  n3 --> n0
  n6 --> n5
  n7 --> n0
  n9 --> n0
  n10 --> n5
  n14 --> n13
  n15 --> n14
  n17 --> n15
  n17 --> n16
  n18 --> n11
  n19 --> n11
  n19 --> n17
  n19 --> n18
  n20 --> n15
  n20 --> n16
  n21 --> n12
  n22 --> n12
  n22 --> n20
  n22 --> n21
  n23 --> n11
  n24 --> n12
  n25 --> n0
  n25 --> n6
  n25 --> n7
  n25 --> n5
  n25 --> n8
  n25 --> n9
  n25 --> n10
  n25 --> n11
  n25 --> n12
  n25 --> n19
  n25 --> n22
  n25 --> n23
  n25 --> n24
  n27 --> n26
  n28 --> n0
  n28 --> n2
  n28 --> n9
  n28 --> n27
  n28 --> n7
  n29 --> n2
  n29 --> n4
  n29 --> n25
  n29 --> n28
  n29 --> n0
  n30 --> n0
  n30 --> n1
  n30 --> n2
  n30 --> n3
  n30 --> n29
  class n30 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
