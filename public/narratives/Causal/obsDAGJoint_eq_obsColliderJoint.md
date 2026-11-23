# Proof narrative — obsDAGJoint_eq_obsColliderJoint

Root: **obsDAGJoint_eq_obsColliderJoint** (theorem) `Statlib/Causal/SCM/ObservationalCollider.lean:386` · topic `Causal`
Closure: 13 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 99: chainPA, gBarXZ, branchPA, …)_
      ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 8: acyclic_chainPA, proper_ancestor_excludes_self, acyclic_no_self_loop, …)_
    ▣ `CausalModel` — structure · `Statlib/Causal/SCM/Vocabulary.lean:76`  _(also used by 33: InducedPrefixFamily, doModel, doTopo, …)_
  ◆ `obsDAGJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:73`  _(also used by 14: doDAGJoint, doDAGJoint_globalMarkov, obsDAGJoint_eq_obsChainJoint, …)_
    ◆ `paConfV` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:84`  _(also used by 32: confAdj, pa_conf_v_no_parents_0, pa_conf_v_parents_1, …)_
        ◆ `IsTopologicalOrder` — def · `Statlib/Causal/SCM/Vocabulary.lean:47`  _(also used by 2: isTopologicalOrder, HasTopologicalOrder)_
        ◆ `pathEnd` — def · `Statlib/Causal/SCM/Vocabulary.lean:39`
      ★ `acyclic_of_topological_order` — theorem · `Statlib/Causal/SCM/Theorems.lean:47`  _(also used by 4: acyclic_chainPA, doModel, suffix_mass_univ, …)_
    ★ `acyclic_paConfV` — theorem · `Statlib/Causal/SCM/ObservationalCollider.lean:90`
  ◆ `confVCausalModel` — noncomputable def · `Statlib/Causal/SCM/ObservationalCollider.lean:374`
  ◆ `obsColliderJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalCollider.lean:344`  _(also used by 6: isFiniteMeasure_obsColliderJoint, obsCollider_box_mass, obsCollider_cross, …)_
  · `sum_congr_univ` — private lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:357`
★ `obsDAGJoint_eq_obsColliderJoint` — theorem · `Statlib/Causal/SCM/ObservationalCollider.lean:386` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["▣ CausalModel"]
  n3["◆ obsDAGJoint"]
  n4["◆ paConfV"]
  n5["◆ IsTopologicalOrder"]
  n6["◆ pathEnd"]
  n7["★ acyclic_of_topological_order"]
  n8["★ acyclic_paConfV"]
  n9["◆ confVCausalModel"]
  n10["◆ obsColliderJoint"]
  n11["· sum_congr_univ"]
  n12["★ obsDAGJoint_eq_obsColliderJoint"]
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
