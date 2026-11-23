# Proof narrative — split_conformal_score_miscoverage_bound_of_exchangeable

Root: **split_conformal_score_miscoverage_bound_of_exchangeable** (theorem) `Statlib/StatFoundation/Statistics/Conformal.lean:356` · topic `StatFoundation`
Closure: 20 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `calibrationLECount` — noncomputable def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:81`
  ◆ `HasAtLeastKCalibrationScoresLE` — def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:87`
    ◆ `appendCalibrationTestScore` — noncomputable def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:66`  _(also used by 1: appendCalibrationTestScore_last)_
  ◆ `appendCalibrationTestScoreProcess` — noncomputable def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:76`  _(also used by 1: appendCalibrationTestScoreProcess_last)_
  ◆ `IsExchangeable` — def · `Statlib/StatFoundation/Vocabulary/Independence.lean:29`  _(also used by 2: isIID_isExchangeable, isExchangeable_subgroup_invariant)_
    ◆ `MarginalEventBound` — def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:22`  _(also used by 2: MarginalEventBound.mono, prediction_miscoverage_of_subset)_
  ◆ `ScoreMiscoveredBy` — def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:31`  _(also used by 1: prediction_miscoverage_of_subset)_
  ◆ `HasScoreMiscoverageBound` — def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:40`  _(also used by 1: prediction_miscoverage_of_subset)_
  ◆ `strictLowerScoreCount` — noncomputable def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:45`
  ◆ `StrictLowerRankEvent` — noncomputable def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:50`
  ◆ `calibrationTestLastIndex` — def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:62`  _(also used by 2: appendCalibrationTestScore_last, appendCalibrationTestScoreProcess_last)_
  ★ `split_conformal_score_miscoverage_bound_of_exchangeable_step_1` — private theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:113`
  ◆ `RankEventsEquiprobable` — def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:56`
  ★ `split_conformal_score_miscoverage_bound_of_exchangeable_step_2` — private theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:151`
      ★ `strictLowerScoreCount_measurable` — theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:54`
    ★ `strictLowerRankVectorEvent_measurableSet` — theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:77`
  ★ `strictLowerRankEvent_measurableSet` — theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:82`
  ★ `split_conformal_score_miscoverage_bound_of_exchangeable_step_3` — private theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:217`
  ★ `split_conformal_score_miscoverage_bound_of_exchangeable_step_4` — private theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:265`
★ `split_conformal_score_miscoverage_bound_of_exchangeable` — theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:356` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ calibrationLECount"]
  n1["◆ HasAtLeastKCalibrationScoresLE"]
  n2["◆ appendCalibrationTestScore"]
  n3["◆ appendCalibrationTestScoreProcess"]
  n4["◆ IsExchangeable"]
  n5["◆ MarginalEventBound"]
  n6["◆ ScoreMiscoveredBy"]
  n7["◆ HasScoreMiscoverageBound"]
  n8["◆ strictLowerScoreCount"]
  n9["◆ StrictLowerRankEvent"]
  n10["◆ calibrationTestLastIndex"]
  n11["★ split_conformal_score_miscoverage_bound_of_exchangeable_step_1"]
  n12["◆ RankEventsEquiprobable"]
  n13["★ split_conformal_score_miscoverage_bound_of_exchangeable_step_2"]
  n14["★ strictLowerScoreCount_measurable"]
  n15["★ strictLowerRankVectorEvent_measurableSet"]
  n16["★ strictLowerRankEvent_measurableSet"]
  n17["★ split_conformal_score_miscoverage_bound_of_exchangeable_step_3"]
  n18["★ split_conformal_score_miscoverage_bound_of_exchangeable_step_4"]
  n19["★ split_conformal_score_miscoverage_bound_of_exchangeable"]
  n1 --> n0
  n3 --> n2
  n7 --> n5
  n7 --> n6
  n9 --> n8
  n11 --> n1
  n11 --> n6
  n11 --> n9
  n11 --> n3
  n11 --> n10
  n11 --> n8
  n11 --> n0
  n11 --> n2
  n12 --> n9
  n13 --> n4
  n13 --> n12
  n13 --> n8
  n13 --> n9
  n14 --> n8
  n15 --> n8
  n15 --> n14
  n16 --> n9
  n16 --> n8
  n16 --> n15
  n17 --> n8
  n18 --> n9
  n18 --> n12
  n18 --> n8
  n19 --> n1
  n19 --> n3
  n19 --> n4
  n19 --> n7
  n19 --> n6
  n19 --> n9
  n19 --> n10
  n19 --> n11
  n19 --> n12
  n19 --> n13
  n19 --> n16
  n19 --> n8
  n19 --> n17
  n19 --> n18
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
