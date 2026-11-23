# Proof narrative — condIndep_of_do

Root: **condIndep_of_do** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:544` · topic `Causal`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `assignX` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:103`  _(also used by 8: pM, doXJointFull_condEvent, gformula_bridge_projYW, …)_
  ◆ `doXJointFull` — noncomputable def · `Statlib/Causal/SCM/DoConditionalLaws.lean:282`  _(also used by 9: doXJointFull_condEvent, gformula_bridge_projYW, isFiniteMeasure_doXJointFull, …)_
  ★ `condIndep_of_pin` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:474`  _(also used by 1: branchMarkov_condIndep)_
  ★ `pin_X_ae` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:453`  _(also used by 1: branchMarkov_condLaw_pinX)_
★ `condIndep_of_do` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:544` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ assignX"]
  n1["◆ doXJointFull"]
  n2["★ condIndep_of_pin"]
  n3["★ pin_X_ae"]
  n4["★ condIndep_of_do"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
