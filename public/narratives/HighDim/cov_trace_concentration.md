# Proof narrative — cov_trace_concentration

Root: **cov_trace_concentration** (theorem) `Statlib/HighDim/CovarianceMatrix/CovTraceConcentration.lean:37` · topic `HighDim`
Closure: 18 declarations across 12 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `HasMean` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:83`  _(also used by 140: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, coord_mul_integral_eq_zero_of_indep, …)_
  ▣ `HasCovarianceMatrix` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:101`  _(also used by 136: cov_diagonal_concentration, cov_quadratic_deviation, cov_quadratic_deviation_uniform_const, …)_
  ▣ `IsSubGaussianVector` — structure · `Statlib/HighDim/Vocabulary/RandomVector.lean:52`  _(also used by 189: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, decoupledOffDiagQuadForm_const_right_subgaussian, …)_
    · `inner_eq_sum` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:100`  _(also used by 26: decoupledOffDiagQuadForm_eq_inner_coeff, offDiagCoeffVec_apply_eq_inner_row_zeroDiag, subgaussian_norm_sq_mean_le_dim, …)_
  · `subgaussian_vector_coord` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:1341`  _(also used by 17: coord_mul_subexponential_exists_of_indep, coord_sq_centered_mgf_bound, weighted_coord_sq_centered_sum_tail_explicit, …)_
  · `subgaussian_integral_eq_zero` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_integral_eq_zero.lean:12`  _(also used by 5: subgaussianVector_hasMean_zero, subgaussian_random_design_score_tail, dudley_exists_chaining_increment_bound, …)_
  · `secondMoment_eq_cov_centered` — lemma · `Statlib/HighDim/CovarianceMatrix/Properties.lean:118`
  ▣ `HasSubexponentialMGF` — structure · `Statlib/StatFoundation/Vocabulary/RandomVariable.lean:74`  _(also used by 31: coord_mul_subexponential_exists_of_indep, subexponential_mgf_const_mul_relaxed, coord_mul_scaled_subexponential_exists_of_indep, …)_
      · `sub_gauss_tail_abs` — lemma · `Statlib/StatFoundation/RandomVariable/SubExponential/subexp_mgf_le_of_sq_subgaussian.lean:13`  _(also used by 2: lasso_infinity_norm_error_bound_step_3, sub_gauss_tail_sq)_
      · `sq_le_two_mul_exp` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/sq_le_two_mul_exp.lean:10`  _(also used by 2: standardPi_logSobolev_smooth_finiteFisher_coord, softLower_two_components_mul_soft_le_two)_
        ★ `subgaussian_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_meas_abs_ge_le_two_exp.lean:9`  _(also used by 5: subgaussian_linf_tail, lasso_noise_condition, coordinate_sample_envelope_good_profile_tail, …)_
      ★ `subgaussian_exp_sq_le_at_one_third` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_exp_sq_le_at_one_third.lean:14`
    ★ `subgaussian_integrable_exp_sq_at_one_third` — theorem · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_exp_sq_le_at_one_third.lean:165`  _(also used by 4: coord_mul_subexponential_exists_of_indep, coord_sq_centered_subexponential_exists, design_noise_inner_subexponential, …)_
    ★ `subexp_mgf_le_of_sq_subgaussian_explicit` — theorem · `Statlib/StatFoundation/RandomVariable/SubExponential/subexp_mgf_le_of_sq_subgaussian.lean:73`  _(also used by 2: scalar_sq_centered_subexponential_explicit, subexp_mgf_le_of_sq_subgaussian)_
  · `coord_sq_centered_mgf_bound_explicit` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:1952`  _(also used by 2: coord_sq_centered_scaled_mgf_bound_explicit, coord_sq_centered_scaled_subexponential_explicit_of_range)_
  · `coord_sq_centered_scaled_exp_integrable` — lemma · `Statlib/HighDim/Concentration/HansonWright.lean:2016`  _(also used by 1: coord_sq_centered_scaled_subexponential_explicit_of_range)_
  ★ `bernstein_sum_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/bernstein_sum_meas_abs_ge_le_two_exp.lean:13`  _(also used by 5: weighted_coord_sq_centered_sum_tail_explicit, diag_hanson_wright_tail_high, sampleCovariance_concentration, …)_
★ `cov_trace_concentration` — theorem · `Statlib/HighDim/CovarianceMatrix/CovTraceConcentration.lean:37` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasMean"]
  n1["▣ HasCovarianceMatrix"]
  n2["▣ IsSubGaussianVector"]
  n3["· inner_eq_sum"]
  n4["· subgaussian_vector_coord"]
  n5["· subgaussian_integral_eq_zero"]
  n6["· secondMoment_eq_cov_centered"]
  n7["▣ HasSubexponentialMGF"]
  n8["· sub_gauss_tail_abs"]
  n9["· sq_le_two_mul_exp"]
  n10["★ subgaussian_meas_abs_ge_le_two_exp"]
  n11["★ subgaussian_exp_sq_le_at_one_third"]
  n12["★ subgaussian_integrable_exp_sq_at_one_third"]
  n13["★ subexp_mgf_le_of_sq_subgaussian_explicit"]
  n14["· coord_sq_centered_mgf_bound_explicit"]
  n15["· coord_sq_centered_scaled_exp_integrable"]
  n16["★ bernstein_sum_meas_abs_ge_le_two_exp"]
  n17["★ cov_trace_concentration"]
  n4 --> n2
  n4 --> n3
  n6 --> n0
  n6 --> n1
  n11 --> n10
  n12 --> n10
  n13 --> n8
  n13 --> n9
  n13 --> n11
  n13 --> n12
  n14 --> n2
  n14 --> n4
  n14 --> n13
  n15 --> n2
  n15 --> n4
  n15 --> n12
  n16 --> n7
  n17 --> n0
  n17 --> n1
  n17 --> n2
  n17 --> n4
  n17 --> n5
  n17 --> n6
  n17 --> n7
  n17 --> n14
  n17 --> n15
  n17 --> n16
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
