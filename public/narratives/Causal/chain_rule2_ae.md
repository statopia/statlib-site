# Proof narrative — chain_rule2_ae

Root: **chain_rule2_ae** (theorem) `Statlib/Causal/SCM/DoConditionalLaws.lean:241` · topic `Causal`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `assignX` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:103`  _(also used by 8: doXJointFull, doXJointFull_condEvent, gformula_bridge_projYW, …)_
  ◆ `pM` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:123`  _(also used by 2: doXJoint, chain_rule2_pointwise)_
    ◆ `assignXM` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:108`  _(also used by 3: chain_rule2_pointwise, chainK12, markov_chain_kernel_2_eq_chainK12)_
    · `measurable_assignXM` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:111`
  ◆ `kernelYM` — noncomputable abbrev · `Statlib/Causal/SCM/DoConditionalLaws.lean:129`  _(also used by 2: doXJoint, chain_rule2_pointwise)_
★ `chain_rule2_ae` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:241` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ assignX"]
  n1["◆ pM"]
  n2["◆ assignXM"]
  n3["· measurable_assignXM"]
  n4["◆ kernelYM"]
  n5["★ chain_rule2_ae"]
  n1 --> n0
  n3 --> n2
  n4 --> n2
  n4 --> n3
  n5 --> n1
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
