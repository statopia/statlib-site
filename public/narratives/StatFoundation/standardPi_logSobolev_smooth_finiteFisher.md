# Proof narrative — standardPi_logSobolev_smooth_finiteFisher

Root: **standardPi_logSobolev_smooth_finiteFisher** (theorem) `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:11830` · topic `StatFoundation`
Closure: 60 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 78: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 128: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
  · `abs_le_of_deriv_bound` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:28`
  · `integrable_of_contDiff_deriv_bounded_standardReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:50`  _(also used by 1: stein_weighted_gaussian_tail_bound)_
  ◆ `standardReal_ou_mehler` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1301`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher_coord)_
          · `integrable_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:659`
          · `integrable_linear_mul_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:688`  _(also used by 2: stein_one_dimensional_weighted_difference, stein_one_dimensional_coordinate_integrable)_
            · `integrable_linear_mul_exp_abs_mul_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:768`  _(also used by 2: stein_weighted_gaussian_tail_bound, stein_one_dimensional_weighted_difference)_
            · `weighted_gaussian_integrableExpSet_id_eq_univ` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:940`
  · `gaussian_kernel_eq_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:894`  _(also used by 5: steinIdentity_1D_gaussianReal, statopia_math_node_3447084782_0b7c2fe1, statopia_math_node_754496647_fa0d8931, …)_
            · `gaussian_kernel_exp_mul_zero_pdf` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:919`
          · `gaussian_convolution_nonneg_linearGrowth_contDiff_top` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1077`
          · `gaussian_convolution_linearGrowth_integrable` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1004`  _(also used by 4: gaussianMax_domIntegrand_integrable, gaussianMax_gaussKernel_integrable, gaussianMax_mollifier_pointwise_bound, …)_
  · `gaussian_convolution_linearGrowth_contDiff_top_of_bound` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1155`  _(also used by 2: gaussianMax_cube_root_comparison_diagonal_oneSided, standardPi_logSobolev_smooth_finiteFisher_coord)_
      ★ `standardReal_mehler_apply_contDiff` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1831`  _(also used by 1: standardReal_ou_mehler_basic)_
      · `standardReal_mehler_integrand_integrable` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1578`  _(also used by 1: standardReal_mehler_apply_continuous)_
      · `standardReal_mehler_apply_pos` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1661`  _(also used by 1: standardReal_ou_mehler_basic)_
  · `standardReal_mehler_apply_zero` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1652`  _(also used by 2: standardReal_ou_mehler_basic, standardPi_logSobolev_smooth_finiteFisher_coord)_
            · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
  · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 7: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
      ★ `standardReal_ou_mehler_log_growth_local_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:2755`
  ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 50: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  · `standardReal_integrable_mul_log_of_pos_contDiff_deriv_bounded` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:80`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher_coord)_
      · `memLp_polynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:146`  _(also used by 2: standardPi_logSobolev_smooth_finiteFisher_coord, integrable_polynomial_mul_pdf_standard)_
          · `memLp_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:43`  _(also used by 4: memLp_hermite_eval_mul, memLp_deriv_hermite_eval_mul, integral_hermite_eval_eq_zero, …)_
        · `integrable_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:52`  _(also used by 2: integral_hermite_eval_eq_zero, integral_hermite_eval_mul_succ)_
  · `integrable_linear_mul_exp_abs_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:762`
      ★ `standardReal_ou_mehler_time_hasDerivAt_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:3515`
      ★ `standardReal_ou_mehler_entropy_derivative_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:4353`
        · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 10: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
            · `integrable_id_mul_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:98`
            · `integrable_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:86`  _(also used by 1: mills_ratio_gaussian)_
          · `standard_stein_identity` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:25`  _(also used by 4: centered_gaussian_square_moments, integral_hermite_eval_eq_zero, integral_hermite_eval_mul_succ, …)_
          · `integrable_mul_polynomial_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:302`  _(also used by 1: integral_polynomial_mul_eq_zero_of_moments)_
        · `standardReal_integrationByParts_smooth_bddDeriv` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:202`  _(also used by 1: gaussianMollifier_fderiv_tendsto_ae_of_lipschitz)_
      ★ `integrable_id` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:253`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher_coord)_
      ★ `standardReal_ou_mehler_generator_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:5360`
        · `integrable_quadratic_mul_exp_abs_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:784`  _(also used by 3: slepian_diagonal_smooth_comparison, integrable_quadratic_mul_exp_abs_mul_gaussianPDFReal, gaussianMollifier_fderiv_tendsto_ae_of_lipschitz)_
          ★ `standardReal_ou_mehler_time_deriv_linear_bound_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:3787`
        ★ `standardReal_ou_mehler_generator_memLp_two_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6343`
        ★ `standardReal_ou_mehler_log_growth_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:2122`
    ★ `standardReal_ou_mehler_fisher_integrable_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:7221`
      ★ `standardReal_ou_mehler_entropy_ibp_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:7975`
      ★ `standardReal_ou_mehler_spatial_deriv_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6473`
  ★ `standardReal_integrable_affine_contract_of_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6752`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher_coord)_
    ★ `standardReal_ou_mehler_kernel_fisher_integrable_of_fisher_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:7173`
        ★ `standardReal_ou_mehler_fisher_pointwise_pos_of_kernel_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6968`
  ★ `standardReal_ou_mehler_integral_invariant` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:6584`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher_coord)_
      ★ `standardReal_ou_mehler_fisher_decay_pos_of_fisher_integrable` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:8372`
      ★ `standardReal_ou_mehler_entropy_integrand_hasDerivAt_pos` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:3747`
  · `integrable_exp_abs_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:241`  _(also used by 3: integral_cexp_mul_eq_zero_of_moments, euclideanStandardGaussian_integrable_exp_of_lipschitz, standardPi_logSobolev_smooth_finiteFisher_coord)_
    ★ `standardReal_logSobolev_smooth_normalized_finiteFisher` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:8636`
  ★ `standardReal_logSobolev_smooth_finiteFisher` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:10962`
    · `integrable_id_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:199`  _(also used by 6: stein_product_integrability, standardPi_logSobolev_smooth_finiteFisher_coord, standardPi_prod_coord_fst_integrable, …)_
  · `integrable_lipschitz_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:213`  _(also used by 3: gaussianVector_max_deviation_le_exp, stein_standardPi_moments, standardPi_logSobolev_smooth_finiteFisher_coord)_
    · `pi_norm_le_sum_abs` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:274`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher_coord)_
  · `integrable_exp_norm_standardPi_of_nonneg` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:283`  _(also used by 4: standardPi_logSobolev_smooth_finiteFisher_coord, standardGaussian_logSobolev_exp_smooth, standardGaussian_logSobolev_exp_lipschitz_of_smooth_approximation, …)_
    · `standardReal_ou_mehler_semigroup` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:1308`
  · `standardReal_mehler_entropy_bound_of_C1` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:11159`  _(also used by 1: standardPi_logSobolev_smooth_finiteFisher_coord)_
★ `standardPi_logSobolev_smooth_finiteFisher` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:11830` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ standardReal"]
  n1["◆ standardPi"]
  n2["· abs_le_of_deriv_bound"]
  n3["· integrable_of_contDiff_deriv_bounded_standardReal"]
  n4["◆ standardReal_ou_mehler"]
  n5["· integrable_exp_abs_gaussianReal"]
  n6["· integrable_linear_mul_exp_abs_gaussianReal"]
  n7["· integrable_linear_mul_exp_abs_mul_gaussianPDFReal"]
  n8["· weighted_gaussian_integrableExpSet_id_eq_univ"]
  n9["· gaussian_kernel_eq_gaussianPDFReal"]
  n10["· gaussian_kernel_exp_mul_zero_pdf"]
  n11["· gaussian_convolution_nonneg_linearGrowth_contDiff_top"]
  n12["· gaussian_convolution_linearGrowth_integrable"]
  n13["· gaussian_convolution_linearGrowth_contDiff_top_of_bound"]
  n14["★ standardReal_mehler_apply_contDiff"]
  n15["· standardReal_mehler_integrand_integrable"]
  n16["· standardReal_mehler_apply_pos"]
  n17["· standardReal_mehler_apply_zero"]
  n18["· memLp_pow_id_gaussianReal_aux"]
  n19["· memLp_pow_id_gaussianReal"]
  n20["★ standardReal_ou_mehler_log_growth_local_pos"]
  n21["◆ F"]
  n22["· standardReal_integrable_mul_log_of_pos_contDiff_deriv_bounded"]
  n23["· memLp_polynomial_standard"]
  n24["· memLp_aeval_intPolynomial_standard"]
  n25["· integrable_aeval_intPolynomial_standard"]
  n26["· integrable_linear_mul_exp_abs_standard"]
  n27["★ standardReal_ou_mehler_time_hasDerivAt_pos"]
  n28["★ standardReal_ou_mehler_entropy_derivative_pos"]
  n29["· hasDerivAt_standardGaussianPDFReal"]
  n30["· integrable_id_mul_mul_pdf_of_memLp_standard"]
  n31["· integrable_mul_pdf_of_memLp_standard"]
  n32["· standard_stein_identity"]
  n33["· integrable_mul_polynomial_of_memLp_standard"]
  n34["· standardReal_integrationByParts_smooth_bddDeriv"]
  n35["★ integrable_id"]
  n36["★ standardReal_ou_mehler_generator_pos"]
  n37["· integrable_quadratic_mul_exp_abs_gaussianReal"]
  n38["★ standardReal_ou_mehler_time_deriv_linear_bound_pos"]
  n39["★ standardReal_ou_mehler_generator_memLp_two_pos"]
  n40["★ standardReal_ou_mehler_log_growth_pos"]
  n41["★ standardReal_ou_mehler_fisher_integrable_pos"]
  n42["★ standardReal_ou_mehler_entropy_ibp_pos"]
  n43["★ standardReal_ou_mehler_spatial_deriv_pos"]
  n44["★ standardReal_integrable_affine_contract_of_integrable"]
  n45["★ standardReal_ou_mehler_kernel_fisher_integrable_of_fisher_integrable"]
  n46["★ standardReal_ou_mehler_fisher_pointwise_pos_of_kernel_integrable"]
  n47["★ standardReal_ou_mehler_integral_invariant"]
  n48["★ standardReal_ou_mehler_fisher_decay_pos_of_fisher_integrable"]
  n49["★ standardReal_ou_mehler_entropy_integrand_hasDerivAt_pos"]
  n50["· integrable_exp_abs_standard"]
  n51["★ standardReal_logSobolev_smooth_normalized_finiteFisher"]
  n52["★ standardReal_logSobolev_smooth_finiteFisher"]
  n53["· integrable_id_standardPi"]
  n54["· integrable_lipschitz_standardPi"]
  n55["· pi_norm_le_sum_abs"]
  n56["· integrable_exp_norm_standardPi_of_nonneg"]
  n57["· standardReal_ou_mehler_semigroup"]
  n58["· standardReal_mehler_entropy_bound_of_C1"]
  n59["★ standardPi_logSobolev_smooth_finiteFisher"]
  n1 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n6 --> n5
  n7 --> n6
  n8 --> n7
  n10 --> n9
  n11 --> n8
  n11 --> n10
  n12 --> n7
  n12 --> n9
  n13 --> n11
  n13 --> n12
  n14 --> n0
  n14 --> n2
  n14 --> n13
  n15 --> n0
  n15 --> n3
  n16 --> n0
  n16 --> n15
  n17 --> n0
  n19 --> n18
  n20 --> n4
  n20 --> n16
  n20 --> n2
  n20 --> n0
  n20 --> n15
  n20 --> n19
  n22 --> n0
  n22 --> n19
  n23 --> n0
  n23 --> n19
  n24 --> n0
  n24 --> n23
  n25 --> n0
  n25 --> n24
  n26 --> n0
  n26 --> n6
  n27 --> n4
  n27 --> n21
  n27 --> n0
  n27 --> n15
  n27 --> n25
  n28 --> n4
  n28 --> n0
  n28 --> n20
  n28 --> n21
  n28 --> n14
  n28 --> n16
  n28 --> n22
  n28 --> n15
  n28 --> n25
  n28 --> n3
  n28 --> n26
  n28 --> n19
  n28 --> n27
  n30 --> n0
  n31 --> n0
  n32 --> n0
  n32 --> n29
  n32 --> n30
  n32 --> n31
  n33 --> n0
  n33 --> n23
  n34 --> n0
  n34 --> n2
  n34 --> n19
  n34 --> n32
  n34 --> n3
  n34 --> n33
  n36 --> n4
  n36 --> n14
  n36 --> n0
  n36 --> n21
  n36 --> n15
  n36 --> n34
  n36 --> n35
  n36 --> n19
  n36 --> n2
  n36 --> n3
  n37 --> n5
  n38 --> n4
  n38 --> n0
  n38 --> n21
  n38 --> n15
  n38 --> n3
  n38 --> n19
  n39 --> n4
  n39 --> n0
  n39 --> n38
  n39 --> n14
  n39 --> n36
  n39 --> n19
  n40 --> n4
  n40 --> n0
  n40 --> n15
  n40 --> n3
  n40 --> n16
  n41 --> n4
  n41 --> n0
  n41 --> n21
  n41 --> n15
  n41 --> n34
  n41 --> n16
  n41 --> n35
  n41 --> n19
  n41 --> n14
  n42 --> n4
  n42 --> n0
  n42 --> n14
  n42 --> n16
  n42 --> n37
  n42 --> n19
  n42 --> n39
  n42 --> n40
  n42 --> n15
  n42 --> n41
  n42 --> n29
  n43 --> n4
  n43 --> n0
  n43 --> n21
  n43 --> n15
  n44 --> n0
  n45 --> n0
  n45 --> n44
  n46 --> n0
  n46 --> n4
  n46 --> n3
  n46 --> n16
  n47 --> n0
  n47 --> n4
  n47 --> n17
  n48 --> n0
  n48 --> n4
  n48 --> n43
  n48 --> n45
  n48 --> n46
  n48 --> n17
  n48 --> n41
  n48 --> n47
  n49 --> n4
  n49 --> n27
  n49 --> n16
  n50 --> n0
  n51 --> n0
  n51 --> n4
  n51 --> n14
  n51 --> n16
  n51 --> n17
  n51 --> n28
  n51 --> n36
  n51 --> n42
  n51 --> n48
  n51 --> n23
  n51 --> n15
  n51 --> n35
  n51 --> n21
  n51 --> n20
  n51 --> n43
  n51 --> n22
  n51 --> n49
  n51 --> n2
  n51 --> n50
  n51 --> n27
  n52 --> n0
  n52 --> n3
  n52 --> n51
  n52 --> n22
  n53 --> n1
  n53 --> n0
  n54 --> n1
  n54 --> n0
  n54 --> n53
  n56 --> n1
  n56 --> n0
  n56 --> n50
  n56 --> n55
  n57 --> n0
  n57 --> n4
  n57 --> n19
  n58 --> n0
  n58 --> n4
  n58 --> n41
  n58 --> n57
  n58 --> n52
  n58 --> n50
  n58 --> n44
  n58 --> n45
  n58 --> n21
  n58 --> n47
  n59 --> n1
  n59 --> n0
  n59 --> n52
  n59 --> n3
  n59 --> n22
  n59 --> n50
  n59 --> n21
  n59 --> n54
  n59 --> n56
  n59 --> n4
  n59 --> n17
  n59 --> n13
  n59 --> n9
  n59 --> n19
  n59 --> n44
  n59 --> n26
  n59 --> n47
  n59 --> n58
  n59 --> n2
  class n59 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
