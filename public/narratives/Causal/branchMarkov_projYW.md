# Proof narrative — branchMarkov_projYW

Root: **branchMarkov_projYW** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:730` · topic `Causal`
Closure: 11 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `pW` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:195`  _(also used by 5: branch_rule1_pointwise, branch_rule1_ae, pW_prob, …)_
  ◆ `IsBranchMarkov` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:395`  _(also used by 2: branchMarkov_condIndep, branchMarkov_condLaw)_
    ◆ `assignX` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:103`  _(also used by 6: pM, isFiniteMeasure_doXJointFull, doXJointFull_marginal, …)_
  ◆ `doXJointFull` — noncomputable def · `Statlib/Causal/SCM/DoConditionalLaws.lean:282`  _(also used by 9: isFiniteMeasure_doXJointFull, pin_X_ae, condIndep_of_pin, …)_
    ◆ `assignXW` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:181`  _(also used by 1: branch_rule1_pointwise)_
      · `measurable_assignXW` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:184`
    ◆ `kernelYW` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:200`  _(also used by 2: branch_rule1_pointwise, branch_rule1_ae)_
  ◆ `doXJointBranch` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:205`  _(also used by 1: branch_rule1_pointwise)_
    ★ `doXJointFull_condEvent` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:292`
  ★ `gformula_bridge_projYW` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:328`
★ `branchMarkov_projYW` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:730` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ pW"]
  n1["◆ IsBranchMarkov"]
  n2["◆ assignX"]
  n3["◆ doXJointFull"]
  n4["◆ assignXW"]
  n5["· measurable_assignXW"]
  n6["◆ kernelYW"]
  n7["◆ doXJointBranch"]
  n8["★ doXJointFull_condEvent"]
  n9["★ gformula_bridge_projYW"]
  n10["★ branchMarkov_projYW"]
  n1 --> n0
  n3 --> n2
  n5 --> n4
  n6 --> n4
  n6 --> n5
  n7 --> n0
  n7 --> n6
  n8 --> n3
  n8 --> n2
  n9 --> n0
  n9 --> n3
  n9 --> n7
  n9 --> n2
  n9 --> n8
  n9 --> n4
  n9 --> n6
  n10 --> n1
  n10 --> n3
  n10 --> n7
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
