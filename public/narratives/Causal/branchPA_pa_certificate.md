# Proof narrative — branchPA_pa_certificate

Root: **branchPA_pa_certificate** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:407` · topic `Causal`
Closure: 14 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 96: chainPA, gBarXZ, parentsIn, …)_
  ◆ `branchPA` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:147`
    ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 37: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, BlockingAt, …)_
      ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 14: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
      ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 11: BlockingAt, ActiveAt, not_collider_on_second_zero, …)_
      ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 9: BlockingAt, ActiveAt, BackDoorCriterion, …)_
    ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 12: BackDoorCriterion, not_dsep_conf_v_marginal, not_dsep_conf_v_given_3, …)_
  ◆ `DSeparated` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:113`  _(also used by 11: dsep_chain_mutilated, chain_rule2_pointwise, branch_rule1_pointwise, …)_
    ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 7: gBarXZ, chain_skeleton_no_adj_from_2, mutilate, …)_
  ◆ `gBarXb` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:153`  _(also used by 1: branch_rule1_pointwise)_
    · `no_walk_from` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:80`  _(also used by 1: dsep_chain_mutilated)_
    · `branch_skeleton_no_adj_from_2` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:161`
  · `dsep_branch_mutilated` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:168`
★ `branchPA_pa_certificate` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:407` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ branchPA"]
  n2["◆ skeleton"]
  n3["◆ IsInterior"]
  n4["◆ IsColliderOn"]
  n5["◆ Descendant"]
  n6["◆ Blocked"]
  n7["◆ DSeparated"]
  n8["◆ cutIncoming"]
  n9["◆ gBarXb"]
  n10["· no_walk_from"]
  n11["· branch_skeleton_no_adj_from_2"]
  n12["· dsep_branch_mutilated"]
  n13["★ branchPA_pa_certificate"]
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
  n7 --> n2
  n7 --> n6
  n8 --> n0
  n9 --> n0
  n9 --> n8
  n9 --> n1
  n11 --> n2
  n11 --> n9
  n11 --> n8
  n11 --> n1
  n12 --> n7
  n12 --> n9
  n12 --> n10
  n12 --> n2
  n12 --> n11
  n13 --> n1
  n13 --> n7
  n13 --> n9
  n13 --> n12
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
