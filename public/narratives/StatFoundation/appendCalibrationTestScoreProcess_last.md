# Proof narrative — appendCalibrationTestScoreProcess_last

Root: **appendCalibrationTestScoreProcess_last** (theorem) `Statlib/StatFoundation/Statistics/Conformal.lean:100` · topic `StatFoundation`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `appendCalibrationTestScore` — noncomputable def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:66`  _(also used by 2: appendCalibrationTestScore_last, split_conformal_score_miscoverage_bound_of_exchangeable_step_1)_
  ◆ `appendCalibrationTestScoreProcess` — noncomputable def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:76`  _(also used by 2: split_conformal_score_miscoverage_bound_of_exchangeable_step_1, split_conformal_score_miscoverage_bound_of_exchangeable)_
  ◆ `calibrationTestLastIndex` — def · `Statlib/StatFoundation/Vocabulary/Conformal.lean:62`  _(also used by 3: appendCalibrationTestScore_last, split_conformal_score_miscoverage_bound_of_exchangeable_step_1, split_conformal_score_miscoverage_bound_of_exchangeable)_
★ `appendCalibrationTestScoreProcess_last` — theorem · `Statlib/StatFoundation/Statistics/Conformal.lean:100` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ appendCalibrationTestScore"]
  n1["◆ appendCalibrationTestScoreProcess"]
  n2["◆ calibrationTestLastIndex"]
  n3["★ appendCalibrationTestScoreProcess_last"]
  n1 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
