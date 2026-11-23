# Proof narrative — dsep_conf_v

Root: **dsep_conf_v** (theorem) `Statlib/Causal/SCM/ObservationalCollider.lean:223` · topic `Causal`
Closure: 17 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 97: chainPA, gBarXZ, branchPA, …)_
  ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 33: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
    ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 12: BlockingAt, not_dsep_conf_v_marginal, not_dsep_conf_v_given_3, …)_
    ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 9: BlockingAt, ActiveAt, not_dsep_conf_v_marginal, …)_
  ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 7: BlockingAt, ActiveAt, BackDoorCriterion, …)_
    ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 12: BackDoorCriterion, not_dsep_conf_v_marginal, not_dsep_conf_v_given_3, …)_
  ◆ `DSeparated` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:113`  _(also used by 12: dsep_chain_mutilated, dsep_branch_mutilated, chain_rule2_pointwise, …)_
  ◆ `paConfV` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:84`  _(also used by 26: acyclic_paConfV, pa_conf_v_parents_1, pa_conf_v_parents_2, …)_
    ◆ `confAdj` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:97`  _(also used by 4: skeleton_adj_1_0, skeleton_adj_0_2, skeleton_adj_1_3, …)_
  · `skeleton_pa_conf_v_adj_1` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:151`
    · `pa_conf_v_no_parents_0` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:106`
  · `not_collider_on_second_zero` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:188`  _(also used by 1: not_dsep_conf_v_marginal)_
  · `descendant_empty_of_childless` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:132`
  · `pa_conf_v_no_children_3` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:125`
    · `skeleton_pa_conf_v_adj_3` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:158`
  · `collider_on_second_three` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:198`  _(also used by 1: not_dsep_conf_v_given_3)_
★ `dsep_conf_v` — theorem · `Statlib/Causal/SCM/ObservationalCollider.lean:223` **← headline**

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
  n9["· skeleton_pa_conf_v_adj_1"]
  n10["· pa_conf_v_no_parents_0"]
  n11["· not_collider_on_second_zero"]
  n12["· descendant_empty_of_childless"]
  n13["· pa_conf_v_no_children_3"]
  n14["· skeleton_pa_conf_v_adj_3"]
  n15["· collider_on_second_three"]
  n16["★ dsep_conf_v"]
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
  n10 --> n7
  n11 --> n1
  n11 --> n7
  n11 --> n3
  n11 --> n2
  n11 --> n10
  n12 --> n0
  n12 --> n4
  n13 --> n7
  n14 --> n1
  n14 --> n7
  n14 --> n8
  n15 --> n1
  n15 --> n7
  n15 --> n3
  n15 --> n2
  n15 --> n14
  n16 --> n6
  n16 --> n7
  n16 --> n1
  n16 --> n9
  n16 --> n11
  n16 --> n4
  n16 --> n12
  n16 --> n13
  n16 --> n15
  class n16 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
