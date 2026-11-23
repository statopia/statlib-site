# Proof narrative — initConst_snocConst

Root: **initConst_snocConst** (private lemma) `Statlib/Causal/SCM/ObservationalSoundness.lean:135` · topic `Causal`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `initConst` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:130`  _(also used by 2: snocConst_initConst, sum_split_last)_
  · `snocConst` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:127`  _(also used by 12: snocConst_initConst, snocConst_lt, snocConst_indep_last, …)_
· `initConst_snocConst` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:135` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· initConst"]
  n1["· snocConst"]
  n2["· initConst_snocConst"]
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
