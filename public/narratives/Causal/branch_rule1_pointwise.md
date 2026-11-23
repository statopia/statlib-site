# Proof narrative — branch_rule1_pointwise

Root: **branch_rule1_pointwise** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:247` · topic `Causal`
Closure: 18 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 96: chainPA, gBarXZ, parentsIn, …)_
    ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 39: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
      ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 14: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
      ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 11: BlockingAt, ActiveAt, not_collider_on_second_zero, …)_
      ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 9: BlockingAt, ActiveAt, BackDoorCriterion, …)_
    ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 12: BackDoorCriterion, not_dsep_conf_v_marginal, not_dsep_conf_v_given_3, …)_
  ◆ `DSeparated` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:113`  _(also used by 12: dsep_chain_mutilated, dsep_branch_mutilated, chain_rule2_pointwise, …)_
    ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 8: gBarXZ, chain_skeleton_no_adj_from_2, branch_skeleton_no_adj_from_2, …)_
    ◆ `branchPA` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:147`  _(also used by 2: branch_skeleton_no_adj_from_2, branchPA_pa_certificate)_
  ◆ `gBarXb` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:153`  _(also used by 3: branch_skeleton_no_adj_from_2, dsep_branch_mutilated, branchPA_pa_certificate)_
  ◆ `pW` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:195`  _(also used by 6: branch_rule1_ae, gformula_bridge_projYW, IsBranchMarkov, …)_
  ◆ `assignXW` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:181`  _(also used by 1: gformula_bridge_projYW)_
      · `measurable_assignXW` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:184`
  ◆ `kernelYW` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:200`  _(also used by 2: branch_rule1_ae, gformula_bridge_projYW)_
  ◆ `doXJointBranch` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:205`  _(also used by 2: gformula_bridge_projYW, branchMarkov_projYW)_
  ◆ `doXOutcomeLawBranch` — noncomputable def · `Statlib/Causal/SCM/DoConditionalLaws.lean:211`
  · `condDistrib_compProd_at_point` — lemma · `Statlib/Causal/SCM/Theorems.lean:3578`  _(also used by 1: chain_rule2_pointwise)_
★ `branch_rule1_pointwise` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:247` **← headline**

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
  n7["◆ cutIncoming"]
  n8["◆ branchPA"]
  n9["◆ gBarXb"]
  n10["◆ pW"]
  n11["◆ assignXW"]
  n12["· measurable_assignXW"]
  n13["◆ kernelYW"]
  n14["◆ doXJointBranch"]
  n15["◆ doXOutcomeLawBranch"]
  n16["· condDistrib_compProd_at_point"]
  n17["★ branch_rule1_pointwise"]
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
  n12 --> n11
  n13 --> n11
  n13 --> n12
  n14 --> n10
  n14 --> n13
  n17 --> n6
  n17 --> n9
  n17 --> n10
  n17 --> n14
  n17 --> n15
  n17 --> n13
  n17 --> n16
  n17 --> n11
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
