# Proof narrative — doAt_preserves_pa

Root: **doAt_preserves_pa** (theorem) `Statlib/Causal/SCM/Theorems.lean:97` · topic `Causal`
Closure: 7 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 102: chainPA, gBarXZ, branchPA, …)_
    ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 10: acyclic_chainPA, proper_ancestor_excludes_self, acyclic_paConfV, …)_
  ▣ `CausalModel` — structure · `Statlib/Causal/SCM/Vocabulary.lean:76`  _(also used by 33: InducedPrefixFamily, doModel, doTopo, …)_
      ◆ `doKernel` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:64`  _(also used by 6: doModel, isMarkovWrt_doModel, isMarkovKernel_doModel, …)_
    ◆ `intervene` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:68`  _(also used by 5: intervene_ne, intervene_self, intervene_commutes_disjoint, …)_
  ◆ `doAt` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:86`  _(also used by 1: induced_family_do_bridge)_
★ `doAt_preserves_pa` — theorem · `Statlib/Causal/SCM/Theorems.lean:97` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["▣ CausalModel"]
  n3["◆ doKernel"]
  n4["◆ intervene"]
  n5["◆ doAt"]
  n6["★ doAt_preserves_pa"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n5 --> n2
  n5 --> n4
  n6 --> n2
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
