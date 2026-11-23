# Proof narrative — subgaussian_rip_tail_anisotropic

Root: **subgaussian_rip_tail_anisotropic** (theorem) `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:381` · topic `HighDim`
Closure: 27 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 135: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 191: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
  ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 49: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
  ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 236: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
    ★ `covering_number_euclidean_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:48`  _(also used by 3: operator_norm_subgaussian_matrix, covering_number_ball_to_unit_l2_euclidean_cover, empirical_process_nuclear_norm_bound)_
  · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 35: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 8: log_covering_number_sparse, extendByEquiv_norm, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ★ `covering_number_sparse_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:483`  _(also used by 3: subgaussian_sparse_quadratic_deviation_tail, exists_normalized_sparse_l1_cover, subgaussian_rip_tail)_
  · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 25: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_vector_coord, …)_
  · `projection_sq_integral_eq_cov_quadratic` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:274`  _(also used by 4: coordinate_product_tail_from_fixed_direction_quadratic_deviation, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, projection_second_moment_and_sample_mean, …)_
  · `subgaussian_variance_bound` — lemma · `Statlib/HighDim/CovarianceMatrix/Properties.lean:143`  _(also used by 1: subgaussian_cov_offdiag_bound)_
  ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 28: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
  · `bilD` — private noncomputable def · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:34`
    · `bilD_diag_continuous` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:119`
        · `row_smul` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:42`
    · `bilD_smul_left` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:66`
    · `bilD_zero_left` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:142`
    · `bilD_smul_right` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:101`
  · `bilD_diag_smul` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:146`
      · `row_add` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:38`
    · `bilD_add_left` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:48`
    · `bilD_add_right` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:83`
    · `bilD_zero_right` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:138`
    · `bilD_polar` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:150`
  · `sparse_quadform_net_bound` — private lemma · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:163`
★ `subgaussian_rip_tail_anisotropic` — theorem · `Statlib/HighDim/Geometry/SubGaussianRIPTailAnisotropic.lean:381` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasCovarianceMatrix"]
  n1["▣ IsSubGaussianVector"]
  n2["◆ IsSparse"]
  n3["◆ l2NormSq"]
  n4["◆ F"]
  n5["★ covering_number_euclidean_ball"]
  n6["· euclidean_norm_sq"]
  n7["· euclidean_norm_eq"]
  n8["★ covering_number_sparse_ball"]
  n9["· inner_eq_sum"]
  n10["· projection_sq_integral_eq_cov_quadratic"]
  n11["· subgaussian_variance_bound"]
  n12["◆ toEuclidean"]
  n13["· bilD"]
  n14["· bilD_diag_continuous"]
  n15["· row_smul"]
  n16["· bilD_smul_left"]
  n17["· bilD_zero_left"]
  n18["· bilD_smul_right"]
  n19["· bilD_diag_smul"]
  n20["· row_add"]
  n21["· bilD_add_left"]
  n22["· bilD_add_right"]
  n23["· bilD_zero_right"]
  n24["· bilD_polar"]
  n25["· sparse_quadform_net_bound"]
  n26["★ subgaussian_rip_tail_anisotropic"]
  n5 --> n4
  n6 --> n3
  n7 --> n3
  n7 --> n6
  n8 --> n2
  n8 --> n5
  n8 --> n3
  n8 --> n7
  n10 --> n0
  n10 --> n9
  n11 --> n1
  n11 --> n0
  n14 --> n13
  n16 --> n13
  n16 --> n15
  n17 --> n13
  n17 --> n16
  n18 --> n13
  n18 --> n15
  n19 --> n13
  n19 --> n16
  n19 --> n18
  n21 --> n13
  n21 --> n20
  n22 --> n13
  n22 --> n20
  n23 --> n13
  n23 --> n18
  n24 --> n13
  n24 --> n21
  n24 --> n22
  n24 --> n16
  n24 --> n18
  n25 --> n13
  n25 --> n14
  n25 --> n4
  n25 --> n17
  n25 --> n19
  n25 --> n21
  n25 --> n22
  n25 --> n23
  n25 --> n16
  n25 --> n18
  n25 --> n24
  n26 --> n0
  n26 --> n1
  n26 --> n2
  n26 --> n3
  n26 --> n8
  n26 --> n10
  n26 --> n9
  n26 --> n11
  n26 --> n12
  n26 --> n6
  n26 --> n13
  n26 --> n25
  n26 --> n19
  class n26 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
