# Proof narrative — obs_mixture_bridge

Root: **obs_mixture_bridge** (theorem) `Statlib/Causal/SCM/Theorems.lean:3382` · topic `Causal`
Closure: 10 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `obsY` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:76`  _(also used by 4: front_door_backdoor_over_X, front_door_adjustment_confounded, doX_outcome_law_frontdoor_adjustment, …)_
  ◆ `obsX` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:70`  _(also used by 1: FrontDoorCriterion)_
  ◆ `obsOutcomeMass` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:137`
    ◆ `doXJointConfounded` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:85`  _(also used by 4: front_door_doX_mediator_invariant, doX_outcome_law_mass_eq_confounded, doX_outcome_law_frontdoor_adjustment, …)_
  ◆ `doXOutcomeLaw` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:101`  _(also used by 2: doX_outcome_law_mass_eq_confounded, doX_outcome_law_frontdoor_adjustment)_
    ◆ `doMOutcomeKernel` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:109`  _(also used by 2: obsYLaw, obsY_law_mass)_
    ◆ `doMOutcomeLaw` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:117`
  ★ `doX_outcome_law_split_on_M` — theorem · `Statlib/Causal/SCM/Theorems.lean:3326`
  ★ `doM_outcome_law_mass` — theorem · `Statlib/Causal/SCM/Theorems.lean:3303`
★ `obs_mixture_bridge` — theorem · `Statlib/Causal/SCM/Theorems.lean:3382` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ obsY"]
  n1["◆ obsX"]
  n2["◆ obsOutcomeMass"]
  n3["◆ doXJointConfounded"]
  n4["◆ doXOutcomeLaw"]
  n5["◆ doMOutcomeKernel"]
  n6["◆ doMOutcomeLaw"]
  n7["★ doX_outcome_law_split_on_M"]
  n8["★ doM_outcome_law_mass"]
  n9["★ obs_mixture_bridge"]
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n6 --> n5
  n7 --> n4
  n7 --> n6
  n7 --> n3
  n7 --> n5
  n8 --> n6
  n8 --> n5
  n9 --> n2
  n9 --> n4
  n9 --> n1
  n9 --> n7
  n9 --> n8
  n9 --> n0
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
