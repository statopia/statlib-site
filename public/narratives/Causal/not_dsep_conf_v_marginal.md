# Proof narrative — not_dsep_conf_v_marginal

Root: **not_dsep_conf_v_marginal** (theorem) `Statlib/Causal/SCM/ObservationalCollider.lean:283` · topic `Causal`
Closure: 15 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 98: chainPA, gBarXZ, branchPA, …)_
    ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 34: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
  ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 12: BlockingAt, collider_on_second_three, not_dsep_conf_v_given_3, …)_
  ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 9: BlockingAt, ActiveAt, collider_on_second_three, …)_
      ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 9: BlockingAt, ActiveAt, BackDoorCriterion, …)_
  ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 11: BackDoorCriterion, not_dsep_conf_v_given_3, blocked_reverse, …)_
  ◆ `DSeparated` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:113`  _(also used by 12: dsep_chain_mutilated, dsep_branch_mutilated, chain_rule2_pointwise, …)_
  ◆ `paConfV` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:84`  _(also used by 27: acyclic_paConfV, pa_conf_v_parents_1, pa_conf_v_parents_2, …)_
      ◆ `confAdj` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:97`  _(also used by 4: skeleton_pa_conf_v_adj_1, skeleton_pa_conf_v_adj_3, skeleton_adj_1_3, …)_
    · `skeleton_adj_1_0` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:166`
    · `skeleton_adj_0_2` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:168`
  ◆ `obsWalkFork` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:178`
    · `pa_conf_v_no_parents_0` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:106`
  · `not_collider_on_second_zero` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:188`  _(also used by 1: dsep_conf_v)_
★ `not_dsep_conf_v_marginal` — theorem · `Statlib/Causal/SCM/ObservationalCollider.lean:283` **← headline**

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
  n7["◆ paConfV"]
  n8["◆ confAdj"]
  n9["· skeleton_adj_1_0"]
  n10["· skeleton_adj_0_2"]
  n11["◆ obsWalkFork"]
  n12["· pa_conf_v_no_parents_0"]
  n13["· not_collider_on_second_zero"]
  n14["★ not_dsep_conf_v_marginal"]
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
  n8 --> n7
  n8 --> n1
  n9 --> n1
  n9 --> n7
  n9 --> n8
  n10 --> n1
  n10 --> n7
  n10 --> n8
  n11 --> n1
  n11 --> n7
  n11 --> n9
  n11 --> n10
  n12 --> n7
  n13 --> n1
  n13 --> n7
  n13 --> n3
  n13 --> n2
  n13 --> n12
  n14 --> n6
  n14 --> n7
  n14 --> n5
  n14 --> n11
  n14 --> n2
  n14 --> n3
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
