# Proof narrative — cut_order_commute

Root: **cut_order_commute** (theorem) `Statlib/Causal/SCM/Theorems.lean:3408` · topic `Causal`
Closure: 4 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 101: chainPA, gBarXZ, branchPA, …)_
  ◆ `cutOutgoing` — def · `Statlib/Causal/SCM/GraphSurgery.lean:41`  _(also used by 4: gBarXZ, chain_skeleton_no_adj_from_2, mutilate, …)_
  ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 8: gBarXZ, chain_skeleton_no_adj_from_2, gBarXb, …)_
★ `cut_order_commute` — theorem · `Statlib/Causal/SCM/Theorems.lean:3408` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ cutOutgoing"]
  n2["◆ cutIncoming"]
  n3["★ cut_order_commute"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
