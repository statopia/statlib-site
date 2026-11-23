# Proof narrative — actionRelevant_disjoint_Y'

Root: **actionRelevant_disjoint_Y'** (lemma) `Statlib/Causal/SCM/GraphSurgery.lean:98` · topic `Causal`
Closure: 8 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 98: chainPA, gBarXZ, branchPA, …)_
  ◆ `PairwiseDisjoint4` — def · `Statlib/Causal/SCM/GraphSurgery.lean:54`  _(also used by 2: pairwiseDisjoint4_swap_left, actionRelevant_disjoint_Y)_
      ◆ `AncestorsOf` — def · `Statlib/Causal/SCM/GFormulaGraph.lean:90`  _(also used by 10: proper_ancestor_excludes_self, acyclic_no_self_ancestor, ancestors_strictly_below, …)_
    ◆ `ancestorClosure` — def · `Statlib/Causal/SCM/GFormulaGraph.lean:109`  _(also used by 6: ancestorClosure_subset, ancestorClosure_parent_closed, obsDAGJoint_erase_ancestral_closure, …)_
    ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 8: gBarXZ, chain_skeleton_no_adj_from_2, gBarXb, …)_
  ◆ `actionRelevant` — def · `Statlib/Causal/SCM/GraphSurgery.lean:80`  _(also used by 2: actionRelevant_disjoint_Y, gBarXOverlineZW)_
  · `actionRelevant_subset_Z` — lemma · `Statlib/Causal/SCM/GraphSurgery.lean:84`  _(also used by 1: actionRelevant_disjoint_Y)_
· `actionRelevant_disjoint_Y'` — lemma · `Statlib/Causal/SCM/GraphSurgery.lean:98` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ PairwiseDisjoint4"]
  n2["◆ AncestorsOf"]
  n3["◆ ancestorClosure"]
  n4["◆ cutIncoming"]
  n5["◆ actionRelevant"]
  n6["· actionRelevant_subset_Z"]
  n7["· actionRelevant_disjoint_Y'"]
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n5 --> n0
  n5 --> n3
  n5 --> n4
  n6 --> n0
  n6 --> n5
  n7 --> n0
  n7 --> n1
  n7 --> n5
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
