# Proof narrative — isTopologicalOrder

Root: **isTopologicalOrder** (theorem) `Statlib/Causal/SCM/GFormulaGraph.lean:212` · topic `Causal`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 102: chainPA, gBarXZ, branchPA, …)_
  ▣ `TopologicalEnumeration` — structure · `Statlib/Causal/SCM/GFormulaGraph.lean:202`  _(also used by 19: first_no_parent, parent_index_lt, doModel, …)_
  ◆ `IsTopologicalOrder` — def · `Statlib/Causal/SCM/Vocabulary.lean:47`  _(also used by 2: acyclic_of_topological_order, HasTopologicalOrder)_
★ `isTopologicalOrder` — theorem · `Statlib/Causal/SCM/GFormulaGraph.lean:212` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["▣ TopologicalEnumeration"]
  n2["◆ IsTopologicalOrder"]
  n3["★ isTopologicalOrder"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
