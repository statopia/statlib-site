# Proof narrative — chain_rule2_pointwise

Root: **chain_rule2_pointwise** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:216` · topic `Causal`
Closure: 21 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 94: branchPA, gBarXb, parentsIn, …)_
    ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 39: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
      ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 14: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
      ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 11: BlockingAt, ActiveAt, not_collider_on_second_zero, …)_
      ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 9: BlockingAt, ActiveAt, BackDoorCriterion, …)_
    ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 12: BackDoorCriterion, not_dsep_conf_v_marginal, not_dsep_conf_v_given_3, …)_
  ◆ `DSeparated` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:113`  _(also used by 12: dsep_chain_mutilated, dsep_branch_mutilated, branch_rule1_pointwise, …)_
    ◆ `cutOutgoing` — def · `Statlib/Causal/SCM/GraphSurgery.lean:41`  _(also used by 3: chain_skeleton_no_adj_from_2, cut_order_commute, cut_outgoing_idempotent)_
    ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 7: chain_skeleton_no_adj_from_2, gBarXb, branch_skeleton_no_adj_from_2, …)_
    ◆ `mutilate` — def · `Statlib/Causal/SCM/GraphSurgery.lean:47`  _(also used by 4: chain_skeleton_no_adj_from_2, doModel, doTopo, …)_
    ◆ `chainPA` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:48`  _(also used by 14: acyclic_chainPA, chain_skeleton_no_adj_from_2, chain_pa_parents_1, …)_
  ◆ `gBarXZ` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:63`  _(also used by 2: chain_skeleton_no_adj_from_2, dsep_chain_mutilated)_
    ◆ `assignX` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:103`  _(also used by 8: doXJointFull, doXJointFull_condEvent, gformula_bridge_projYW, …)_
  ◆ `pM` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:123`  _(also used by 1: chain_rule2_ae)_
  ◆ `assignXM` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:108`  _(also used by 2: chainK12, markov_chain_kernel_2_eq_chainK12)_
      · `measurable_assignXM` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:111`
  ◆ `kernelYM` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:129`  _(also used by 1: chain_rule2_ae)_
  ◆ `doXJoint` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:135`
  ◆ `doMXJointLaw` — noncomputable def · `Statlib/Causal/SCM/DoConditionalLaws.lean:140`
  · `condDistrib_compProd_at_point` — lemma · `Statlib/Causal/SCM/Theorems.lean:3578`  _(also used by 1: branch_rule1_pointwise)_
★ `chain_rule2_pointwise` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:216` **← headline**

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
  n12["◆ assignX"]
  n13["◆ pM"]
  n14["◆ assignXM"]
  n15["· measurable_assignXM"]
  n16["◆ kernelYM"]
  n17["◆ doXJoint"]
  n18["◆ doMXJointLaw"]
  n19["· condDistrib_compProd_at_point"]
  n20["★ chain_rule2_pointwise"]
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
  n13 --> n12
  n15 --> n14
  n16 --> n14
  n16 --> n15
  n17 --> n13
  n17 --> n16
  n20 --> n6
  n20 --> n11
  n20 --> n13
  n20 --> n17
  n20 --> n18
  n20 --> n16
  n20 --> n19
  n20 --> n14
  class n20 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
