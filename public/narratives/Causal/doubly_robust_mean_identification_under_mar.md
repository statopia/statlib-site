# Proof narrative — doubly_robust_mean_identification_under_mar

Root: **doubly_robust_mean_identification_under_mar** (theorem) `Statlib/Causal/MissingData/DoublyRobust.lean:397` · topic `Causal`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `doubly_robust_mean_identification_under_mar_step_2` — private theorem · `Statlib/Causal/MissingData/DoublyRobust.lean:116`
    ★ `doubly_robust_mean_identification_under_mar_step_1` — private theorem · `Statlib/Causal/MissingData/DoublyRobust.lean:10`
  ★ `doubly_robust_mean_identification_under_mar_step_3` — private theorem · `Statlib/Causal/MissingData/DoublyRobust.lean:142`
  ★ `doubly_robust_mean_identification_under_mar_step_4` — private theorem · `Statlib/Causal/MissingData/DoublyRobust.lean:332`
★ `doubly_robust_mean_identification_under_mar` — theorem · `Statlib/Causal/MissingData/DoublyRobust.lean:397` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ doubly_robust_mean_identification_under_mar_step_2"]
  n1["★ doubly_robust_mean_identification_under_mar_step_1"]
  n2["★ doubly_robust_mean_identification_under_mar_step_3"]
  n3["★ doubly_robust_mean_identification_under_mar_step_4"]
  n4["★ doubly_robust_mean_identification_under_mar"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
