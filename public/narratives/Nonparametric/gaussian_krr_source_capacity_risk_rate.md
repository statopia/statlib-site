# Proof narrative — gaussian_krr_source_capacity_risk_rate

Root: **gaussian_krr_source_capacity_risk_rate** (theorem) `Statlib/Nonparametric/KernelRegression/KRRSourceRate.lean:14` · topic `Nonparametric`
Closure: 27 declarations across 10 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 124: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `sampleOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:370`  _(also used by 8: sampleCovarianceOperator, sampleCovarianceOperator_apply, sampleGram_hasEigenvalue_iff_sampleCovariance, …)_
  ◆ `sampleGramOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:379`  _(also used by 7: sampleGram_hasEigenvalue_iff_sampleCovariance, adjoint_eigen_norm_sq, coord_bound_of_eigen, …)_
  ◆ `kernelRidgeObjective` — noncomputable def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:29`  _(also used by 2: representer_projection_minimizer, representer_minimizer_mem_span_of_pos_lam)_
      ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 241: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ★ `sampleOperator_adjoint_apply` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:428`
    ◆ `kernelGramMatrix` — def · `Statlib/Nonparametric/Vocabulary/KernelMethods.lean:51`  _(also used by 3: krr_closed_form_zero_lam_of_posDef, featureMap_gram_psd, featureMap_gram_posDef)_
    ★ `sampleGramOperator_apply` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:394`
        ◆ `IsSymmetricKernel` — def · `Statlib/Nonparametric/Vocabulary/KernelMethods.lean:17`  _(also used by 3: IsPSDKernel, IsPDKernel, rkhsModel_kernel_psd)_
      ★ `rkhsModel_kernel_symm` — theorem · `Statlib/Nonparametric/Vocabulary/RKHS.lean:43`  _(also used by 1: krr_closed_form_zero_lam_of_posDef)_
    ★ `krr_closed_form_pos_lam` — theorem · `Statlib/Nonparametric/KernelRegression/KRRClosedForm.lean:21`
    · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 6: col_energy_eq_off_energy, hermitian_rayleigh_le_of_support_eigen_le, hermitian_rayleigh_gt_of_support_eigen_gt, …)_
      ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 114: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
    ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 127: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
        · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 9: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, stein_product_coordinate_mul_integrable, …)_
        · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 7: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
      · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
      · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
    ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussianVector_max_deviation_le_exp, stein_standardPi_moments, statopia_math_node_1856637669_501c2fcb, …)_
      · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
    · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 18: centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, mills_ratio_gaussian, …)_
    · `orthonormalBasis_norm_sq_sum_smul` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:282`  _(also used by 1: norm_sq_toEuclideanLin_sub_smul_eq_sum)_
    ★ `rkhsBall_sample_image_eq_ellipsoid` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:496`  _(also used by 1: empirical_localized_rademacher_le_gram_spectrum)_
  ★ `gaussian_krr_empirical_prediction_risk` — theorem · `Statlib/Nonparametric/KernelRegression/KRRPredictionRisk.lean:17`
★ `gaussian_krr_source_capacity_risk_rate` — theorem · `Statlib/Nonparametric/KernelRegression/KRRSourceRate.lean:14` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ sampleOperator"]
  n2["◆ sampleGramOperator"]
  n3["◆ kernelRidgeObjective"]
  n4["◆ bias"]
  n5["▣ DenseLayer"]
  n6["◆ apply"]
  n7["★ sampleOperator_adjoint_apply"]
  n8["◆ kernelGramMatrix"]
  n9["★ sampleGramOperator_apply"]
  n10["◆ IsSymmetricKernel"]
  n11["★ rkhsModel_kernel_symm"]
  n12["★ krr_closed_form_pos_lam"]
  n13["· orthonormalBasis_norm_sq_eq_sum_repr_sq"]
  n14["◆ standardReal"]
  n15["◆ standardPi"]
  n16["· standardPi_piFinSuccAbove"]
  n17["· standardReal_const_mul_gaussian"]
  n18["· standardPi_projection_gaussian_one"]
  n19["· standardPi_projection_gaussian_step"]
  n20["★ standardPi_projection_gaussian"]
  n21["· memLp_pow_id_gaussianReal_aux"]
  n22["· memLp_pow_id_gaussianReal"]
  n23["· orthonormalBasis_norm_sq_sum_smul"]
  n24["★ rkhsBall_sample_image_eq_ellipsoid"]
  n25["★ gaussian_krr_empirical_prediction_risk"]
  n26["★ gaussian_krr_source_capacity_risk_rate"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n5 --> n4
  n6 --> n5
  n6 --> n4
  n7 --> n0
  n7 --> n1
  n7 --> n6
  n9 --> n0
  n9 --> n2
  n9 --> n1
  n9 --> n6
  n11 --> n0
  n11 --> n10
  n12 --> n0
  n12 --> n8
  n12 --> n3
  n12 --> n6
  n12 --> n11
  n15 --> n14
  n16 --> n15
  n16 --> n14
  n17 --> n14
  n18 --> n15
  n18 --> n16
  n18 --> n14
  n18 --> n17
  n19 --> n15
  n19 --> n16
  n19 --> n14
  n19 --> n17
  n20 --> n15
  n20 --> n18
  n20 --> n19
  n22 --> n21
  n24 --> n0
  n24 --> n2
  n24 --> n1
  n24 --> n6
  n25 --> n0
  n25 --> n1
  n25 --> n2
  n25 --> n3
  n25 --> n6
  n25 --> n7
  n25 --> n8
  n25 --> n9
  n25 --> n12
  n25 --> n13
  n25 --> n15
  n25 --> n20
  n25 --> n22
  n25 --> n23
  n25 --> n24
  n26 --> n0
  n26 --> n1
  n26 --> n2
  n26 --> n3
  n26 --> n25
  n26 --> n6
  class n26 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
