# Proof narrative — isFiniteMeasure_doDAGJoint

Root: **isFiniteMeasure_doDAGJoint** (theorem) `Statlib/Causal/SCM/InterventionalSoundness.lean:154` · topic `Causal`
Closure: 52 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 84: chainPA, gBarXZ, branchPA, …)_
    ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 9: acyclic_chainPA, proper_ancestor_excludes_self, acyclic_paConfV, …)_
  ▣ `CausalModel` — structure · `Statlib/Causal/SCM/Vocabulary.lean:76`  _(also used by 23: InducedPrefixFamily, doDAGJoint_globalMarkov, doModel_joint_offslice_zero, …)_
  ▣ `TopologicalEnumeration` — structure · `Statlib/Causal/SCM/GFormulaGraph.lean:202`  _(also used by 11: isTopologicalOrder, first_no_parent, parent_index_lt, …)_
  ◆ `IsMarkovWrt` — def · `Statlib/Causal/SCM/Vocabulary.lean:99`  _(also used by 35: doDAGJoint_globalMarkov, markov_chain_kernel_1_reads, markov_chain_kernel_2_reads, …)_
    ◆ `obsDAGJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:73`  _(also used by 11: doDAGJoint_globalMarkov, obsDAGJoint_eq_obsChainJoint, obsDAGJoint_eq_obsColliderJoint, …)_
        ◆ `cutOutgoing` — def · `Statlib/Causal/SCM/GraphSurgery.lean:41`  _(also used by 4: gBarXZ, chain_skeleton_no_adj_from_2, cut_order_commute, …)_
        ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 8: gBarXZ, chain_skeleton_no_adj_from_2, gBarXb, …)_
    ◆ `mutilate` — def · `Statlib/Causal/SCM/GraphSurgery.lean:47`  _(also used by 3: gBarXZ, chain_skeleton_no_adj_from_2, doDAGJoint_globalMarkov)_
        ◆ `IsTopologicalOrder` — def · `Statlib/Causal/SCM/Vocabulary.lean:47`  _(also used by 2: isTopologicalOrder, HasTopologicalOrder)_
        ◆ `pathEnd` — def · `Statlib/Causal/SCM/Vocabulary.lean:39`
      ★ `acyclic_of_topological_order` — theorem · `Statlib/Causal/SCM/Theorems.lean:47`  _(also used by 4: acyclic_chainPA, acyclic_paConfV, suffix_mass_univ, …)_
    ◆ `doKernel` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:64`  _(also used by 4: doModel_joint_offslice_zero, intervene_self, induced_family_do_bridge, …)_
  ◆ `doModel` — noncomputable def · `Statlib/Causal/SCM/InterventionalSoundness.lean:57`  _(also used by 2: doDAGJoint_globalMarkov, doModel_joint_offslice_zero)_
  ◆ `doDAGJoint` — noncomputable def · `Statlib/Causal/SCM/InterventionalSoundness.lean:124`  _(also used by 2: doDAGJoint_globalMarkov, doModel_joint_offslice_zero)_
      ◆ `obsDAGJointMass` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:85`  _(also used by 4: doModel_joint_offslice_zero, obsDAGJoint_singleton, suffix_mass_univ, …)_
      ★ `obsDAGJoint_mass` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:94`  _(also used by 4: doModel_joint_offslice_zero, obsDAGJoint_singleton, suffix_mass_univ, …)_
        ◆ `reindexAssign` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:439`  _(also used by 2: obsDAGJoint_reindex, obsDAGJoint_erase_ancestral)_
        ★ `measurable_reindexAssign` — private theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:444`  _(also used by 2: obsDAGJoint_reindex, obsDAGJoint_erase_ancestral)_
      · `reindexKernel` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:469`  _(also used by 1: reindexModel)_
        · `reindexKernel_apply` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:476`  _(also used by 2: obsDAGJoint_reindex, obsDAGJoint_erase_ancestral)_
        · `reindex_single_weight` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:510`
      · `reindex_weight_sum` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:527`
        ◆ `StrictOrderParent` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:212`  _(also used by 3: reindexModel, obsDAGJoint_reindex, obsDAGJoint_erase_ancestral)_
        · `snocConst` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:127`  _(also used by 1: initConst_snocConst)_
            · `snocConst_lt` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:170`
        · `measurable_snocConst` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:187`
        · `peelKernel` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:218`
            · `snocConst_indep_last` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:179`
          · `last_kernel_indep` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:265`
          · `measure_eq_sum_singletons` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:561`  _(also used by 3: doXJointFull_marginal, obsChainJoint_box_mass, sum_singleton_mass_univ)_
          · `prefix_kernel_indep` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:276`
            · `initConst` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:130`  _(also used by 1: initConst_snocConst)_
            · `snocConst_initConst` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:142`
          · `sum_split_last` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:290`
        · `peel_mass` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:318`
        ◆ `paCastSucc` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:215`
        · `strictOrderParent_castSucc` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:229`
        · `isMarkovKernel_comap` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:236`
          · `peelKernel_apply` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:224`
        · `isMarkovWrt_castSucc` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:244`
      ★ `engine_joint_univ` — private theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:402`
      ◆ `reindexPa` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:453`  _(also used by 3: reindexModel, obsDAGJoint_reindex, obsDAGJoint_erase_ancestral)_
      · `reindexPa_strictOrder` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:459`  _(also used by 1: obsDAGJoint_erase_ancestral)_
      · `reindexKernel_markov` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:484`  _(also used by 1: obsDAGJoint_erase_ancestral)_
      · `reindexKernel_markovWrt` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:494`  _(also used by 1: obsDAGJoint_erase_ancestral)_
    ★ `obsDAGJoint_univ` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:560`  _(also used by 1: suffix_mass_univ)_
  ★ `isProbabilityMeasure_obsDAGJoint` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:586`
  ◆ `doTopo` — def · `Statlib/Causal/SCM/InterventionalSoundness.lean:70`  _(also used by 1: doDAGJoint_globalMarkov)_
  ★ `isMarkovKernel_doModel` — theorem · `Statlib/Causal/SCM/InterventionalSoundness.lean:104`  _(also used by 1: doDAGJoint_globalMarkov)_
  ★ `isMarkovWrt_doModel` — theorem · `Statlib/Causal/SCM/InterventionalSoundness.lean:82`  _(also used by 1: doDAGJoint_globalMarkov)_
★ `isFiniteMeasure_doDAGJoint` — theorem · `Statlib/Causal/SCM/InterventionalSoundness.lean:154` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["▣ CausalModel"]
  n3["▣ TopologicalEnumeration"]
  n4["◆ IsMarkovWrt"]
  n5["◆ obsDAGJoint"]
  n6["◆ cutOutgoing"]
  n7["◆ cutIncoming"]
  n8["◆ mutilate"]
  n9["◆ IsTopologicalOrder"]
  n10["◆ pathEnd"]
  n11["★ acyclic_of_topological_order"]
  n12["◆ doKernel"]
  n13["◆ doModel"]
  n14["◆ doDAGJoint"]
  n15["◆ obsDAGJointMass"]
  n16["★ obsDAGJoint_mass"]
  n17["◆ reindexAssign"]
  n18["★ measurable_reindexAssign"]
  n19["· reindexKernel"]
  n20["· reindexKernel_apply"]
  n21["· reindex_single_weight"]
  n22["· reindex_weight_sum"]
  n23["◆ StrictOrderParent"]
  n24["· snocConst"]
  n25["· snocConst_lt"]
  n26["· measurable_snocConst"]
  n27["· peelKernel"]
  n28["· snocConst_indep_last"]
  n29["· last_kernel_indep"]
  n30["· measure_eq_sum_singletons"]
  n31["· prefix_kernel_indep"]
  n32["· initConst"]
  n33["· snocConst_initConst"]
  n34["· sum_split_last"]
  n35["· peel_mass"]
  n36["◆ paCastSucc"]
  n37["· strictOrderParent_castSucc"]
  n38["· isMarkovKernel_comap"]
  n39["· peelKernel_apply"]
  n40["· isMarkovWrt_castSucc"]
  n41["★ engine_joint_univ"]
  n42["◆ reindexPa"]
  n43["· reindexPa_strictOrder"]
  n44["· reindexKernel_markov"]
  n45["· reindexKernel_markovWrt"]
  n46["★ obsDAGJoint_univ"]
  n47["★ isProbabilityMeasure_obsDAGJoint"]
  n48["◆ doTopo"]
  n49["★ isMarkovKernel_doModel"]
  n50["★ isMarkovWrt_doModel"]
  n51["★ isFiniteMeasure_doDAGJoint"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n4 --> n0
  n5 --> n2
  n6 --> n0
  n7 --> n0
  n8 --> n0
  n8 --> n6
  n8 --> n7
  n9 --> n0
  n11 --> n0
  n11 --> n9
  n11 --> n1
  n11 --> n10
  n13 --> n2
  n13 --> n3
  n13 --> n8
  n13 --> n11
  n13 --> n12
  n14 --> n2
  n14 --> n3
  n14 --> n5
  n14 --> n13
  n15 --> n2
  n16 --> n2
  n16 --> n5
  n16 --> n15
  n18 --> n17
  n19 --> n17
  n19 --> n18
  n20 --> n19
  n20 --> n17
  n21 --> n17
  n21 --> n19
  n21 --> n20
  n22 --> n2
  n22 --> n19
  n22 --> n17
  n22 --> n21
  n23 --> n0
  n25 --> n24
  n26 --> n24
  n26 --> n25
  n27 --> n24
  n27 --> n26
  n28 --> n24
  n28 --> n25
  n29 --> n0
  n29 --> n23
  n29 --> n4
  n29 --> n24
  n29 --> n28
  n31 --> n0
  n31 --> n23
  n31 --> n4
  n31 --> n24
  n31 --> n28
  n33 --> n24
  n33 --> n32
  n34 --> n24
  n34 --> n32
  n34 --> n33
  n35 --> n0
  n35 --> n23
  n35 --> n4
  n35 --> n27
  n35 --> n24
  n35 --> n29
  n35 --> n30
  n35 --> n31
  n35 --> n34
  n36 --> n0
  n37 --> n0
  n37 --> n23
  n37 --> n36
  n39 --> n27
  n39 --> n24
  n40 --> n0
  n40 --> n23
  n40 --> n4
  n40 --> n36
  n40 --> n27
  n40 --> n39
  n40 --> n24
  n41 --> n0
  n41 --> n23
  n41 --> n4
  n41 --> n27
  n41 --> n35
  n41 --> n36
  n41 --> n37
  n41 --> n38
  n41 --> n24
  n41 --> n26
  n41 --> n40
  n42 --> n0
  n43 --> n0
  n43 --> n3
  n43 --> n23
  n43 --> n42
  n44 --> n19
  n44 --> n38
  n44 --> n17
  n44 --> n18
  n45 --> n0
  n45 --> n4
  n45 --> n42
  n45 --> n19
  n45 --> n20
  n45 --> n17
  n46 --> n2
  n46 --> n3
  n46 --> n4
  n46 --> n5
  n46 --> n16
  n46 --> n15
  n46 --> n22
  n46 --> n41
  n46 --> n42
  n46 --> n19
  n46 --> n43
  n46 --> n44
  n46 --> n45
  n47 --> n2
  n47 --> n3
  n47 --> n4
  n47 --> n5
  n47 --> n46
  n48 --> n2
  n48 --> n3
  n48 --> n8
  n49 --> n2
  n49 --> n3
  n49 --> n13
  n49 --> n12
  n50 --> n2
  n50 --> n3
  n50 --> n4
  n50 --> n13
  n50 --> n12
  n51 --> n2
  n51 --> n3
  n51 --> n4
  n51 --> n14
  n51 --> n47
  n51 --> n13
  n51 --> n48
  n51 --> n49
  n51 --> n50
  class n51 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
