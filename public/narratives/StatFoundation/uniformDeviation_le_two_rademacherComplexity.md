# Proof narrative — uniformDeviation_le_two_rademacherComplexity

Root: **uniformDeviation_le_two_rademacherComplexity** (theorem) `Statlib/StatFoundation/EmpiricalProcess/Symmetrization.lean:1600` · topic `StatFoundation`
Closure: 6 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `empiricalAverage` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:35`  _(also used by 9: empirical_process_bounded_difference, rademacher_generalization_bound, finite_class_one_sided_deviation_tail_from_rademacher_complexity, …)_
  ◆ `uniformDeviation` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:43`  _(also used by 7: rkhsBall_uniform_deviation_dudley_le, empirical_process_bounded_difference, empirical_process_dudley_bound, …)_
  ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 34: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 20: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound, …)_
  ◆ `rademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:67`  _(also used by 11: rademacher_l1_sample_envelope_square_complexity_bound, rademacher_l1_sample_envelope_coordinate_energy_square_bound_probability, rademacher_l1_coordinate_entrywise_square_bound_probability, …)_
★ `uniformDeviation_le_two_rademacherComplexity` — theorem · `Statlib/StatFoundation/EmpiricalProcess/Symmetrization.lean:1600` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ empiricalAverage"]
  n1["◆ uniformDeviation"]
  n2["◆ rademacherSign"]
  n3["◆ empiricalRademacherComplexity"]
  n4["◆ rademacherComplexity"]
  n5["★ uniformDeviation_le_two_rademacherComplexity"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n5 --> n1
  n5 --> n3
  n5 --> n2
  n5 --> n4
  n5 --> n0
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
