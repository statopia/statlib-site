# Proof narrative — integral_hermite_normalized_mul_eq

Root: **integral_hermite_normalized_mul_eq** (theorem) `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:226` · topic `StatFoundation`
Closure: 21 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `hermite_eval` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:58`  _(also used by 11: hermiteFunction_eq_normalized_polynomial, exists_monic_hermite_polynomial, det_hermiteFunction_matrix, …)_
  ◆ `hermite_normalized` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:219`  _(also used by 4: hermiteFunction_orthonormal_and_kernel_identities, hermite_normalized_eq, hermite_normalized_recurrence, …)_
  ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 107: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
        · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 11: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
        · `integrable_id_mul_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:98`
        · `integrable_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:86`  _(also used by 1: mills_ratio_gaussian)_
      · `standard_stein_identity` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:25`  _(also used by 3: centered_gaussian_square_moments, standardReal_integrationByParts_smooth_bddDeriv, standard_stein_identity_of_lipschitz)_
            · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
          · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 18: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
        · `memLp_polynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:146`  _(also used by 4: integrable_mul_polynomial_of_memLp_standard, standardReal_logSobolev_smooth_normalized_finiteFisher, standardPi_logSobolev_smooth_finiteFisher_coord, …)_
      · `memLp_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:43`  _(also used by 1: integrable_mul_intPolynomial_of_memLp_standard)_
      · `hasDerivAt_hermite_eval` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:60`  _(also used by 2: hermiteFunction_lowering_and_derivative, hasDerivAt_hermite_eval_mul_gaussianPDF)_
      · `integrable_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:52`  _(also used by 2: standardReal_ou_mehler_time_hasDerivAt_pos, standardReal_ou_mehler_entropy_derivative_pos)_
    ★ `integral_hermite_eval_eq_zero` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:102`
      · `memLp_hermite_eval_mul` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:71`
      · `memLp_deriv_hermite_eval_mul` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:79`
      · `hasDerivAt_hermite_eval_mul` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:65`
      ★ `hermite_derivative` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:24`  _(also used by 6: hermite_recurrence_and_derivative, hermite_generating_series, hermiteFunction_lowering_and_derivative, …)_
    ★ `integral_hermite_eval_mul_succ` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:128`
  ★ `integral_hermite_eval_mul_eq` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:182`
★ `integral_hermite_normalized_mul_eq` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:226` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermite_eval"]
  n1["◆ hermite_normalized"]
  n2["◆ standardReal"]
  n3["· hasDerivAt_standardGaussianPDFReal"]
  n4["· integrable_id_mul_mul_pdf_of_memLp_standard"]
  n5["· integrable_mul_pdf_of_memLp_standard"]
  n6["· standard_stein_identity"]
  n7["· memLp_pow_id_gaussianReal_aux"]
  n8["· memLp_pow_id_gaussianReal"]
  n9["· memLp_polynomial_standard"]
  n10["· memLp_aeval_intPolynomial_standard"]
  n11["· hasDerivAt_hermite_eval"]
  n12["· integrable_aeval_intPolynomial_standard"]
  n13["★ integral_hermite_eval_eq_zero"]
  n14["· memLp_hermite_eval_mul"]
  n15["· memLp_deriv_hermite_eval_mul"]
  n16["· hasDerivAt_hermite_eval_mul"]
  n17["★ hermite_derivative"]
  n18["★ integral_hermite_eval_mul_succ"]
  n19["★ integral_hermite_eval_mul_eq"]
  n20["★ integral_hermite_normalized_mul_eq"]
  n1 --> n0
  n4 --> n2
  n5 --> n2
  n6 --> n2
  n6 --> n3
  n6 --> n4
  n6 --> n5
  n8 --> n7
  n9 --> n2
  n9 --> n8
  n10 --> n2
  n10 --> n9
  n11 --> n0
  n12 --> n2
  n12 --> n10
  n13 --> n0
  n13 --> n2
  n13 --> n6
  n13 --> n10
  n13 --> n11
  n13 --> n12
  n14 --> n0
  n14 --> n2
  n14 --> n10
  n15 --> n0
  n15 --> n2
  n15 --> n10
  n16 --> n0
  n16 --> n11
  n18 --> n0
  n18 --> n2
  n18 --> n12
  n18 --> n6
  n18 --> n14
  n18 --> n15
  n18 --> n16
  n18 --> n17
  n19 --> n0
  n19 --> n2
  n19 --> n13
  n19 --> n18
  n20 --> n1
  n20 --> n2
  n20 --> n0
  n20 --> n19
  class n20 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
