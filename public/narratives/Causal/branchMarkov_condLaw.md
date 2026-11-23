# Proof narrative — branchMarkov_condLaw

Root: **branchMarkov_condLaw** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:757` · topic `Causal`
Closure: 12 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `pW` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:195`  _(also used by 5: doXJointBranch, branch_rule1_pointwise, branch_rule1_ae, …)_
  ◆ `IsBranchMarkov` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:395`  _(also used by 1: branchMarkov_projYW)_
    ◆ `assignX` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:103`  _(also used by 6: pM, doXJointFull_condEvent, gformula_bridge_projYW, …)_
  ◆ `doXJointFull` — noncomputable def · `Statlib/Causal/SCM/DoConditionalLaws.lean:282`  _(also used by 7: doXJointFull_condEvent, gformula_bridge_projYW, isFiniteMeasure_doXJointFull, …)_
    ★ `condIndep_of_pin` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:474`  _(also used by 1: condIndep_of_do)_
        · `box_indicator_eq` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:623`
        · `sum_pin_eq` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:589`
        · `measure_eq_sum_singletons` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:561`  _(also used by 3: obsChainJoint_box_mass, sum_singleton_mass_univ, peel_mass)_
      ★ `doXJointFull_marginal` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:638`
    ★ `pin_via_marginal` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:685`
  ★ `branchMarkov_condIndep` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:713`
★ `branchMarkov_condLaw` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:757` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ pW"]
  n1["◆ IsBranchMarkov"]
  n2["◆ assignX"]
  n3["◆ doXJointFull"]
  n4["★ condIndep_of_pin"]
  n5["· box_indicator_eq"]
  n6["· sum_pin_eq"]
  n7["· measure_eq_sum_singletons"]
  n8["★ doXJointFull_marginal"]
  n9["★ pin_via_marginal"]
  n10["★ branchMarkov_condIndep"]
  n11["★ branchMarkov_condLaw"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n8 --> n0
  n8 --> n3
  n8 --> n2
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n9 --> n0
  n9 --> n3
  n9 --> n2
  n9 --> n8
  n10 --> n1
  n10 --> n3
  n10 --> n4
  n10 --> n9
  n11 --> n1
  n11 --> n3
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
