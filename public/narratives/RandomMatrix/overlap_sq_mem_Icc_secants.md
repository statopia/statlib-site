# Proof narrative — overlap_sq_mem_Icc_secants

Root: **overlap_sq_mem_Icc_secants** (theorem) `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:7396` · topic `RandomMatrix`
Closure: 25 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `sampleCovarianceMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:13`  _(also used by 67: spectralAux0005, spectralAux0014, spectralAux0103, …)_
  ◆ `gaussianDirection` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:12`  _(also used by 7: tendsto_topEigenvalue_of_supercritical_secular, weighted_resolvent_trace_convergence, tendsto_topEigenvalue_of_subcritical_secular, …)_
    ◆ `populationSqrt` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:15`  _(also used by 1: ae_tendsto_topEigenvalue)_
  ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:19`  _(also used by 2: ae_tendsto_topEigenvalue, ae_tendsto_topEigenvector_overlap_sq)_
    ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:23`
          ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
        ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 119: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `topEigenvalue` — def · `Statlib/RandomMatrix/Vocabulary/SpikedCovariance.lean:27`  _(also used by 2: ae_tendsto_topEigenvalue, ae_tendsto_topEigenvector_overlap_sq)_
  · `norm_unit_smul` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:106`  _(also used by 4: ae_gaussianDirection_unit, inner_self_abs_le_sup, unit_norm_apply_le_sup, …)_
      ★ `rankOne_mulVec_norm_sq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5964`
    ★ `populationSqrt_inverse_and_quadraticForm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6130`
      ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 26: fischer_inequality, rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, …)_
        · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 5: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, sortedEigenvalues_lt_card_le_sorted, …)_
      · `eigenvalue_le_sortedEigenvalues_last` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:60`  _(also used by 3: topEigenvalue_brackets_of_quadraticForm, topEigenvalue_eq_last_eigenvalue, topEigenvalue_eq_of_charpoly_eq)_
        · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 6: abs_quadratic_le_opNorm_mul_norm_sq, inner_self_op_le_l2_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, …)_
      · `rayleigh_le_sortedEigenvalues_last` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:894`  _(also used by 2: weyl_maxeig_upper, topEigenvalue_brackets_of_quadraticForm)_
          · `toEuclideanLin_eigenvectorBasis` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:201`  _(also used by 3: eigenvalues_lt_neg_singularValue_card_le, wedin_sin_theta, norm_weighted_resolvent_le)_
        · `toEuclideanLin_sum_repr` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:208`  _(also used by 2: eigenvector_mem_eigenSubspaceLe, toEuclideanLin_sub_smul_eq_sum_eigen_sub)_
      · `hermitian_rayleigh_eq_sum_eigen` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:226`  _(also used by 2: hermitian_rayleigh_le_of_support_eigen_le, hermitian_rayleigh_gt_of_support_eigen_gt)_
      · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 6: col_energy_eq_off_energy, hermitian_rayleigh_le_of_support_eigen_le, hermitian_rayleigh_gt_of_support_eigen_gt, …)_
    ★ `topEigenvalue_nonneg_and_rayleigh_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:6799`
  ★ `overlap_sq_mem_Icc_multiplicative_secants` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:7045`  _(also used by 1: ae_tendsto_topEigenvector_overlap_sq)_
★ `overlap_sq_mem_Icc_secants` — theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:7396` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ sampleCovarianceMatrix"]
  n1["◆ gaussianDirection"]
  n2["◆ populationSqrt"]
  n3["◆ matrix"]
  n4["★ matrix_isHermitian"]
  n5["◆ upperCoordinates"]
  n6["◆ matrix"]
  n7["★ matrix_isHermitian"]
  n8["◆ eigenvalues"]
  n9["◆ topEigenvalue"]
  n10["· norm_unit_smul"]
  n11["★ rankOne_mulVec_norm_sq"]
  n12["★ populationSqrt_inverse_and_quadraticForm"]
  n13["◆ sortedEigenvalues"]
  n14["· sortedEigenvalues_mono"]
  n15["· eigenvalue_le_sortedEigenvalues_last"]
  n16["· abs_rayleigh_le_l2_opNorm"]
  n17["· rayleigh_le_sortedEigenvalues_last"]
  n18["· toEuclideanLin_eigenvectorBasis"]
  n19["· toEuclideanLin_sum_repr"]
  n20["· hermitian_rayleigh_eq_sum_eigen"]
  n21["· orthonormalBasis_norm_sq_eq_sum_repr_sq"]
  n22["★ topEigenvalue_nonneg_and_rayleigh_bound"]
  n23["★ overlap_sq_mem_Icc_multiplicative_secants"]
  n24["★ overlap_sq_mem_Icc_secants"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n4 --> n3
  n4 --> n0
  n6 --> n5
  n7 --> n6
  n8 --> n7
  n9 --> n4
  n9 --> n8
  n12 --> n1
  n12 --> n2
  n12 --> n3
  n12 --> n0
  n12 --> n11
  n14 --> n13
  n15 --> n13
  n15 --> n14
  n17 --> n13
  n17 --> n16
  n17 --> n15
  n19 --> n18
  n20 --> n19
  n22 --> n3
  n22 --> n9
  n22 --> n4
  n22 --> n0
  n22 --> n2
  n22 --> n8
  n22 --> n13
  n22 --> n15
  n22 --> n17
  n22 --> n20
  n22 --> n21
  n23 --> n1
  n23 --> n3
  n23 --> n9
  n23 --> n12
  n23 --> n0
  n23 --> n22
  n24 --> n3
  n24 --> n9
  n24 --> n1
  n24 --> n10
  n24 --> n23
  class n24 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
