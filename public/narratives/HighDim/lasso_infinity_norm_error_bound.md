# Proof narrative — lasso_infinity_norm_error_bound

Root: **lasso_infinity_norm_error_bound** (theorem) `Statlib/HighDim/Regression/LassoInfinityError.lean:1014` · topic `HighDim`
Closure: 12 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
    ★ `lasso_infinity_norm_error_bound_step_1` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:12`
  ★ `lasso_infinity_norm_error_bound_step_2` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:202`
  ★ `lasso_infinity_norm_error_bound_step_7` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:884`
      ★ `gaussianReal_integral_exp` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/LAN.lean:196`  _(also used by 4: exp_lanExpansion_integral_eq_one, gaussianReal_tilted_linear, leCam_third_lemma_integral_tilted, …)_
      · `sub_gauss_tail_abs` — lemma · `Statlib/StatFoundation/RandomVariable/SubExponential/subexp_mgf_le_of_sq_subgaussian.lean:13`  _(also used by 2: sub_gauss_tail_sq, subexp_mgf_le_of_sq_subgaussian_explicit)_
    ★ `lasso_infinity_norm_error_bound_step_3` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:336`
  ★ `lasso_infinity_norm_error_bound_step_6` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:745`
    ★ `lasso_infinity_norm_error_bound_step_4` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:398`
    ★ `lasso_infinity_norm_error_bound_step_5` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:611`
  ★ `lasso_infinity_norm_error_bound_step_8` — private theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:909`
★ `lasso_infinity_norm_error_bound` — theorem · `Statlib/HighDim/Regression/LassoInfinityError.lean:1014` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ F"]
  n1["★ lasso_infinity_norm_error_bound_step_1"]
  n2["★ lasso_infinity_norm_error_bound_step_2"]
  n3["★ lasso_infinity_norm_error_bound_step_7"]
  n4["★ gaussianReal_integral_exp"]
  n5["· sub_gauss_tail_abs"]
  n6["★ lasso_infinity_norm_error_bound_step_3"]
  n7["★ lasso_infinity_norm_error_bound_step_6"]
  n8["★ lasso_infinity_norm_error_bound_step_4"]
  n9["★ lasso_infinity_norm_error_bound_step_5"]
  n10["★ lasso_infinity_norm_error_bound_step_8"]
  n11["★ lasso_infinity_norm_error_bound"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n6 --> n4
  n6 --> n5
  n7 --> n6
  n10 --> n8
  n10 --> n9
  n11 --> n2
  n11 --> n3
  n11 --> n7
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
