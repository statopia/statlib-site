# Proof narrative — obsDAGJoint_eq_obsChainJoint

Root: **obsDAGJoint_eq_obsChainJoint** (theorem) `Statlib/Causal/SCM/ObservationalChain.lean:160` · topic `Causal`
Closure: 13 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 99: gBarXZ, branchPA, gBarXb, …)_
      ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 8: proper_ancestor_excludes_self, acyclic_paConfV, acyclic_no_self_loop, …)_
    ▣ `CausalModel` — structure · `Statlib/Causal/SCM/Vocabulary.lean:76`  _(also used by 33: InducedPrefixFamily, doModel, doTopo, …)_
  ◆ `obsDAGJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:73`  _(also used by 14: doDAGJoint, doDAGJoint_globalMarkov, obsDAGJoint_eq_obsColliderJoint, …)_
    ◆ `chainPA` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:48`  _(also used by 13: gBarXZ, chain_skeleton_no_adj_from_2, chain_pa_parents_1, …)_
        ◆ `IsTopologicalOrder` — def · `Statlib/Causal/SCM/Vocabulary.lean:47`  _(also used by 2: isTopologicalOrder, HasTopologicalOrder)_
        ◆ `pathEnd` — def · `Statlib/Causal/SCM/Vocabulary.lean:39`
      ★ `acyclic_of_topological_order` — theorem · `Statlib/Causal/SCM/Theorems.lean:47`  _(also used by 4: doModel, acyclic_paConfV, suffix_mass_univ, …)_
    ★ `acyclic_chainPA` — theorem · `Statlib/Causal/SCM/DoConditionalLaws.lean:53`
  ◆ `chainCausalModel` — noncomputable def · `Statlib/Causal/SCM/ObservationalChain.lean:149`
  ◆ `obsChainJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalChain.lean:119`  _(also used by 6: isFiniteMeasure_obsChainJoint, obsChainJoint_box_mass, obsChainJoint_cross, …)_
  · `sum_congr_univ` — private lemma · `Statlib/Causal/SCM/ObservationalChain.lean:132`
★ `obsDAGJoint_eq_obsChainJoint` — theorem · `Statlib/Causal/SCM/ObservationalChain.lean:160` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["▣ CausalModel"]
  n3["◆ obsDAGJoint"]
  n4["◆ chainPA"]
  n5["◆ IsTopologicalOrder"]
  n6["◆ pathEnd"]
  n7["★ acyclic_of_topological_order"]
  n8["★ acyclic_chainPA"]
  n9["◆ chainCausalModel"]
  n10["◆ obsChainJoint"]
  n11["· sum_congr_univ"]
  n12["★ obsDAGJoint_eq_obsChainJoint"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n2
  n4 --> n0
  n5 --> n0
  n7 --> n0
  n7 --> n5
  n7 --> n1
  n7 --> n6
  n8 --> n1
  n8 --> n4
  n8 --> n7
  n9 --> n2
  n9 --> n4
  n9 --> n8
  n12 --> n3
  n12 --> n9
  n12 --> n10
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
