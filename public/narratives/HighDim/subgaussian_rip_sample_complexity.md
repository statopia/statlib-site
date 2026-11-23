# Proof narrative — subgaussian_rip_sample_complexity

Root: **subgaussian_rip_sample_complexity** (theorem) `Statlib/HighDim/Geometry/RIPConstruction.lean:1582` · topic `HighDim`
Closure: 44 declarations across 14 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 136: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ◆ `IsIsotropic` — def · `Statlib/HighDim/Vocabulary/RandomVector.lean:109`  _(also used by 7: gaussian_quadratic_form_concentration, quadratic_form_mean_isotropic, hanson_wright_isotropic, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 191: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
    ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 48: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
    ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 232: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  ◆ `SatisfiesRIP` — def · `Statlib/HighDim/Vocabulary/DesignMatrix.lean:260`  _(also used by 4: rip_cross_term_abs_le_half_delta_sum, rip_lower_restrictTo, rip_upper_restrictTo, …)_
    · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 22: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_vector_coord, …)_
    · `cosh_ge_one_add_half_sq` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_fourth_moment_le.lean:8`  _(also used by 1: cosh_ge_one_add_half_sq_add_quart)_
    ★ `subgaussian_variance_le` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_variance_le.lean:8`  _(also used by 2: subgaussian_projection_second_moment_le, subgaussian_cov_quadratic_unit_le_sigma_sq)_
    · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 34: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    ▣ `HasSubexponentialMGF` — structure · `Statlib/StatFoundation/Vocabulary/RandomVariable.lean:74`  _(also used by 31: coord_mul_subexponential_exists_of_indep, subexponential_mgf_const_mul_relaxed, coord_mul_scaled_subexponential_exists_of_indep, …)_
    ★ `bernstein_sum_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/bernstein_sum_meas_abs_ge_le_two_exp.lean:13`  _(also used by 5: weighted_coord_sq_centered_sum_tail_explicit, diag_hanson_wright_tail_high, cov_trace_concentration, …)_
        ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
      ★ `covering_number_euclidean_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:48`  _(also used by 3: operator_norm_subgaussian_matrix, covering_number_ball_to_unit_l2_euclidean_cover, empirical_process_nuclear_norm_bound)_
      · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 7: log_covering_number_sparse, nuclear_norm_le_sqrt_rank_mul_frobenius, rectangular_singularValues_weyl_upper, …)_
    ★ `covering_number_sparse_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:483`  _(also used by 3: subgaussian_sparse_quadratic_deviation_tail, exists_normalized_sparse_l1_cover, subgaussian_rip_tail_anisotropic)_
    · `mulVec_smul_vec` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:154`  _(also used by 1: normalized_nonzero_design_covariance_quadratic)_
    · `l2NormSq_smul` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:146`  _(also used by 1: normalized_nonzero_design_covariance_quadratic)_
    ◆ `sampleSecondMoment` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:199`  _(also used by 63: empiricalCovarianceGap, abs_sampleSecondMoment_sub_population_le_gap, empiricalCovarianceGap_measurable, …)_
    ◆ `restrictByEquiv` — def · `Statlib/HighDim/Vocabulary/Restrictions.lean:15`  _(also used by 4: measurable_restrictByEquiv, restrictByEquiv_hasMean_zero, restrictByEquiv_cov_identity, …)_
    ◆ `extendByEquiv` — def · `Statlib/HighDim/Vocabulary/Restrictions.lean:20`  _(also used by 1: restrictByEquiv_subgaussian)_
        · `extendByEquiv_l2NormSq` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:305`
    · `extendByEquiv_norm` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:335`  _(also used by 1: restrictByEquiv_subgaussian)_
    · `extendByEquiv_restrictByEquiv_of_support` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:340`
    · `restrictByEquiv_norm_of_support` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:357`
    · `restrictByEquiv_dist_of_support` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:365`
    · `restrictByEquiv_extendByEquiv` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:350`
    · `sampleSecondMoment_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:223`  _(also used by 2: sampleCovariance_concentration, pca_eigvec_perturbation)_
    · `real_isHermitian_of_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:187`  _(also used by 3: sampleCovariance_concentration, pca_eigvec_perturbation, centeredGaussianVector_symmetrizedCovariance_posSemidef_aux)_
    ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 23: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
        · `hermitian_norm_eq_diagonal_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:42`
        · `pi_real_norm_eq_sup_abs` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:62`
      · `hermitian_norm_eq_sup_abs_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:72`  _(also used by 9: matrix_norm_le_of_spectrum_eq, k3_cordes_one_third_posdef_product, norm_weighted_resolvent_le, …)_
    · `hermitian_norm_le_two_net_sup` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:81`  _(also used by 1: sampleCovariance_concentration)_
      · `matrix_quadratic_eq_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:342`  _(also used by 5: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
        · `fin_sum_comm_three` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:354`
      · `sampleSecondMoment_quadratic_eq_projection_sum` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:364`  _(also used by 5: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
      · `restrictByEquiv_inner_eq` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:379`  _(also used by 1: restrictByEquiv_subgaussian)_
    · `restricted_sample_deviation_quadratic` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:427`
    · `exists_support_card_eq_of_isSparse` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:2174`  _(also used by 1: exists_l1_l2_shell_sparse_unit_net)_
      · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 6: inner_self_op_le_l2_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, rayleigh_le_sortedEigenvalues_last, …)_
    · `abs_quadratic_le_opNorm_mul_norm_sq` — lemma · `Statlib/HighDim/Geometry/RIPConstruction.lean:486`
  ★ `subgaussian_rip_tail` — theorem · `Statlib/HighDim/Geometry/RIPConstruction.lean:520`
★ `subgaussian_rip_sample_complexity` — theorem · `Statlib/HighDim/Geometry/RIPConstruction.lean:1582` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasCovarianceMatrix"]
  n1["◆ IsIsotropic"]
  n2["▣ IsSubGaussianVector"]
  n3["◆ IsSparse"]
  n4["◆ l2NormSq"]
  n5["◆ SatisfiesRIP"]
  n6["· inner_eq_sum"]
  n7["· cosh_ge_one_add_half_sq"]
  n8["★ subgaussian_variance_le"]
  n9["· euclidean_norm_sq"]
  n10["▣ HasSubexponentialMGF"]
  n11["★ bernstein_sum_meas_abs_ge_le_two_exp"]
  n12["◆ F"]
  n13["★ covering_number_euclidean_ball"]
  n14["· euclidean_norm_eq"]
  n15["★ covering_number_sparse_ball"]
  n16["· mulVec_smul_vec"]
  n17["· l2NormSq_smul"]
  n18["◆ sampleSecondMoment"]
  n19["◆ restrictByEquiv"]
  n20["◆ extendByEquiv"]
  n21["· extendByEquiv_l2NormSq"]
  n22["· extendByEquiv_norm"]
  n23["· extendByEquiv_restrictByEquiv_of_support"]
  n24["· restrictByEquiv_norm_of_support"]
  n25["· restrictByEquiv_dist_of_support"]
  n26["· restrictByEquiv_extendByEquiv"]
  n27["· sampleSecondMoment_isSymm"]
  n28["· real_isHermitian_of_isSymm"]
  n29["◆ toEuclidean"]
  n30["· hermitian_norm_eq_diagonal_eigenvalues"]
  n31["· pi_real_norm_eq_sup_abs"]
  n32["· hermitian_norm_eq_sup_abs_eigenvalues"]
  n33["· hermitian_norm_le_two_net_sup"]
  n34["· matrix_quadratic_eq_sum"]
  n35["· fin_sum_comm_three"]
  n36["· sampleSecondMoment_quadratic_eq_projection_sum"]
  n37["· restrictByEquiv_inner_eq"]
  n38["· restricted_sample_deviation_quadratic"]
  n39["· exists_support_card_eq_of_isSparse"]
  n40["· abs_rayleigh_le_l2_opNorm"]
  n41["· abs_quadratic_le_opNorm_mul_norm_sq"]
  n42["★ subgaussian_rip_tail"]
  n43["★ subgaussian_rip_sample_complexity"]
  n1 --> n0
  n5 --> n3
  n5 --> n4
  n9 --> n4
  n11 --> n10
  n13 --> n12
  n14 --> n4
  n14 --> n9
  n15 --> n3
  n15 --> n13
  n15 --> n4
  n15 --> n14
  n17 --> n4
  n21 --> n4
  n21 --> n20
  n22 --> n20
  n22 --> n14
  n22 --> n21
  n23 --> n20
  n23 --> n19
  n24 --> n19
  n24 --> n22
  n24 --> n23
  n25 --> n19
  n25 --> n24
  n26 --> n19
  n26 --> n20
  n27 --> n18
  n32 --> n30
  n32 --> n31
  n33 --> n29
  n33 --> n32
  n34 --> n29
  n34 --> n6
  n36 --> n29
  n36 --> n18
  n36 --> n34
  n36 --> n35
  n36 --> n6
  n37 --> n19
  n37 --> n20
  n37 --> n6
  n38 --> n19
  n38 --> n29
  n38 --> n18
  n38 --> n4
  n38 --> n20
  n38 --> n34
  n38 --> n9
  n38 --> n36
  n38 --> n37
  n38 --> n6
  n39 --> n3
  n41 --> n29
  n41 --> n40
  n42 --> n1
  n42 --> n2
  n42 --> n5
  n42 --> n4
  n42 --> n0
  n42 --> n6
  n42 --> n7
  n42 --> n8
  n42 --> n9
  n42 --> n10
  n42 --> n11
  n42 --> n15
  n42 --> n16
  n42 --> n17
  n42 --> n18
  n42 --> n19
  n42 --> n24
  n42 --> n20
  n42 --> n22
  n42 --> n25
  n42 --> n26
  n42 --> n27
  n42 --> n28
  n42 --> n33
  n42 --> n29
  n42 --> n23
  n42 --> n38
  n42 --> n39
  n42 --> n41
  n43 --> n1
  n43 --> n2
  n43 --> n5
  n43 --> n42
  class n43 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
