# Proof narrative — dsep_chain_mutilated

Root: **dsep_chain_mutilated** (lemma) `Statlib/Causal/SCM/DoConditionalLaws.lean:92` · topic `Causal`
Closure: 15 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 94: branchPA, gBarXb, parentsIn, …)_
  ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 37: branch_skeleton_no_adj_from_2, dsep_branch_mutilated, BlockingAt, …)_
      ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 14: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
      ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 11: BlockingAt, ActiveAt, not_collider_on_second_zero, …)_
      ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 9: BlockingAt, ActiveAt, BackDoorCriterion, …)_
    ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 12: BackDoorCriterion, not_dsep_conf_v_marginal, not_dsep_conf_v_given_3, …)_
  ◆ `DSeparated` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:113`  _(also used by 12: dsep_branch_mutilated, chain_rule2_pointwise, branch_rule1_pointwise, …)_
    ◆ `cutOutgoing` — def · `Statlib/Causal/SCM/GraphSurgery.lean:41`  _(also used by 2: cut_order_commute, cut_outgoing_idempotent)_
    ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 6: gBarXb, branch_skeleton_no_adj_from_2, actionRelevant, …)_
    ◆ `mutilate` — def · `Statlib/Causal/SCM/GraphSurgery.lean:47`  _(also used by 3: doModel, doTopo, doDAGJoint_globalMarkov)_
    ◆ `chainPA` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:48`  _(also used by 13: acyclic_chainPA, chain_pa_parents_1, chain_pa_parents_2, …)_
  ◆ `gBarXZ` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:63`  _(also used by 1: chain_rule2_pointwise)_
  · `no_walk_from` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:80`  _(also used by 1: dsep_branch_mutilated)_
  · `chain_skeleton_no_adj_from_2` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:73`
· `dsep_chain_mutilated` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:92` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ skeleton"]
  n2["◆ IsInterior"]
  n3["◆ IsColliderOn"]
  n4["◆ Descendant"]
  n5["◆ Blocked"]
  n6["◆ DSeparated"]
  n7["◆ cutOutgoing"]
  n8["◆ cutIncoming"]
  n9["◆ mutilate"]
  n10["◆ chainPA"]
  n11["◆ gBarXZ"]
  n12["· no_walk_from"]
  n13["· chain_skeleton_no_adj_from_2"]
  n14["· dsep_chain_mutilated"]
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
  n8 --> n0
  n9 --> n0
  n9 --> n7
  n9 --> n8
  n10 --> n0
  n11 --> n0
  n11 --> n9
  n11 --> n10
  n11 --> n8
  n11 --> n7
  n13 --> n1
  n13 --> n11
  n13 --> n9
  n13 --> n8
  n13 --> n7
  n13 --> n10
  n14 --> n6
  n14 --> n11
  n14 --> n12
  n14 --> n1
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
