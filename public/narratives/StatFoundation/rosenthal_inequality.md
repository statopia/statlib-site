# Proof narrative — rosenthal_inequality

Root: **rosenthal_inequality** (theorem) `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:7238` · topic `StatFoundation`
Closure: 13 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

        ★ `moment_tail_bound` — theorem · `Statlib/StatFoundation/Concentration/MomentType/moment_tail_bound.lean:8`
        · `measure_le_ofReal_of_measureReal_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/measure_le_ofReal_of_measureReal_le.lean:10`  _(also used by 7: offDiagCoeffVec_norm_sq_tail_le_frobenius, decoupledOffDiagQuadForm_prod_tail_le_lintegral_spectral, decoupledOffDiagQuadForm_prod_tail_le_lintegral_frobenius, …)_
        ◆ `bennettH` — noncomputable def · `Statlib/StatFoundation/Concentration/ExponentialType/bennett_sum_meas_ge_le_exp.lean:7`
        ★ `bennett_sum_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/bennett_sum_meas_ge_le_exp.lean:11`
      · `rosenthal_uniform_nonneg_moment` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:2590`
          ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 39: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
        ★ `rosenthal_parallel_symdiff_moment_bound` — private theorem · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:572`
        ★ `rosenthal_parallel_symmetrization` — private theorem · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:23`
        ★ `rosenthal_parallel_square_diff_bound` — private theorem · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:276`
      · `rosenthal_uniform_square_bound` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:7031`
    · `rosenthal_uniform_assemble` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:7105`
  ★ `rosenthal_inequality_uniform_const` — theorem · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:7215`
★ `rosenthal_inequality` — theorem · `Statlib/StatFoundation/Concentration/MomentType/rosenthal_inequality.lean:7238` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ moment_tail_bound"]
  n1["· measure_le_ofReal_of_measureReal_le"]
  n2["◆ bennettH"]
  n3["★ bennett_sum_meas_ge_le_exp"]
  n4["· rosenthal_uniform_nonneg_moment"]
  n5["◆ rademacherSign"]
  n6["★ rosenthal_parallel_symdiff_moment_bound"]
  n7["★ rosenthal_parallel_symmetrization"]
  n8["★ rosenthal_parallel_square_diff_bound"]
  n9["· rosenthal_uniform_square_bound"]
  n10["· rosenthal_uniform_assemble"]
  n11["★ rosenthal_inequality_uniform_const"]
  n12["★ rosenthal_inequality"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  n6 --> n5
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n10 --> n4
  n10 --> n9
  n11 --> n10
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
