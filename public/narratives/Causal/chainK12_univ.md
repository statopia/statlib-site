# Proof narrative — chainK12_univ

Root: **chainK12_univ** (lemma) `Statlib/Causal/SCM/ObservationalChain.lean:255` · topic `Causal`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `assignXM` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:108`  _(also used by 4: measurable_assignXM, kernelYM, chain_rule2_pointwise, …)_
  ◆ `chainK12` — noncomputable def · `Statlib/Causal/SCM/ObservationalChain.lean:217`  _(also used by 2: markov_chain_kernel_2_eq_chainK12, obsChainJoint_box_mass)_
· `chainK12_univ` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:255` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ assignXM"]
  n1["◆ chainK12"]
  n2["· chainK12_univ"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
