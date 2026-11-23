# Proof narrative — firstBlockingIndex_sound

Root: **firstBlockingIndex_sound** (theorem) `Statlib/Causal/SCM/Theorems.lean:1621` · topic `Causal`
Closure: 14 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 92: chainPA, gBarXZ, branchPA, …)_
  ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 32: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
    ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 12: not_collider_on_second_zero, collider_on_second_three, not_dsep_conf_v_marginal, …)_
    ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 10: ActiveAt, not_collider_on_second_zero, collider_on_second_three, …)_
    ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 8: ActiveAt, BackDoorCriterion, descendant_empty_of_childless, …)_
  ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 10: DSeparated, BackDoorCriterion, not_dsep_conf_v_marginal, …)_
  ◆ `BlockingAt` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:123`  _(also used by 1: firstBlockingIndex_min)_
  ◆ `blockingIndices` — noncomputable def · `Statlib/Causal/SCM/MoralizedGraph.lean:144`  _(also used by 1: firstBlockingIndex_min)_
  ◆ `firstBlockingIndex` — noncomputable def · `Statlib/Causal/SCM/MoralizedGraph.lean:152`  _(also used by 1: firstBlockingIndex_min)_
    ★ `blocked_iff_exists_blockingAt` — theorem · `Statlib/Causal/SCM/Theorems.lean:1527`
    ★ `isInterior_iff_mem_Icc` — theorem · `Statlib/Causal/SCM/Theorems.lean:1540`  _(also used by 1: firstBlockingIndex_min)_
  ★ `blocked_iff_blockingAt_finset` — theorem · `Statlib/Causal/SCM/Theorems.lean:1594`
  ★ `mem_blockingIndices_iff` — theorem · `Statlib/Causal/SCM/Theorems.lean:1606`  _(also used by 1: firstBlockingIndex_min)_
★ `firstBlockingIndex_sound` — theorem · `Statlib/Causal/SCM/Theorems.lean:1621` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ skeleton"]
  n2["◆ IsInterior"]
  n3["◆ IsColliderOn"]
  n4["◆ Descendant"]
  n5["◆ Blocked"]
  n6["◆ BlockingAt"]
  n7["◆ blockingIndices"]
  n8["◆ firstBlockingIndex"]
  n9["★ blocked_iff_exists_blockingAt"]
  n10["★ isInterior_iff_mem_Icc"]
  n11["★ blocked_iff_blockingAt_finset"]
  n12["★ mem_blockingIndices_iff"]
  n13["★ firstBlockingIndex_sound"]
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
  n6 --> n2
  n6 --> n3
  n6 --> n4
  n7 --> n0
  n7 --> n1
  n7 --> n6
  n8 --> n0
  n8 --> n1
  n8 --> n7
  n9 --> n0
  n9 --> n1
  n9 --> n5
  n9 --> n6
  n10 --> n0
  n10 --> n1
  n10 --> n2
  n11 --> n0
  n11 --> n1
  n11 --> n5
  n11 --> n6
  n11 --> n9
  n11 --> n10
  n12 --> n0
  n12 --> n1
  n12 --> n7
  n12 --> n6
  n13 --> n0
  n13 --> n1
  n13 --> n5
  n13 --> n8
  n13 --> n6
  n13 --> n11
  n13 --> n7
  n13 --> n12
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
