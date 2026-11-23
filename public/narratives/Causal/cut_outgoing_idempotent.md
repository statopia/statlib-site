# Proof narrative — cut_outgoing_idempotent

Root: **cut_outgoing_idempotent** (theorem) `Statlib/Causal/SCM/Theorems.lean:3436` · topic `Causal`
Closure: 3 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 102: chainPA, gBarXZ, branchPA, …)_
  ◆ `cutOutgoing` — def · `Statlib/Causal/SCM/GraphSurgery.lean:41`  _(also used by 4: gBarXZ, chain_skeleton_no_adj_from_2, mutilate, …)_
★ `cut_outgoing_idempotent` — theorem · `Statlib/Causal/SCM/Theorems.lean:3436` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ cutOutgoing"]
  n2["★ cut_outgoing_idempotent"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
