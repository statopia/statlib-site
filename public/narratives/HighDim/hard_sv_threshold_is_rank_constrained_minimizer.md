# Proof narrative — hard_sv_threshold_is_rank_constrained_minimizer

Root: **hard_sv_threshold_is_rank_constrained_minimizer** (theorem) `Statlib/HighDim/MatrixAnalysis/HardSvThreshold.lean:21` · topic `HighDim`
Closure: 31 declarations across 13 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `frobeniusNormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:105`  _(also used by 63: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, diag_sq_sum_le_frobeniusNormSq, …)_
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 26: nuclear_norm_le_sqrt_rank_mul_frobenius, rank_one_sin_theta_vec_dist, singularValues_sq_sub_le_frobeniusNorm_sq, …)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 35: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
    ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: balanced_factor_gram_error_le, nuclear_norm_le_sqrt_rank_mul_frobenius, singularValues_sq_sub_le_frobeniusNorm_sq, …)_
    ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 40: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
      ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 12: nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, nuclearNorm_eq_svd_singularValue_sum, …)_
    ★ `sorted_svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:17`  _(also used by 2: ky_fan_singular_values_product, weyl_product_inequality)_
    ◆ `mask` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:114`  _(also used by 1: maskCompl)_
    ★ `singular_value_properties` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:39`  _(also used by 9: k3_svlog_j1_from_cordes_norm, ky_fan_singular_values_product, singularValues_sq_sub_le_frobeniusNorm_sq_step_4, …)_
      ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
    · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 9: ky_fan_singular_values_product, nuclear_norm_le_sqrt_rank_mul_frobenius, singularValues_sq_sub_le_frobeniusNorm_sq_step_4, …)_
    ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 9: fenchel_dual_nuclear_norm_prox, nuclearNorm_eq_iSup_opNorm_le_one, rank_svSoftThreshold_le_of_tail_singularValues_le, …)_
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
    ★ `von_neumann_trace_inequality` — theorem · `Statlib/HighDim/MatrixAnalysis/VonNeumann.lean:20`  _(also used by 1: singularValues_sq_sub_le_frobeniusNorm_sq_step_5)_
    · `sv_diag_singularValues` — lemma · `Statlib/HighDim/MatrixAnalysis/LowRankFrobeniusErrorDecomposition.lean:20`
    · `orth_square_mul_transpose` — lemma · `Statlib/HighDim/MatrixAnalysis/KyFan.lean:439`  _(also used by 1: ky_fan_singular_values_product)_
  ★ `low_rank_frobenius_error_decomposition` — theorem · `Statlib/HighDim/MatrixAnalysis/LowRankFrobeniusErrorDecomposition.lean:189`
★ `hard_sv_threshold_is_rank_constrained_minimizer` — theorem · `Statlib/HighDim/MatrixAnalysis/HardSvThreshold.lean:21` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ frobeniusNormSq"]
  n1["◆ frobeniusNorm"]
  n2["◆ singularValues"]
  n3["★ frobenius_norm_svd_relation"]
  n4["▣ SVD"]
  n5["★ svd_exists"]
  n6["★ sorted_svd_exists"]
  n7["◆ mask"]
  n8["★ singular_value_properties"]
  n9["◆ singularValue"]
  n10["· singularValues_eq_vocabulary"]
  n11["★ svd_singular_values_unique"]
  n12["◆ eigenSubspaceGt"]
  n13["◆ eigenSubspaceLe"]
  n14["· toEuclideanLin_eigenvectorBasis"]
  n15["· toEuclideanLin_sum_repr"]
  n16["· hermitian_rayleigh_eq_sum_eigen"]
  n17["· orthonormalBasis_norm_sq_eq_sum_repr_sq"]
  n18["· hermitian_rayleigh_gt_of_support_eigen_gt"]
  n19["· eigenSubspaceGt_coeff_zero_of_le"]
  n20["· eigenSubspaceGt_rayleigh_gt"]
  n21["· hermitian_rayleigh_le_of_support_eigen_le"]
  n22["· eigenSubspaceLe_coeff_zero_of_lt"]
  n23["· eigenSubspaceLe_rayleigh_le"]
  n24["· finrank_eigenSubspaceGt"]
  n25["· finrank_eigenSubspaceLe"]
  n26["★ von_neumann_trace_inequality"]
  n27["· sv_diag_singularValues"]
  n28["· orth_square_mul_transpose"]
  n29["★ low_rank_frobenius_error_decomposition"]
  n30["★ hard_sv_threshold_is_rank_constrained_minimizer"]
  n3 --> n2
  n5 --> n4
  n6 --> n4
  n6 --> n2
  n6 --> n5
  n8 --> n2
  n10 --> n2
  n11 --> n4
  n15 --> n14
  n16 --> n15
  n18 --> n16
  n18 --> n17
  n19 --> n12
  n20 --> n12
  n20 --> n18
  n20 --> n19
  n21 --> n16
  n21 --> n17
  n22 --> n13
  n23 --> n13
  n23 --> n21
  n23 --> n22
  n24 --> n12
  n25 --> n13
  n26 --> n2
  n26 --> n5
  n26 --> n8
  n26 --> n4
  n26 --> n9
  n26 --> n10
  n26 --> n11
  n26 --> n12
  n26 --> n13
  n26 --> n20
  n26 --> n23
  n26 --> n24
  n26 --> n25
  n27 --> n2
  n27 --> n4
  n27 --> n6
  n27 --> n11
  n27 --> n8
  n27 --> n10
  n29 --> n1
  n29 --> n3
  n29 --> n6
  n29 --> n7
  n29 --> n2
  n29 --> n26
  n29 --> n8
  n29 --> n4
  n29 --> n11
  n29 --> n10
  n29 --> n27
  n29 --> n28
  n30 --> n0
  n30 --> n29
  n30 --> n1
  class n30 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
