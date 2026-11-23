# Proof narrative — not_blocked_iff_all_active

Root: **not_blocked_iff_all_active** (theorem) `Statlib/Causal/SCM/Theorems.lean:1549` · topic `Causal`
Closure: 8 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 98: chainPA, gBarXZ, branchPA, …)_
  ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 38: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
  ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 13: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
  ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 9: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
    ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 8: BlockingAt, BackDoorCriterion, descendant_empty_of_childless, …)_
  ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 12: DSeparated, BackDoorCriterion, not_dsep_conf_v_marginal, …)_
  ◆ `ActiveAt` — noncomputable def · `Statlib/Causal/SCM/MoralizedGraph.lean:134`
★ `not_blocked_iff_all_active` — theorem · `Statlib/Causal/SCM/Theorems.lean:1549` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ skeleton"]
  n2["◆ IsInterior"]
  n3["◆ IsColliderOn"]
  n4["◆ Descendant"]
  n5["◆ Blocked"]
  n6["◆ ActiveAt"]
  n7["★ not_blocked_iff_all_active"]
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
  n6 --> n3
  n6 --> n4
  n7 --> n0
  n7 --> n1
  n7 --> n5
  n7 --> n2
  n7 --> n6
  n7 --> n3
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
