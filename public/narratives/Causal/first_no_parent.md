# Proof narrative — first_no_parent

Root: **first_no_parent** (theorem) `Statlib/Causal/SCM/GFormulaGraph.lean:220` · topic `Causal`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 103: chainPA, gBarXZ, branchPA, …)_
  ▣ `TopologicalEnumeration` — structure · `Statlib/Causal/SCM/GFormulaGraph.lean:202`  _(also used by 19: isTopologicalOrder, parent_index_lt, doModel, …)_
★ `first_no_parent` — theorem · `Statlib/Causal/SCM/GFormulaGraph.lean:220` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["▣ TopologicalEnumeration"]
  n2["★ first_no_parent"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
