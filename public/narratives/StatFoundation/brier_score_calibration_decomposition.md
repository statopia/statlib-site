# Proof narrative — brier_score_calibration_decomposition

Root: **brier_score_calibration_decomposition** (theorem) `Statlib/StatFoundation/Statistics/Calibration/Brier.lean:203` · topic `StatFoundation`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `brier_score_calibration_decomposition_step_1` — private theorem · `Statlib/StatFoundation/Statistics/Calibration/Brier.lean:8`
  ★ `brier_score_calibration_decomposition_step_4` — private theorem · `Statlib/StatFoundation/Statistics/Calibration/Brier.lean:143`
  ★ `brier_score_calibration_decomposition_step_2` — private theorem · `Statlib/StatFoundation/Statistics/Calibration/Brier.lean:19`
  ★ `brier_score_calibration_decomposition_step_3` — private theorem · `Statlib/StatFoundation/Statistics/Calibration/Brier.lean:72`
★ `brier_score_calibration_decomposition` — theorem · `Statlib/StatFoundation/Statistics/Calibration/Brier.lean:203` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ brier_score_calibration_decomposition_step_1"]
  n1["★ brier_score_calibration_decomposition_step_4"]
  n2["★ brier_score_calibration_decomposition_step_2"]
  n3["★ brier_score_calibration_decomposition_step_3"]
  n4["★ brier_score_calibration_decomposition"]
  n1 --> n0
  n3 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
