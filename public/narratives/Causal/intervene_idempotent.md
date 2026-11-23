# Proof narrative — intervene_idempotent

Root: **intervene_idempotent** (theorem) `Statlib/Causal/SCM/Theorems.lean:3289` · topic `Causal`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `doKernel` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:64`  _(also used by 6: doModel, isMarkovWrt_doModel, isMarkovKernel_doModel, …)_
  ◆ `intervene` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:68`  _(also used by 5: intervene_ne, intervene_self, intervene_commutes_disjoint, …)_
★ `intervene_idempotent` — theorem · `Statlib/Causal/SCM/Theorems.lean:3289` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ doKernel"]
  n1["◆ intervene"]
  n2["★ intervene_idempotent"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
