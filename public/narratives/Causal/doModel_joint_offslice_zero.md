# Proof narrative — doModel_joint_offslice_zero

Root: **doModel_joint_offslice_zero** (theorem) `Statlib/Causal/SCM/InterventionalSoundness.lean:170` · topic `Causal`
Closure: 17 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 96: chainPA, gBarXZ, branchPA, …)_
    ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 9: acyclic_chainPA, proper_ancestor_excludes_self, acyclic_paConfV, …)_
  ▣ `CausalModel` — structure · `Statlib/Causal/SCM/Vocabulary.lean:76`  _(also used by 29: InducedPrefixFamily, doTopo, isMarkovWrt_doModel, …)_
  ▣ `TopologicalEnumeration` — structure · `Statlib/Causal/SCM/GFormulaGraph.lean:202`  _(also used by 17: isTopologicalOrder, first_no_parent, parent_index_lt, …)_
    ◆ `obsDAGJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:73`  _(also used by 13: doDAGJoint_globalMarkov, obsDAGJoint_eq_obsChainJoint, obsDAGJoint_eq_obsColliderJoint, …)_
        ◆ `cutOutgoing` — def · `Statlib/Causal/SCM/GraphSurgery.lean:41`  _(also used by 4: gBarXZ, chain_skeleton_no_adj_from_2, cut_order_commute, …)_
        ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 8: gBarXZ, chain_skeleton_no_adj_from_2, gBarXb, …)_
      ◆ `mutilate` — def · `Statlib/Causal/SCM/GraphSurgery.lean:47`  _(also used by 4: gBarXZ, chain_skeleton_no_adj_from_2, doTopo, …)_
        ◆ `IsTopologicalOrder` — def · `Statlib/Causal/SCM/Vocabulary.lean:47`  _(also used by 2: isTopologicalOrder, HasTopologicalOrder)_
        ◆ `pathEnd` — def · `Statlib/Causal/SCM/Vocabulary.lean:39`
      ★ `acyclic_of_topological_order` — theorem · `Statlib/Causal/SCM/Theorems.lean:47`  _(also used by 4: acyclic_chainPA, acyclic_paConfV, suffix_mass_univ, …)_
  ◆ `doKernel` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:64`  _(also used by 5: isMarkovWrt_doModel, isMarkovKernel_doModel, intervene_self, …)_
  ◆ `doModel` — noncomputable def · `Statlib/Causal/SCM/InterventionalSoundness.lean:57`  _(also used by 4: isMarkovWrt_doModel, isMarkovKernel_doModel, doDAGJoint_globalMarkov, …)_
  ◆ `doDAGJoint` — noncomputable def · `Statlib/Causal/SCM/InterventionalSoundness.lean:124`  _(also used by 2: doDAGJoint_globalMarkov, isFiniteMeasure_doDAGJoint)_
  ◆ `obsDAGJointMass` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:85`  _(also used by 4: obsDAGJoint_singleton, obsDAGJoint_univ, suffix_mass_univ, …)_
  ★ `obsDAGJoint_mass` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:94`  _(also used by 4: obsDAGJoint_singleton, obsDAGJoint_univ, suffix_mass_univ, …)_
★ `doModel_joint_offslice_zero` — theorem · `Statlib/Causal/SCM/InterventionalSoundness.lean:170` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["▣ CausalModel"]
  n3["▣ TopologicalEnumeration"]
  n4["◆ obsDAGJoint"]
  n5["◆ cutOutgoing"]
  n6["◆ cutIncoming"]
  n7["◆ mutilate"]
  n8["◆ IsTopologicalOrder"]
  n9["◆ pathEnd"]
  n10["★ acyclic_of_topological_order"]
  n11["◆ doKernel"]
  n12["◆ doModel"]
  n13["◆ doDAGJoint"]
  n14["◆ obsDAGJointMass"]
  n15["★ obsDAGJoint_mass"]
  n16["★ doModel_joint_offslice_zero"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n4 --> n2
  n5 --> n0
  n6 --> n0
  n7 --> n0
  n7 --> n5
  n7 --> n6
  n8 --> n0
  n10 --> n0
  n10 --> n8
  n10 --> n1
  n10 --> n9
  n12 --> n2
  n12 --> n3
  n12 --> n7
  n12 --> n10
  n12 --> n11
  n13 --> n2
  n13 --> n3
  n13 --> n4
  n13 --> n12
  n14 --> n2
  n15 --> n2
  n15 --> n4
  n15 --> n14
  n16 --> n2
  n16 --> n3
  n16 --> n13
  n16 --> n15
  n16 --> n14
  n16 --> n12
  n16 --> n11
  class n16 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
