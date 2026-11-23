# Proof narrative — coparents_moralized

Root: **coparents_moralized** (theorem) `Statlib/Causal/SCM/Theorems.lean:1372` · topic `Causal`
Closure: 3 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 102: chainPA, gBarXZ, branchPA, …)_
  ◆ `moralize` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:60`  _(also used by 7: ancestralDAGJoint_moralSeparated_fiber_mass, obsDAGJoint_globalMarkov, moralize_adj_iff, …)_
★ `coparents_moralized` — theorem · `Statlib/Causal/SCM/Theorems.lean:1372` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ moralize"]
  n2["★ coparents_moralized"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
