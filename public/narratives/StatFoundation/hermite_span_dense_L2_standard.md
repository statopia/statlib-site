# Proof narrative — hermite_span_dense_L2_standard

Root: **hermite_span_dense_L2_standard** (theorem) `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:684` · topic `StatFoundation`
Closure: 13 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 110: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ◆ `hermite_eval` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:58`  _(also used by 18: hermiteFunction_eq_normalized_polynomial, exists_monic_hermite_polynomial, det_hermiteFunction_matrix, …)_
            · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
          · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 18: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
        · `memLp_polynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:146`  _(also used by 4: integrable_mul_polynomial_of_memLp_standard, standardReal_logSobolev_smooth_normalized_finiteFisher, standardPi_logSobolev_smooth_finiteFisher_coord, …)_
      · `memLp_aeval_intPolynomial_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:43`  _(also used by 4: integrable_aeval_intPolynomial_standard, memLp_hermite_eval_mul, memLp_deriv_hermite_eval_mul, …)_
  · `integrable_mul_intPolynomial_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:292`
  · `integrable_mul_hermite_eval_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:311`  _(also used by 1: integral_deriv_mul_hermite_eval)_
  · `integral_poly_mul_g_of_moments_below` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:662`
      · `integrable_exp_abs_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:241`  _(also used by 6: euclideanStandardGaussian_integrable_exp_of_lipschitz, standardReal_logSobolev_smooth_normalized_finiteFisher, standardReal_mehler_entropy_bound_of_C1, …)_
    · `integral_cexp_mul_eq_zero_of_moments` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:462`
  ★ `polynomial_dense_L2_standard` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:553`
★ `hermite_span_dense_L2_standard` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Hermite.lean:684` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ standardReal"]
  n1["◆ hermite_eval"]
  n2["· memLp_pow_id_gaussianReal_aux"]
  n3["· memLp_pow_id_gaussianReal"]
  n4["· memLp_polynomial_standard"]
  n5["· memLp_aeval_intPolynomial_standard"]
  n6["· integrable_mul_intPolynomial_of_memLp_standard"]
  n7["· integrable_mul_hermite_eval_of_memLp_standard"]
  n8["· integral_poly_mul_g_of_moments_below"]
  n9["· integrable_exp_abs_standard"]
  n10["· integral_cexp_mul_eq_zero_of_moments"]
  n11["★ polynomial_dense_L2_standard"]
  n12["★ hermite_span_dense_L2_standard"]
  n3 --> n2
  n4 --> n0
  n4 --> n3
  n5 --> n0
  n5 --> n4
  n6 --> n0
  n6 --> n5
  n7 --> n0
  n7 --> n1
  n7 --> n6
  n8 --> n0
  n8 --> n6
  n9 --> n0
  n10 --> n0
  n10 --> n6
  n10 --> n9
  n11 --> n0
  n11 --> n10
  n12 --> n0
  n12 --> n1
  n12 --> n7
  n12 --> n6
  n12 --> n8
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
