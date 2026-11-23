# Proof narrative — fillDef_liftA

Root: **fillDef_liftA** (lemma) `Statlib/Causal/SCM/ObservationalSoundness.lean:744` · topic `Causal`
Closure: 7 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `fillDef` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:714`  _(also used by 7: measurable_fillDef, obsDAGJoint_erase_ancestral, obsDAGJoint_erase_ancestral_closure, …)_
  ◆ `liftA` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:720`  _(also used by 3: ancestralDAGJoint, obsDAGJoint_erase_ancestral, ancestralDAGJoint_moralSeparated_fiber_mass)_
  · `fillDef_of_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:724`  _(also used by 3: measurable_fillDef, obsDAGJoint_erase_ancestral, restrictCoords_fillDef)_
  · `liftA_of_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:734`  _(also used by 1: obsDAGJoint_erase_ancestral)_
  · `fillDef_of_not_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:729`  _(also used by 2: measurable_fillDef, obsDAGJoint_erase_ancestral)_
  · `liftA_of_not_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:739`  _(also used by 1: obsDAGJoint_erase_ancestral)_
· `fillDef_liftA` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:744` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ fillDef"]
  n1["◆ liftA"]
  n2["· fillDef_of_mem"]
  n3["· liftA_of_mem"]
  n4["· fillDef_of_not_mem"]
  n5["· liftA_of_not_mem"]
  n6["· fillDef_liftA"]
  n2 --> n0
  n3 --> n1
  n4 --> n0
  n5 --> n1
  n6 --> n0
  n6 --> n1
  n6 --> n2
  n6 --> n3
  n6 --> n4
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
