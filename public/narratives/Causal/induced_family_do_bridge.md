# Proof narrative — induced_family_do_bridge

Root: **induced_family_do_bridge** (theorem) `Statlib/Causal/SCM/Theorems.lean:466` · topic `Causal`
Closure: 13 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 102: chainPA, gBarXZ, branchPA, …)_
    ◆ `IsAcyclic` — def · `Statlib/Causal/SCM/Vocabulary.lean:42`  _(also used by 10: acyclic_chainPA, proper_ancestor_excludes_self, acyclic_paConfV, …)_
  ▣ `CausalModel` — structure · `Statlib/Causal/SCM/Vocabulary.lean:76`  _(also used by 32: doModel, doTopo, isMarkovWrt_doModel, …)_
    ◆ `Uni` — abbrev · `Statlib/Causal/SCM/GFormula.lean:38`  _(also used by 12: uniM, gformulaJoint, parentProj, …)_
    ◆ `PrefixKernelFamily` — abbrev · `Statlib/Causal/SCM/GFormula.lean:50`  _(also used by 11: gformulaJoint, DependsOnlyOnParents, gformula_joint_markov, …)_
    ◆ `extendToAssignment` — noncomputable def · `Statlib/Causal/SCM/GFormulaGraph.lean:153`
    · `measurable_extendToAssignment` — lemma · `Statlib/Causal/SCM/GFormulaGraph.lean:158`
  ◆ `InducedPrefixFamily` — noncomputable def · `Statlib/Causal/SCM/GFormulaGraph.lean:172`
  ◆ `doKernel` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:64`  _(also used by 5: doModel, isMarkovWrt_doModel, isMarkovKernel_doModel, …)_
  ◆ `intervene` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:68`  _(also used by 4: intervene_ne, intervene_self, intervene_commutes_disjoint, …)_
  ◆ `doAt` — noncomputable def · `Statlib/Causal/SCM/Vocabulary.lean:86`  _(also used by 1: doAt_preserves_pa)_
  ◆ `interveneFamily` — noncomputable def · `Statlib/Causal/SCM/GFormula.lean:56`  _(also used by 7: gformula_pins_intervened, gformula_intervene_untouched, gformula_truncation, …)_
★ `induced_family_do_bridge` — theorem · `Statlib/Causal/SCM/Theorems.lean:466` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsAcyclic"]
  n2["▣ CausalModel"]
  n3["◆ Uni"]
  n4["◆ PrefixKernelFamily"]
  n5["◆ extendToAssignment"]
  n6["· measurable_extendToAssignment"]
  n7["◆ InducedPrefixFamily"]
  n8["◆ doKernel"]
  n9["◆ intervene"]
  n10["◆ doAt"]
  n11["◆ interveneFamily"]
  n12["★ induced_family_do_bridge"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n5 --> n3
  n6 --> n5
  n7 --> n2
  n7 --> n4
  n7 --> n5
  n7 --> n6
  n7 --> n3
  n9 --> n8
  n10 --> n2
  n10 --> n9
  n11 --> n4
  n11 --> n3
  n12 --> n2
  n12 --> n7
  n12 --> n10
  n12 --> n11
  n12 --> n9
  n12 --> n8
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
