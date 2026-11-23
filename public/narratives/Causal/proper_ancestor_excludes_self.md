# Proof narrative — proper_ancestor_excludes_self

Root: **proper_ancestor_excludes_self** (lemma) `Statlib/Causal/SCM/GFormulaGraph.lean:98` · topic `Causal`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 101: chainPA, gBarXZ, branchPA, …)_
  ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 10: acyclic_chainPA, acyclic_paConfV, acyclic_of_topological_order, …)_
  ◆ `AncestorsOf` — def · `Statlib/Causal/SCM/GFormulaGraph.lean:90`  _(also used by 10: ancestorClosure, acyclic_no_self_ancestor, ancestors_strictly_below, …)_
· `proper_ancestor_excludes_self` — lemma · `Statlib/Causal/SCM/GFormulaGraph.lean:98` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["◆ AncestorsOf"]
  n3["· proper_ancestor_excludes_self"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
