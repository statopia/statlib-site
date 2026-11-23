# Proof narrative — obsY_law_mass

Root: **obsY_law_mass** (theorem) `Statlib/Causal/SCM/Theorems.lean:3358` · topic `Causal`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `doMOutcomeKernel` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:109`  _(also used by 3: doMOutcomeLaw, doM_outcome_law_mass, doX_outcome_law_split_on_M)_
  ◆ `obsYLaw` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:126`
  ◆ `obsY` — noncomputable def · `Statlib/Causal/SCM/FrontdoorCriterion.lean:76`  _(also used by 5: obsOutcomeMass, front_door_backdoor_over_X, front_door_adjustment_confounded, …)_
★ `obsY_law_mass` — theorem · `Statlib/Causal/SCM/Theorems.lean:3358` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ doMOutcomeKernel"]
  n1["◆ obsYLaw"]
  n2["◆ obsY"]
  n3["★ obsY_law_mass"]
  n1 --> n0
  n3 --> n1
  n3 --> n2
  n3 --> n0
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
