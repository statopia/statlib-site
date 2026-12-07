# Proof narrative — finite_class_one_sided_deviation_tail_from_good_empirical_rademacher_profile

Root: **finite_class_one_sided_deviation_tail_from_good_empirical_rademacher_profile** (theorem) `Statlib/StatFoundation/EmpiricalProcess/RademacherGeneralizationBound.lean:656` · topic `StatFoundation`
Closure: 10 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 37: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 24: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound, …)_
  ◆ `empiricalAverage` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:35`  _(also used by 7: empirical_process_bounded_difference, weighted_empirical_sup_symmetrization, finite_class_one_sided_deviation_tail_from_good_empirical_signed_rademacher_profile, …)_
  ◆ `rademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:67`  _(also used by 17: rademacher_l1_sample_envelope_square_complexity_bound, rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability, rademacher_l1_coordinate_entrywise_square_bound_probability, …)_
      ★ `mcdiarmid_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/mcdiarmid_meas_ge_le_exp.lean:9`  _(also used by 3: sampleCovariance_stieltjesTransform_concentration, empirical_process_bounded_difference, finite_class_one_sided_deviation_tail_from_good_empirical_signed_rademacher_profile)_
      ◆ `uniformDeviation` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:43`  _(also used by 7: rkhsBall_uniform_deviation_dudley_le, empirical_process_bounded_difference, empirical_process_dudley_bound, …)_
      ★ `empirical_symmetrization` — theorem · `Statlib/StatFoundation/EmpiricalProcess/Symmetrization.lean:26`  _(also used by 2: empirical_process_dudley_bound, weighted_empirical_sup_symmetrization)_
    ★ `rademacher_generalization_bound` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherGeneralizationBound.lean:15`
  ★ `finite_class_one_sided_deviation_tail_from_rademacher_complexity` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherGeneralizationBound.lean:584`
★ `finite_class_one_sided_deviation_tail_from_good_empirical_rademacher_profile` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherGeneralizationBound.lean:656` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ rademacherSign"]
  n1["◆ empiricalRademacherComplexity"]
  n2["◆ empiricalAverage"]
  n3["◆ rademacherComplexity"]
  n4["★ mcdiarmid_meas_ge_le_exp"]
  n5["◆ uniformDeviation"]
  n6["★ empirical_symmetrization"]
  n7["★ rademacher_generalization_bound"]
  n8["★ finite_class_one_sided_deviation_tail_from_rademacher_complexity"]
  n9["★ finite_class_one_sided_deviation_tail_from_good_empirical_rademacher_profile"]
  n1 --> n0
  n3 --> n1
  n5 --> n2
  n6 --> n5
  n6 --> n3
  n6 --> n2
  n6 --> n0
  n6 --> n1
  n7 --> n2
  n7 --> n3
  n7 --> n4
  n7 --> n5
  n7 --> n6
  n8 --> n3
  n8 --> n2
  n8 --> n7
  n9 --> n1
  n9 --> n2
  n9 --> n0
  n9 --> n3
  n9 --> n8
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
