# Proof narrative — ae_strictAnti_eigenvalues

Root: **ae_strictAnti_eigenvalues** (theorem) `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14360` · topic `RandomMatrix`
Closure: 51 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `coordinateLaw` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:14`  _(also used by 18: map_gaussian_block_coordinates, map_block_unitary_column_normSq, lintegral_eigenvalues_eq_arrowhead_parameters, …)_
      ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 1: block_diagonalized_charpoly)_
      ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 6: exists_unitary_diagonalization, block_diagonalized_charpoly, block_eigenvalues_satisfy_arrowhead_polynomial, …)_
    ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 3: exists_unitary_diagonalization, gue_eigenvalues_le_and_normalized_spectral_max, gue_largest_eigenvalue_tracy_widom_limit_full)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 93: exists_unitary_diagonalization, block_eigenvalues_satisfy_arrowhead_polynomial, lintegral_eigenvalues_eq_arrowhead_parameters, …)_
            ★ `charpoly_complex_realification_blocks` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:472`
          ★ `realification_has_eigenbasis` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:545`
          ★ `realification_charpoly` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:645`
            ★ `antitone_eq_of_multiset_eq` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:758`
          ★ `realification_eigenvalues_double` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:882`
        ★ `realification_spectral_properties` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1325`
          ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 19: fischer_inequality, rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, …)_
            · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 3: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, eigenvalue_le_sortedEigenvalues_last)_
            ★ `real_charpoly_roots_eq_eigenvalues` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1130`
            · `sortedEigenvalues_perm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:47`  _(also used by 6: hermitian_trace_exp_mono_of_sub_posSemidef, finrank_eigenSubspaceLe_eq_r, wedin_sin_theta, …)_
          ★ `real_eigenvalues_eq_rev_sortedEigenvalues` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1165`
            ◆ `eigenSubspaceLe` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:16`  _(also used by 13: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, …)_
            ◆ `eigenSubspaceGt` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:23`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `finrank_eigenSubspaceLe` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:435`  _(also used by 5: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, orthogonal_eigen_family_card_le, …)_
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
            · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 3: col_energy_eq_off_energy, off_target_energy_eq_one_sub_single_coeff_sq, topEigenvalue_nonneg_and_rayleigh_bound)_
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
        ★ `real_eigenvalues_weyl_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1285`
      ★ `exists_eigenvalues_lipschitz_entrywise` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1447`
      ★ `eigenvalues_multiset_and_charpoly` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1726`
      ★ `eigenvalues_le_iff_quadraticForm_le` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1825`
    ★ `eigenvalues_measurable_and_antitone` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:1997`  _(also used by 10: exists_unitary_diagonalization, block_eigenvalues_satisfy_arrowhead_polynomial, lintegral_eigenvalues_eq_arrowhead_parameters, …)_
    ◆ `vandermondeDelta` — private def · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:37`  _(also used by 8: det_arrowheadJacobian_eq_signed_ratio, contDiffOn_arrowhead_inverse, arrowheadInvMap_jacobian_abs, …)_
      ★ `trace_pow_eq_sum_of_charpoly_factorization` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:103`
    ★ `exists_discriminant_polynomial` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:2138`
    ★ `gaussian_polynomial_zero_set_null` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:2319`
  ★ `measure_not_strictAnti_eigenvalues_eq_zero` — private theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:2571`  _(also used by 2: lintegral_eigenvalues_eq_arrowhead_parameters, lintegral_eigenvalues_interlacing_recursion)_
★ `ae_strictAnti_eigenvalues` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14360` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ coordinateLaw"]
  n1["◆ upperCoordinates"]
  n2["◆ matrix"]
  n3["★ matrix_isHermitian"]
  n4["◆ eigenvalues"]
  n5["★ charpoly_complex_realification_blocks"]
  n6["★ realification_has_eigenbasis"]
  n7["★ realification_charpoly"]
  n8["★ antitone_eq_of_multiset_eq"]
  n9["★ realification_eigenvalues_double"]
  n10["★ realification_spectral_properties"]
  n11["◆ sortedEigenvalues"]
  n12["· sortedEigenvalues_mono"]
  n13["★ real_charpoly_roots_eq_eigenvalues"]
  n14["· sortedEigenvalues_perm"]
  n15["★ real_eigenvalues_eq_rev_sortedEigenvalues"]
  n16["◆ eigenSubspaceLe"]
  n17["◆ eigenSubspaceGt"]
  n18["· finrank_eigenSubspaceLe"]
  n19["· sortedEigenvalues_lt_card_le_sorted"]
  n20["· sortedEigenvalues_lt_card_eigen_le_sorted"]
  n21["· finrank_eigenSubspaceGt"]
  n22["· card_sorted_le_eq_card_eigen_le"]
  n23["· card_eigen_le_of_sorted_gt"]
  n24["· card_eigen_gt_ge_of_sorted_gt"]
  n25["· exists_ne_zero_mem_inf_of_finrank_lt_add"]
  n26["· toEuclideanLin_eigenvectorBasis"]
  n27["· toEuclideanLin_sum_repr"]
  n28["· hermitian_rayleigh_eq_sum_eigen"]
  n29["· orthonormalBasis_norm_sq_eq_sum_repr_sq"]
  n30["· hermitian_rayleigh_le_of_support_eigen_le"]
  n31["· eigenSubspaceLe_coeff_zero_of_lt"]
  n32["· eigenSubspaceLe_rayleigh_le"]
  n33["· abs_rayleigh_le_l2_opNorm"]
  n34["· inner_self_op_le_l2_opNorm_mul_norm_sq"]
  n35["· hermitian_rayleigh_gt_of_support_eigen_gt"]
  n36["· eigenSubspaceGt_coeff_zero_of_le"]
  n37["· eigenSubspaceGt_rayleigh_gt"]
  n38["· weyl_sorted_upper"]
  n39["★ weyl_sorted"]
  n40["★ real_eigenvalues_weyl_bound"]
  n41["★ exists_eigenvalues_lipschitz_entrywise"]
  n42["★ eigenvalues_multiset_and_charpoly"]
  n43["★ eigenvalues_le_iff_quadraticForm_le"]
  n44["★ eigenvalues_measurable_and_antitone"]
  n45["◆ vandermondeDelta"]
  n46["★ trace_pow_eq_sum_of_charpoly_factorization"]
  n47["★ exists_discriminant_polynomial"]
  n48["★ gaussian_polynomial_zero_set_null"]
  n49["★ measure_not_strictAnti_eigenvalues_eq_zero"]
  n50["★ ae_strictAnti_eigenvalues"]
  n2 --> n1
  n3 --> n2
  n4 --> n3
  n6 --> n5
  n7 --> n4
  n7 --> n6
  n9 --> n4
  n9 --> n7
  n9 --> n8
  n10 --> n4
  n10 --> n6
  n10 --> n7
  n10 --> n9
  n12 --> n11
  n13 --> n4
  n14 --> n11
  n15 --> n4
  n15 --> n11
  n15 --> n12
  n15 --> n13
  n15 --> n14
  n18 --> n16
  n19 --> n11
  n19 --> n12
  n20 --> n11
  n20 --> n19
  n21 --> n17
  n22 --> n11
  n23 --> n11
  n23 --> n12
  n23 --> n22
  n24 --> n11
  n24 --> n23
  n27 --> n26
  n28 --> n27
  n30 --> n28
  n30 --> n29
  n31 --> n16
  n32 --> n16
  n32 --> n30
  n32 --> n31
  n34 --> n33
  n35 --> n28
  n35 --> n29
  n36 --> n17
  n37 --> n17
  n37 --> n35
  n37 --> n36
  n38 --> n11
  n38 --> n16
  n38 --> n17
  n38 --> n18
  n38 --> n20
  n38 --> n21
  n38 --> n24
  n38 --> n25
  n38 --> n32
  n38 --> n34
  n38 --> n37
  n39 --> n11
  n39 --> n38
  n40 --> n4
  n40 --> n11
  n40 --> n15
  n40 --> n39
  n41 --> n4
  n41 --> n10
  n41 --> n40
  n42 --> n4
  n43 --> n4
  n43 --> n42
  n44 --> n4
  n44 --> n2
  n44 --> n0
  n44 --> n1
  n44 --> n41
  n44 --> n3
  n44 --> n42
  n44 --> n43
  n46 --> n4
  n47 --> n4
  n47 --> n2
  n47 --> n1
  n47 --> n46
  n47 --> n3
  n47 --> n44
  n49 --> n0
  n49 --> n4
  n49 --> n44
  n49 --> n45
  n49 --> n47
  n49 --> n48
  n50 --> n0
  n50 --> n4
  n50 --> n49
  class n50 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
