# Proof narrative — gBarXOverlineZW

Root: **gBarXOverlineZW** (def) `Statlib/Causal/SCM/GraphSurgery.lean:108` · topic `Causal`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 99: chainPA, gBarXZ, branchPA, …)_
  ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 7: gBarXZ, chain_skeleton_no_adj_from_2, gBarXb, …)_
      ◆ `AncestorsOf` — def · `Statlib/Causal/SCM/GFormulaGraph.lean:90`  _(also used by 10: proper_ancestor_excludes_self, acyclic_no_self_ancestor, ancestors_strictly_below, …)_
    ◆ `ancestorClosure` — def · `Statlib/Causal/SCM/GFormulaGraph.lean:109`  _(also used by 6: ancestorClosure_subset, ancestorClosure_parent_closed, obsDAGJoint_erase_ancestral_closure, …)_
  ◆ `actionRelevant` — def · `Statlib/Causal/SCM/GraphSurgery.lean:80`  _(also used by 3: actionRelevant_subset_Z, actionRelevant_disjoint_Y, actionRelevant_disjoint_Y')_
◆ `gBarXOverlineZW` — def · `Statlib/Causal/SCM/GraphSurgery.lean:108` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ cutIncoming"]
  n2["◆ AncestorsOf"]
  n3["◆ ancestorClosure"]
  n4["◆ actionRelevant"]
  n5["◆ gBarXOverlineZW"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n4 --> n3
  n4 --> n1
  n5 --> n0
  n5 --> n1
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
