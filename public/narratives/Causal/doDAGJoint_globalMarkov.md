# Proof narrative — doDAGJoint_globalMarkov

Root: **doDAGJoint_globalMarkov** (theorem) `Statlib/Causal/SCM/InterventionalSoundness.lean:133` · topic `Causal`
Closure: 131 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 57: chainPA, gBarXZ, branchPA, …)_
    ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 6: acyclic_chainPA, proper_ancestor_excludes_self, acyclic_paConfV, …)_
  ▣ `CausalModel` — structure · `Statlib/Causal/SCM/Vocabulary.lean:76`  _(also used by 9: InducedPrefixFamily, isFiniteMeasure_doDAGJoint, doModel_joint_offslice_zero, …)_
  ▣ `TopologicalEnumeration` — structure · `Statlib/Causal/SCM/GFormulaGraph.lean:202`  _(also used by 6: isTopologicalOrder, first_no_parent, parent_index_lt, …)_
  ◆ `IsMarkovWrt` — def · `Statlib/Causal/SCM/Vocabulary.lean:99`  _(also used by 26: isFiniteMeasure_doDAGJoint, markov_chain_kernel_1_reads, markov_chain_kernel_2_reads, …)_
  ◆ `obsDAGJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:73`  _(also used by 3: obsDAGJoint_eq_obsChainJoint, obsDAGJoint_eq_obsColliderJoint, isProbabilityMeasure_obsDAGJoint)_
        ◆ `cutOutgoing` — def · `Statlib/Causal/SCM/GraphSurgery.lean:41`  _(also used by 4: gBarXZ, chain_skeleton_no_adj_from_2, cut_order_commute, …)_
        ◆ `cutIncoming` — def · `Statlib/Causal/SCM/GraphSurgery.lean:36`  _(also used by 8: gBarXZ, chain_skeleton_no_adj_from_2, gBarXb, …)_
  ◆ `mutilate` — def · `Statlib/Causal/SCM/GraphSurgery.lean:47`  _(also used by 2: gBarXZ, chain_skeleton_no_adj_from_2)_
        ◆ `IsTopologicalOrder` — def · `Statlib/Causal/SCM/Vocabulary.lean:47`  _(also used by 2: isTopologicalOrder, HasTopologicalOrder)_
        ◆ `pathEnd` — def · `Statlib/Causal/SCM/Vocabulary.lean:39`
      ★ `acyclic_of_topological_order` — theorem · `Statlib/Causal/SCM/Theorems.lean:47`  _(also used by 2: acyclic_chainPA, acyclic_paConfV)_
    ◆ `doKernel` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:64`  _(also used by 4: doModel_joint_offslice_zero, intervene_self, induced_family_do_bridge, …)_
  ◆ `doModel` — noncomputable def · `Statlib/Causal/SCM/InterventionalSoundness.lean:57`  _(also used by 2: isFiniteMeasure_doDAGJoint, doModel_joint_offslice_zero)_
  ◆ `doDAGJoint` — noncomputable def · `Statlib/Causal/SCM/InterventionalSoundness.lean:124`  _(also used by 2: isFiniteMeasure_doDAGJoint, doModel_joint_offslice_zero)_
    ◆ `skeleton` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:45`  _(also used by 37: chain_skeleton_no_adj_from_2, dsep_chain_mutilated, branch_skeleton_no_adj_from_2, …)_
      ◆ `IsInterior` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:87`  _(also used by 13: BlockingAt, not_collider_on_second_zero, collider_on_second_three, …)_
      ◆ `IsColliderOn` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:93`  _(also used by 10: BlockingAt, ActiveAt, not_collider_on_second_zero, …)_
      ◆ `Descendant` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:79`  _(also used by 7: BlockingAt, ActiveAt, BackDoorCriterion, …)_
    ◆ `Blocked` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:103`  _(also used by 11: BackDoorCriterion, not_dsep_conf_v_marginal, not_dsep_conf_v_given_3, …)_
  ◆ `DSeparated` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:113`  _(also used by 10: dsep_chain_mutilated, dsep_branch_mutilated, chain_rule2_pointwise, …)_
  ◆ `restrictCoords` — def · `Statlib/Causal/SCM/ObservationalSoundness.lean:56`  _(also used by 1: fillDef_preimage_eq_fiber)_
  ★ `measurable_restrictCoords` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:59`
      ◆ `AncestorsOf` — def · `Statlib/Causal/SCM/GFormulaGraph.lean:90`  _(also used by 6: proper_ancestor_excludes_self, ancestors_strictly_below, parent_mem_ancestors, …)_
    ◆ `ancestorClosure` — def · `Statlib/Causal/SCM/GFormulaGraph.lean:109`  _(also used by 1: actionRelevant)_
    · `ancestorClosure_subset` — lemma · `Statlib/Causal/SCM/GFormulaGraph.lean:113`
    ◆ `fillDef` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:714`  _(also used by 2: fillDef_liftA, fillDef_preimage_eq_fiber)_
      ◆ `liftA` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:720`  _(also used by 1: fillDef_liftA)_
    ◆ `ancestralDAGJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:772`
          · `subEquivA` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:603`
          · `subEquivB` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:609`
        ◆ `aFirstPerm` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:631`
          · `aFirstPerm_pos` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:637`
          · `aFirstPerm_neg` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:644`
          · `aFirstPerm_mem_iff` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:651`
        ★ `aFirstPerm_topological_mem` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:698`
            · `subEquivA_lt_iff` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:616`
          · `aFirstPerm_lt_of_pos` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:660`
            · `subEquivB_lt_iff` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:622`
          · `aFirstPerm_lt_of_neg` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:667`
        ★ `aFirstPerm_topological` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:676`
        ◆ `StrictOrderParent` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:212`
        ◆ `reindexPa` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:453`
        · `reindexPa_strictOrder` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:459`
        ◆ `reindexAssign` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:439`
        ★ `measurable_reindexAssign` — private theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:444`
          · `reindexKernel` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:469`
        · `reindexModel` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:1369`
          · `isMarkovKernel_comap` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:236`
        · `reindexKernel_markov` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:484`
        · `reindexKernel_apply` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:476`
        · `reindexKernel_markovWrt` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:494`
            ◆ `obsDAGJointMass` — noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:85`  _(also used by 1: doModel_joint_offslice_zero)_
            ★ `obsDAGJoint_mass` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:94`  _(also used by 1: doModel_joint_offslice_zero)_
          ★ `obsDAGJoint_singleton` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:105`
        · `obsDAGJoint_reindex` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1377`
        · `eraseSuffix` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:1091`
      · `fillDef_of_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:724`  _(also used by 1: fillDef_liftA)_
        · `eraseSuffix_of_lt` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1356`
        · `fillDef_of_not_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:729`  _(also used by 1: fillDef_liftA)_
        · `eraseSuffix_of_not_lt` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1362`
        · `fin_split` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:864`
        · `liftA_of_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:734`  _(also used by 1: fillDef_liftA)_
        · `liftA_of_not_mem` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:739`  _(also used by 1: fillDef_liftA)_
        · `pinnedPrefixJoint` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:1098`
      · `measurable_fillDef` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:754`
        · `measurable_eraseSuffix` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1120`
            · `assnEquiv` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:1143`
            · `eraseSuffix_append` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1108`
          · `obsDAGJoint_fiber_erase` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1191`
            · `weight_split` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:788`
            · `prefix_vertex_const` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:811`
            · `prefix_product_const` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:832`
            ◆ `suffixPa` — private def · `Statlib/Causal/SCM/ObservationalSoundness.lean:905`
            · `suffixPa_strict_order` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:910`
            · `measurable_append_ap` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:882`
            · `suffixKernel` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:923`
            · `cardEq` — private noncomputable def · `Statlib/Causal/SCM/ObservationalSoundness.lean:856`
            · `suffixKernel_comap` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:938`
            · `suffixKernel_markov` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:947`
            · `suffixKernel_apply` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:930`
            · `suffix_isMarkovWrt` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:962`
            · `reindex_single_weight` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:510`
            · `reindex_weight_sum` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:527`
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
            · `peelKernel_apply` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:224`
            · `isMarkovWrt_castSucc` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:244`
            ★ `engine_joint_univ` — private theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:402`
            ★ `obsDAGJoint_univ` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:560`  _(also used by 1: isProbabilityMeasure_obsDAGJoint)_
            · `suffix_mass_univ` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:981`
          · `fin_core` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1037`
            · `dirac_smul_apply_lift` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1166`
          · `pinnedPrefixJoint_singleton` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1272`
          · `pinnedPrefixJoint_eq_zero` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1290`
        · `fin_map_erase` — private lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:1313`
      ★ `obsDAGJoint_erase_ancestral` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:1407`
      ★ `ancestorClosure_parent_closed` — theorem · `Statlib/Causal/SCM/GFormulaGraph.lean:123`
    ★ `obsDAGJoint_erase_ancestral_closure` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:1584`
    ◆ `SeparatedBy` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:176`
    ◆ `moralize` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:60`  _(also used by 4: parent_edge_moralized, skeleton_edge_moralized, coparents_moralized, …)_
    ◆ `paOnSubtype` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:169`
    ◆ `liftToSubtype` — def · `Statlib/Causal/SCM/MoralizedGraph.lean:183`
      ★ `moralize_adj_iff` — theorem · `Statlib/Causal/SCM/Theorems.lean:1352`
      ★ `skeleton_adj_iff` — theorem · `Statlib/Causal/SCM/Theorems.lean:1345`
      ★ `acyclic_no_self_loop` — theorem · `Statlib/Causal/SCM/Theorems.lean:65`  _(also used by 1: ancestor_moralize_reachable)_
      ★ `descendant_rev_ancestor` — theorem · `Statlib/Causal/SCM/Theorems.lean:1384`
      ★ `acyclic_no_self_ancestor` — theorem · `Statlib/Causal/SCM/Theorems.lean:401`
      ★ `ancestor_trans` — theorem · `Statlib/Causal/SCM/Theorems.lean:670`
    ★ `dseparated_to_ancestralMoral_separated` — theorem · `Statlib/Causal/SCM/Theorems.lean:1677`
    · `map_apply_of_preimage_eq` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:3161`
    ★ `condIndep_of_fiber_mass_eq` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:2320`
    · `restrictCoords_fillDef` — lemma · `Statlib/Causal/SCM/ObservationalSoundness.lean:3145`  _(also used by 1: fillDef_preimage_eq_fiber)_
    ★ `ancestralDAGJoint_moralSeparated_fiber_mass` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:1616`
  ★ `obsDAGJoint_globalMarkov` — theorem · `Statlib/Causal/SCM/ObservationalSoundness.lean:3186`
  ◆ `doTopo` — def · `Statlib/Causal/SCM/InterventionalSoundness.lean:70`  _(also used by 1: isFiniteMeasure_doDAGJoint)_
  ★ `isMarkovKernel_doModel` — theorem · `Statlib/Causal/SCM/InterventionalSoundness.lean:104`  _(also used by 1: isFiniteMeasure_doDAGJoint)_
  ★ `isMarkovWrt_doModel` — theorem · `Statlib/Causal/SCM/InterventionalSoundness.lean:82`  _(also used by 1: isFiniteMeasure_doDAGJoint)_
★ `doDAGJoint_globalMarkov` — theorem · `Statlib/Causal/SCM/InterventionalSoundness.lean:133` **← headline**

> Closure has 131 declarations — diagram omitted (cap 60).
