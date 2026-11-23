# Proof narrative — fillDef_preimage_eq_fiber

Root: **fillDef_preimage_eq_fiber** (lemma) `Statlib/Causal/SCM/ObservationalSoundness.lean:3151` · topic `Causal`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `fillDef` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:714`  _(also used by 7: fillDef_of_not_mem, fillDef_liftA, measurable_fillDef, …)_
  ◆ `restrictCoords` — def · `Statlib/Causal/SCM/ObservationalSoundness.lean:56`  _(also used by 5: doDAGJoint_globalMarkov, measurable_restrictCoords, ancestralDAGJoint_moralSeparated_fiber_mass, …)_
    · `fillDef_of_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:724`  _(also used by 3: fillDef_liftA, measurable_fillDef, obsDAGJoint_erase_ancestral)_
  · `restrictCoords_fillDef` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:3145`  _(also used by 1: obsDAGJoint_globalMarkov)_
· `fillDef_preimage_eq_fiber` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:3151` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fillDef"]
  n1["◆ restrictCoords"]
  n2["· fillDef_of_mem"]
  n3["· restrictCoords_fillDef"]
  n4["· fillDef_preimage_eq_fiber"]
  n2 --> n0
  n3 --> n1
  n3 --> n0
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
