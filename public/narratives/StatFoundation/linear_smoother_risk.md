# Proof narrative — linear_smoother_risk

Root: **linear_smoother_risk** (theorem) `Statlib/StatFoundation/Statistics/LinearRegression/Risk.lean:287` · topic `StatFoundation`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `linear_smoother_risk_step_2` — private theorem · `Statlib/StatFoundation/Statistics/LinearRegression/Risk.lean:22`
    ★ `linear_smoother_risk_step_3` — private theorem · `Statlib/StatFoundation/Statistics/LinearRegression/Risk.lean:80`
    ★ `linear_smoother_risk_step_4` — private theorem · `Statlib/StatFoundation/Statistics/LinearRegression/Risk.lean:144`
  ★ `linear_smoother_risk_step_5` — private theorem · `Statlib/StatFoundation/Statistics/LinearRegression/Risk.lean:217`
  ★ `linear_smoother_risk_step_1` — private theorem · `Statlib/StatFoundation/Statistics/LinearRegression/Risk.lean:10`
★ `linear_smoother_risk` — theorem · `Statlib/StatFoundation/Statistics/LinearRegression/Risk.lean:287` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ linear_smoother_risk_step_2"]
  n1["★ linear_smoother_risk_step_3"]
  n2["★ linear_smoother_risk_step_4"]
  n3["★ linear_smoother_risk_step_5"]
  n4["★ linear_smoother_risk_step_1"]
  n5["★ linear_smoother_risk"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n1
  n3 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
