# Proof narrative — gaussian_cameronMartin_density_moments

Root: **gaussian_cameronMartin_density_moments** (theorem) `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:2172` · topic `StatFoundation`
Closure: 18 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ★ `gaussian_cameronMartin_density_moments_step_1` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:9`
      ★ `gaussian_cameronMartin_density_moments_step_2` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:50`
        ★ `memLp_id` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:248`  _(also used by 1: integrable_sq_norm)_
    ★ `gaussian_cameronMartin_density_moments_step_3` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:111`
        ★ `gaussian_cameronMartin_density_moments_step_4` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:254`
      ★ `gaussian_cameronMartin_density_moments_step_5` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:318`
    ★ `gaussian_cameronMartin_density_moments_step_6` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:404`
    ★ `gaussian_cameronMartin_density_moments_step_7` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:500`
        ◆ `standardizedSum` — abbrev · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/IID.lean:21`  _(also used by 21: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_iid_scoreSum_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_iid_scoreSum_l1_rowApprox_and_se_real, tendsto_measure_studentizedDebiasedLasso_coordinate_coverageEvent_of_iid_scoreSum_l1_rowApprox_and_se_real, …)_
      ◆ `Sn` — abbrev · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/IID.lean:29`  _(also used by 1: measurable_Sn)_
      ★ `gaussian_cameronMartin_density_moments_step_8` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:632`
    ★ `gaussian_cameronMartin_density_moments_step_9` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:778`
  ★ `gaussian_cameronMartin_density_moments_step_10` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:1441`
        ★ `gaussian_cameronMartin_density_moments_step_11` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:1670`
      ★ `gaussian_cameronMartin_density_moments_step_12` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:1781`
    ★ `gaussian_cameronMartin_density_moments_step_13` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:1973`
  ★ `gaussian_cameronMartin_density_moments_step_14` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:2030`
★ `gaussian_cameronMartin_density_moments` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/CameronMartin.lean:2172` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ gaussian_cameronMartin_density_moments_step_1"]
  n1["★ gaussian_cameronMartin_density_moments_step_2"]
  n2["★ memLp_id"]
  n3["★ gaussian_cameronMartin_density_moments_step_3"]
  n4["★ gaussian_cameronMartin_density_moments_step_4"]
  n5["★ gaussian_cameronMartin_density_moments_step_5"]
  n6["★ gaussian_cameronMartin_density_moments_step_6"]
  n7["★ gaussian_cameronMartin_density_moments_step_7"]
  n8["◆ standardizedSum"]
  n9["◆ Sn"]
  n10["★ gaussian_cameronMartin_density_moments_step_8"]
  n11["★ gaussian_cameronMartin_density_moments_step_9"]
  n12["★ gaussian_cameronMartin_density_moments_step_10"]
  n13["★ gaussian_cameronMartin_density_moments_step_11"]
  n14["★ gaussian_cameronMartin_density_moments_step_12"]
  n15["★ gaussian_cameronMartin_density_moments_step_13"]
  n16["★ gaussian_cameronMartin_density_moments_step_14"]
  n17["★ gaussian_cameronMartin_density_moments"]
  n3 --> n2
  n5 --> n4
  n6 --> n1
  n6 --> n3
  n6 --> n5
  n9 --> n8
  n11 --> n9
  n11 --> n10
  n12 --> n6
  n12 --> n0
  n12 --> n3
  n12 --> n7
  n12 --> n11
  n14 --> n13
  n15 --> n0
  n15 --> n6
  n15 --> n14
  n16 --> n15
  n17 --> n0
  n17 --> n12
  n17 --> n16
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
