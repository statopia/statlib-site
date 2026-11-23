# Proof narrative — directionalTaylor_remainder_le

Root: **directionalTaylor_remainder_le** (theorem) `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:276` · topic `StatFoundation`
Closure: 8 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `maxAbs` — private def · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:10`
    ★ `directionalTaylor_remainder_le_step_2` — private theorem · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:16`
      ★ `directionalTaylor_remainder_le_step_3` — private theorem · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:73`
    ★ `directionalTaylor_remainder_le_step_4` — private theorem · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:108`
    ★ `directionalTaylor_remainder_le_step_5` — private theorem · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:156`
  ★ `directionalTaylor_remainder_le_step_6` — private theorem · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:232`
  ★ `directionalTaylor_remainder_le_step_7` — private theorem · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:263`
★ `directionalTaylor_remainder_le` — theorem · `Statlib/StatFoundation/BasicAnalysis/DirectionalTaylor.lean:276` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ maxAbs"]
  n1["★ directionalTaylor_remainder_le_step_2"]
  n2["★ directionalTaylor_remainder_le_step_3"]
  n3["★ directionalTaylor_remainder_le_step_4"]
  n4["★ directionalTaylor_remainder_le_step_5"]
  n5["★ directionalTaylor_remainder_le_step_6"]
  n6["★ directionalTaylor_remainder_le_step_7"]
  n7["★ directionalTaylor_remainder_le"]
  n3 --> n0
  n3 --> n2
  n5 --> n0
  n5 --> n1
  n5 --> n3
  n5 --> n4
  n7 --> n0
  n7 --> n5
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
