# Proof narrative — rademacher_weighted_jensen

Root: **rademacher_weighted_jensen** (theorem) `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:195` · topic `StatFoundation`
Closure: 7 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 36: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  · `sqrt_weighted_mean_le` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:133`
        · `sum_prod_bool` — private lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:50`
      · `rademacher_sign_sum_mul` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:55`
    · `rademacher_sum_sq_mean` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:96`  _(also used by 2: empirical_localized_rademacher_le_gram_spectrum, tsum_rademacher_weighted_second_moment)_
  · `rademacher_weighted_second_moment_eq` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:148`
★ `rademacher_weighted_jensen` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherSecondMoment.lean:195` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ rademacherSign"]
  n1["· sqrt_weighted_mean_le"]
  n2["· sum_prod_bool"]
  n3["· rademacher_sign_sum_mul"]
  n4["· rademacher_sum_sq_mean"]
  n5["· rademacher_weighted_second_moment_eq"]
  n6["★ rademacher_weighted_jensen"]
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n4 --> n3
  n5 --> n0
  n5 --> n4
  n6 --> n0
  n6 --> n1
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
