# Proof narrative — abs_lowerEdgeEigenvalue_sub_le

Root: **abs_lowerEdgeEigenvalue_sub_le** (theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29823` · topic `RandomMatrix`
Closure: 32 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `sampleCovarianceMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:13`  _(also used by 69: spectralAux0005, spectralAux0014, spectralAux0103, …)_
    ◆ `lowerEdgeIndex` — def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:27`  _(also used by 5: spectralAux0097, lowerEdge_nonneg, lowerEdge_le_of_positive_eigenvalue, …)_
  ◆ `lowerEdgeEigenvalue` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:31`  _(also used by 14: spectralAux0097, lowerEdge_nonneg, lowerEdge_le_of_positive_eigenvalue, …)_
        ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 22: fischer_inequality, rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, …)_
          ◆ `eigenSubspaceLe` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:16`  _(also used by 13: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, …)_
          ◆ `eigenSubspaceGt` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:23`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
          · `finrank_eigenSubspaceLe` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:435`  _(also used by 5: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, orthogonal_eigen_family_card_le, …)_
            · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 4: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, eigenvalue_le_sortedEigenvalues_last, …)_
            · `sortedEigenvalues_lt_card_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:70`
          · `sortedEigenvalues_lt_card_eigen_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:79`  _(also used by 3: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, wedin_sin_theta)_
          · `finrank_eigenSubspaceGt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:479`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `card_sorted_le_eq_card_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:106`
            · `card_eigen_le_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:128`  _(also used by 2: rectangular_singularValues_weyl_upper, wedin_sin_theta)_
          · `card_eigen_gt_ge_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:148`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
          · `exists_ne_zero_mem_inf_of_finrank_lt_add` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:830`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
            · `toEuclideanLin_eigenvectorBasis` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:201`  _(also used by 3: eigenvalues_lt_neg_singularValue_card_le, wedin_sin_theta, norm_weighted_resolvent_le)_
            · `toEuclideanLin_sum_repr` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:208`  _(also used by 2: eigenvector_mem_eigenSubspaceLe, toEuclideanLin_sub_smul_eq_sum_eigen_sub)_
            · `hermitian_rayleigh_eq_sum_eigen` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:226`  _(also used by 1: topEigenvalue_nonneg_and_rayleigh_bound)_
            · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 5: col_energy_eq_off_energy, off_target_energy_eq_one_sub_single_coeff_sq, gaussian_krr_empirical_prediction_risk, …)_
            · `hermitian_rayleigh_le_of_support_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:415`
            · `eigenSubspaceLe_coeff_zero_of_lt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:448`  _(also used by 1: proj_coeff_zero_of_mem)_
          · `eigenSubspaceLe_rayleigh_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:470`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 6: abs_quadratic_le_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, rayleigh_le_sortedEigenvalues_last, …)_
          · `inner_self_op_le_l2_opNorm_mul_norm_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:187`  _(also used by 3: posDef_sub_of_topEigenvalue_lt, norm_weighted_resolvent_le, norm_resolvent_le_inv_gap)_
            · `hermitian_rayleigh_gt_of_support_eigen_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:514`
            · `eigenSubspaceGt_coeff_zero_of_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:492`
          · `eigenSubspaceGt_rayleigh_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:563`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
        · `weyl_sorted_upper` — lemma · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:112`
      ★ `weyl_sorted` — theorem · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:176`  _(also used by 4: rectangular_singularValues_weyl_upper, wedin_sin_theta, exists_perturbed_unit_eigenvector_near, …)_
    ★ `sorted_eigenvalue_perturbation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16668`
  ★ `lowerEdge_perturbation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29426`  _(also used by 1: ae_original_covariance_lower_exclusion)_
★ `abs_lowerEdgeEigenvalue_sub_le` — theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29823` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ sampleCovarianceMatrix"]
  n1["◆ lowerEdgeIndex"]
  n2["◆ lowerEdgeEigenvalue"]
  n3["◆ sortedEigenvalues"]
  n4["◆ eigenSubspaceLe"]
  n5["◆ eigenSubspaceGt"]
  n6["· finrank_eigenSubspaceLe"]
  n7["· sortedEigenvalues_mono"]
  n8["· sortedEigenvalues_lt_card_le_sorted"]
  n9["· sortedEigenvalues_lt_card_eigen_le_sorted"]
  n10["· finrank_eigenSubspaceGt"]
  n11["· card_sorted_le_eq_card_eigen_le"]
  n12["· card_eigen_le_of_sorted_gt"]
  n13["· card_eigen_gt_ge_of_sorted_gt"]
  n14["· exists_ne_zero_mem_inf_of_finrank_lt_add"]
  n15["· toEuclideanLin_eigenvectorBasis"]
  n16["· toEuclideanLin_sum_repr"]
  n17["· hermitian_rayleigh_eq_sum_eigen"]
  n18["· orthonormalBasis_norm_sq_eq_sum_repr_sq"]
  n19["· hermitian_rayleigh_le_of_support_eigen_le"]
  n20["· eigenSubspaceLe_coeff_zero_of_lt"]
  n21["· eigenSubspaceLe_rayleigh_le"]
  n22["· abs_rayleigh_le_l2_opNorm"]
  n23["· inner_self_op_le_l2_opNorm_mul_norm_sq"]
  n24["· hermitian_rayleigh_gt_of_support_eigen_gt"]
  n25["· eigenSubspaceGt_coeff_zero_of_le"]
  n26["· eigenSubspaceGt_rayleigh_gt"]
  n27["· weyl_sorted_upper"]
  n28["★ weyl_sorted"]
  n29["★ sorted_eigenvalue_perturbation"]
  n30["★ lowerEdge_perturbation"]
  n31["★ abs_lowerEdgeEigenvalue_sub_le"]
  n2 --> n0
  n2 --> n1
  n6 --> n4
  n7 --> n3
  n8 --> n3
  n8 --> n7
  n9 --> n3
  n9 --> n8
  n10 --> n5
  n11 --> n3
  n12 --> n3
  n12 --> n7
  n12 --> n11
  n13 --> n3
  n13 --> n12
  n16 --> n15
  n17 --> n16
  n19 --> n17
  n19 --> n18
  n20 --> n4
  n21 --> n4
  n21 --> n19
  n21 --> n20
  n23 --> n22
  n24 --> n17
  n24 --> n18
  n25 --> n5
  n26 --> n5
  n26 --> n24
  n26 --> n25
  n27 --> n3
  n27 --> n4
  n27 --> n5
  n27 --> n6
  n27 --> n9
  n27 --> n10
  n27 --> n13
  n27 --> n14
  n27 --> n21
  n27 --> n23
  n27 --> n26
  n28 --> n3
  n28 --> n27
  n29 --> n28
  n30 --> n2
  n30 --> n0
  n30 --> n29
  n30 --> n1
  n31 --> n2
  n31 --> n0
  n31 --> n30
  class n31 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
