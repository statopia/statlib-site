# Proof narrative — branch_rule1_ae

Root: **branch_rule1_ae** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:272` · topic `Causal`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `pW` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:195`  _(also used by 7: doXJointBranch, branch_rule1_pointwise, gformula_bridge_projYW, …)_
    ◆ `assignXW` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:181`  _(also used by 2: branch_rule1_pointwise, gformula_bridge_projYW)_
    · `measurable_assignXW` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:184`
  ◆ `kernelYW` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:200`  _(also used by 3: doXJointBranch, branch_rule1_pointwise, gformula_bridge_projYW)_
★ `branch_rule1_ae` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:272` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ pW"]
  n1["◆ assignXW"]
  n2["· measurable_assignXW"]
  n3["◆ kernelYW"]
  n4["★ branch_rule1_ae"]
  n2 --> n1
  n3 --> n1
  n3 --> n2
  n4 --> n0
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
