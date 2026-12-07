# Proof narrative — rademacher_l1_coordinate_entrywise_square_bound_probability

Root: **rademacher_l1_coordinate_entrywise_square_bound_probability** (theorem) `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8688` · topic `HighDim`
Closure: 31 declarations across 9 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 219: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `sampleSecondMoment` — noncomputable def · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:199`  _(also used by 66: empiricalCovarianceGap, abs_sampleSecondMoment_sub_population_le_gap, empiricalCovarianceGap_measurable, …)_
    ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 32: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 18: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_unclipped_quadratic_residual_sample_channel_bound, rademacher_l1_good_event_empirical_square_bound_tail, …)_
  ◆ `rademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:67`  _(also used by 18: rkhsBall_rademacher_complexity_dudley_le, rkhsBall_uniform_deviation_dudley_le, rademacher_complexity_dudley_bound, …)_
  · `abs_sum_mul_le_l1Norm_mul_coord_bound` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:38`  _(also used by 7: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_sample_envelope_entrywise_good_bound, …)_
            · `rademacher_contraction_with_offset` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:19`  _(also used by 1: empirical_rademacher_contraction_coordinatewise_countable)_
          ★ `rademacher_contraction` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:772`  _(also used by 1: localized_square_rademacher_contraction_div)_
          · `finset_range_bddAbove` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7375`
            · `abs_sup_mul_eq_sup_abs_mul` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7382`
          · `sum_sup_abs_mul_eq` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7417`
          ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, sparse_quadratic_bound_to_l1_bound, sampleCovariance_concentration, …)_
          · `finset_sup'_univ_eq_iSup` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7469`
          · `sum_aug_sup_le_iSup_abs_sum` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7522`
          · `sum_le_sum_of_expect_le` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7447`
            · `abs_le_max_add_max` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7432`
          · `abs_sup_le_sup_add_sup_neg` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7492`
          · `iSup_abs_nonneg` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7483`
        ★ `deterministic_l1_lipschitz_profile_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7564`
            · `quadratic_residual_clipped_lipschitz` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8029`
          ★ `deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8156`  _(also used by 1: deterministic_l1_unclipped_quadratic_residual_sample_channel_bound)_
        ★ `deterministic_l1_square_residual_decomposition_sample_channel_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8241`
      ★ `deterministic_l1_sample_bounded_square_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8360`  _(also used by 1: rademacher_l1_good_event_empirical_square_bound_tail)_
    ★ `rademacher_l1_sample_envelope_square_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8491`
        · `rademacher_sign_sum_exp_eq_prod` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:11`
        · `cosh_le_exp_half_sq_bound` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:37`
      · `rademacher_sign_mgf_bound` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSignMGF.lean:41`  _(also used by 1: empirical_rademacher_complexity_dudley_bound_of_abs_le)_
      ★ `subgaussian_max_expectation_le` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/subgaussian_max_expectation_le.lean:13`  _(also used by 3: dudley_exists_subgaussian_max_bound, dudley_exists_chaining_increment_bound, dudley_entropy_integral)_
    ★ `finite_class_rademacher_complexity` — theorem · `Statlib/StatFoundation/EmpiricalProcess/FiniteClassRademacherComplexity.lean:13`  _(also used by 2: finite_l1_quadratic_rademacher_coord_energy_bound, rademacher_l1_good_event_empirical_square_bound_tail)_
  ★ `rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8592`
★ `rademacher_l1_coordinate_entrywise_square_bound_probability` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8688` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ l1Norm"]
  n1["◆ sampleSecondMoment"]
  n2["◆ rademacherSign"]
  n3["◆ empiricalRademacherComplexity"]
  n4["◆ rademacherComplexity"]
  n5["· abs_sum_mul_le_l1Norm_mul_coord_bound"]
  n6["· rademacher_contraction_with_offset"]
  n7["★ rademacher_contraction"]
  n8["· finset_range_bddAbove"]
  n9["· abs_sup_mul_eq_sup_abs_mul"]
  n10["· sum_sup_abs_mul_eq"]
  n11["◆ F"]
  n12["· finset_sup'_univ_eq_iSup"]
  n13["· sum_aug_sup_le_iSup_abs_sum"]
  n14["· sum_le_sum_of_expect_le"]
  n15["· abs_le_max_add_max"]
  n16["· abs_sup_le_sup_add_sup_neg"]
  n17["· iSup_abs_nonneg"]
  n18["★ deterministic_l1_lipschitz_profile_rademacher_complexity_bound"]
  n19["· quadratic_residual_clipped_lipschitz"]
  n20["★ deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound"]
  n21["★ deterministic_l1_square_residual_decomposition_sample_channel_bound"]
  n22["★ deterministic_l1_sample_bounded_square_rademacher_complexity_bound"]
  n23["★ rademacher_l1_sample_envelope_square_complexity_bound"]
  n24["· rademacher_sign_sum_exp_eq_prod"]
  n25["· cosh_le_exp_half_sq_bound"]
  n26["· rademacher_sign_mgf_bound"]
  n27["★ subgaussian_max_expectation_le"]
  n28["★ finite_class_rademacher_complexity"]
  n29["★ rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability"]
  n30["★ rademacher_l1_coordinate_entrywise_square_bound_probability"]
  n3 --> n2
  n4 --> n3
  n5 --> n0
  n6 --> n2
  n7 --> n2
  n7 --> n6
  n9 --> n8
  n10 --> n9
  n12 --> n8
  n13 --> n8
  n16 --> n8
  n16 --> n15
  n17 --> n8
  n18 --> n0
  n18 --> n3
  n18 --> n7
  n18 --> n2
  n18 --> n10
  n18 --> n11
  n18 --> n12
  n18 --> n13
  n18 --> n14
  n18 --> n16
  n18 --> n8
  n18 --> n17
  n18 --> n5
  n20 --> n0
  n20 --> n3
  n20 --> n19
  n20 --> n18
  n21 --> n0
  n21 --> n3
  n21 --> n11
  n21 --> n2
  n21 --> n20
  n22 --> n0
  n22 --> n3
  n22 --> n18
  n22 --> n21
  n23 --> n0
  n23 --> n3
  n23 --> n4
  n23 --> n22
  n24 --> n2
  n26 --> n2
  n26 --> n24
  n26 --> n25
  n28 --> n3
  n28 --> n2
  n28 --> n26
  n28 --> n27
  n29 --> n0
  n29 --> n3
  n29 --> n4
  n29 --> n23
  n29 --> n28
  n30 --> n0
  n30 --> n1
  n30 --> n3
  n30 --> n4
  n30 --> n5
  n30 --> n29
  class n30 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
