# Proof narrative — backdoor_blocks_into_x_of_parents_subset

Root: **backdoor_blocks_into_x_of_parents_subset** (theorem) `Statlib/Causal/SCM/Theorems.lean:2956` · topic `Causal`
Closure: 8 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 98: chainPA, gBarXZ, branchPA, …)_
  ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 10: acyclic_chainPA, proper_ancestor_excludes_self, acyclic_paConfV, …)_
  ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 39: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
    ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 14: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
    ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 11: BlockingAt, ActiveAt, not_collider_on_second_zero, …)_
    ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 9: BlockingAt, ActiveAt, BackDoorCriterion, …)_
  ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 12: DSeparated, BackDoorCriterion, not_dsep_conf_v_marginal, …)_
★ `backdoor_blocks_into_x_of_parents_subset` — theorem · `Statlib/Causal/SCM/Theorems.lean:2956` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["◆ skeleton"]
  n3["◆ IsInterior"]
  n4["◆ IsColliderOn"]
  n5["◆ Descendant"]
  n6["◆ Blocked"]
  n7["★ backdoor_blocks_into_x_of_parents_subset"]
  n1 --> n0
  n2 --> n0
  n4 --> n0
  n4 --> n2
  n4 --> n3
  n5 --> n0
  n6 --> n0
  n6 --> n2
  n6 --> n3
  n6 --> n4
  n6 --> n5
  n7 --> n0
  n7 --> n1
  n7 --> n2
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
