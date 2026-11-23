# Proof narrative — firstBlockingIndex_min

Root: **firstBlockingIndex_min** (theorem) `Statlib/Causal/SCM/Theorems.lean:1638` · topic `Causal`
Closure: 11 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 95: chainPA, gBarXZ, branchPA, …)_
  ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 35: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
    ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 13: Blocked, not_collider_on_second_zero, collider_on_second_three, …)_
        ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 11: Blocked, ActiveAt, not_collider_on_second_zero, …)_
        ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 9: Blocked, ActiveAt, BackDoorCriterion, …)_
  ◆ `BlockingAt` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:123`  _(also used by 3: blocked_iff_exists_blockingAt, blocked_iff_blockingAt_finset, firstBlockingIndex_sound)_
  ◆ `blockingIndices` — noncomputable def · `Statlib/Causal/SCM/MoralizedGraph.lean:144`  _(also used by 1: firstBlockingIndex_sound)_
  ◆ `firstBlockingIndex` — noncomputable def · `Statlib/Causal/SCM/MoralizedGraph.lean:152`  _(also used by 1: firstBlockingIndex_sound)_
  ★ `mem_blockingIndices_iff` — theorem · `Statlib/Causal/SCM/Theorems.lean:1606`  _(also used by 1: firstBlockingIndex_sound)_
  ★ `isInterior_iff_mem_Icc` — theorem · `Statlib/Causal/SCM/Theorems.lean:1540`  _(also used by 1: blocked_iff_blockingAt_finset)_
★ `firstBlockingIndex_min` — theorem · `Statlib/Causal/SCM/Theorems.lean:1638` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ skeleton"]
  n2["◆ IsInterior"]
  n3["◆ IsColliderOn"]
  n4["◆ Descendant"]
  n5["◆ BlockingAt"]
  n6["◆ blockingIndices"]
  n7["◆ firstBlockingIndex"]
  n8["★ mem_blockingIndices_iff"]
  n9["★ isInterior_iff_mem_Icc"]
  n10["★ firstBlockingIndex_min"]
  n1 --> n0
  n3 --> n0
  n3 --> n1
  n3 --> n2
  n4 --> n0
  n5 --> n0
  n5 --> n1
  n5 --> n2
  n5 --> n3
  n5 --> n4
  n6 --> n0
  n6 --> n1
  n6 --> n5
  n7 --> n0
  n7 --> n1
  n7 --> n6
  n8 --> n0
  n8 --> n1
  n8 --> n6
  n8 --> n5
  n9 --> n0
  n9 --> n1
  n9 --> n2
  n10 --> n0
  n10 --> n1
  n10 --> n7
  n10 --> n5
  n10 --> n6
  n10 --> n8
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
