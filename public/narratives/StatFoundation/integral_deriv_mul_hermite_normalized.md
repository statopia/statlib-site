# Proof narrative — integral_deriv_mul_hermite_normalized

Root: **integral_deriv_mul_hermite_normalized** (theorem) `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:407` · topic `StatFoundation`
Closure: 16 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 111: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ◆ `hermite_eval` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:58`  _(also used by 14: hermiteFunction_eq_normalized_polynomial, exists_monic_hermite_polynomial, det_hermiteFunction_matrix, …)_
  ◆ `hermite_normalized` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:219`  _(also used by 4: hermiteFunction_orthonormal_and_kernel_identities, hermite_normalized_eq, integral_hermite_normalized_mul_eq, …)_
    · `integral_standardReal_eq_integral_mul_pdf` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:349`
      · `hasDerivAt_hermite_eval` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:60`  _(also used by 3: hermiteFunction_lowering_and_derivative, hasDerivAt_hermite_eval_mul, integral_hermite_eval_eq_zero)_
      · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 11: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
    · `hasDerivAt_hermite_eval_mul_gaussianPDF` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:335`
    · `integrable_mul_gaussianPDFReal_of_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:320`
            · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
            · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 18: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
          · `memLp_polynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:146`  _(also used by 4: integrable_mul_polynomial_of_memLp_standard, standardReal_logSobolev_smooth_normalized_finiteFisher, standardPi_logSobolev_smooth_finiteFisher_coord, …)_
        · `memLp_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:43`  _(also used by 4: integrable_aeval_intPolynomial_standard, memLp_hermite_eval_mul, memLp_deriv_hermite_eval_mul, …)_
      · `integrable_mul_intPolynomial_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:292`  _(also used by 3: integral_cexp_mul_eq_zero_of_moments, integral_poly_mul_g_of_moments_below, hermite_span_dense_L2_standard)_
    · `integrable_mul_hermite_eval_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:311`  _(also used by 1: hermite_span_dense_L2_standard)_
  ★ `integral_deriv_mul_hermite_eval` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:365`
★ `integral_deriv_mul_hermite_normalized` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:407` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ standardReal"]
  n1["◆ hermite_eval"]
  n2["◆ hermite_normalized"]
  n3["· integral_standardReal_eq_integral_mul_pdf"]
  n4["· hasDerivAt_hermite_eval"]
  n5["· hasDerivAt_standardGaussianPDFReal"]
  n6["· hasDerivAt_hermite_eval_mul_gaussianPDF"]
  n7["· integrable_mul_gaussianPDFReal_of_integrable"]
  n8["· memLp_pow_id_gaussianReal_aux"]
  n9["· memLp_pow_id_gaussianReal"]
  n10["· memLp_polynomial_standard"]
  n11["· memLp_aeval_intPolynomial_standard"]
  n12["· integrable_mul_intPolynomial_of_memLp_standard"]
  n13["· integrable_mul_hermite_eval_of_memLp_standard"]
  n14["★ integral_deriv_mul_hermite_eval"]
  n15["★ integral_deriv_mul_hermite_normalized"]
  n2 --> n1
  n3 --> n0
  n4 --> n1
  n6 --> n1
  n6 --> n4
  n6 --> n5
  n7 --> n0
  n9 --> n8
  n10 --> n0
  n10 --> n9
  n11 --> n0
  n11 --> n10
  n12 --> n0
  n12 --> n11
  n13 --> n0
  n13 --> n1
  n13 --> n12
  n14 --> n0
  n14 --> n1
  n14 --> n3
  n14 --> n6
  n14 --> n7
  n14 --> n13
  n15 --> n0
  n15 --> n2
  n15 --> n1
  n15 --> n14
  class n15 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
