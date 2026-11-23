# Proof narrative — obs_chain_CI

Root: **obs_chain_CI** (theorem) `Statlib/Causal/SCM/ObservationalChain.lean:834` · topic `Causal`
Closure: 31 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 101: gBarXZ, branchPA, gBarXb, …)_
  ◆ `IsMarkovWrt` — def · `Statlib/Causal/SCM/Vocabulary.lean:99`  _(also used by 35: isMarkovWrt_doModel, doDAGJoint_globalMarkov, isFiniteMeasure_doDAGJoint, …)_
  ◆ `chainPA` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:48`  _(also used by 4: acyclic_chainPA, gBarXZ, chain_skeleton_no_adj_from_2, …)_
  ◆ `obsChainJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalChain.lean:119`  _(also used by 2: obsDAGJoint_eq_obsChainJoint, isFiniteMeasure_obsChainJoint)_
  ◆ `chainCond1` — private def · `Statlib/Causal/SCM/ObservationalChain.lean:446`
    ◆ `chainFiber1` — private def · `Statlib/Causal/SCM/ObservationalChain.lean:450`
          · `fiber_const_comap` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:416`
          · `lintegral_condExpKernel_fiber` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:466`
        · `condExpKernel_fiber_mul` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:568`
      · `condExpKernel_fiber_div` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:620`
            ◆ `assignX` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:103`  _(also used by 7: pM, doXJointFull, doXJointFull_condEvent, …)_
          ◆ `chainK01` — noncomputable def · `Statlib/Causal/SCM/ObservationalChain.lean:209`
          ◆ `obsA01` — noncomputable def · `Statlib/Causal/SCM/ObservationalChain.lean:300`
            ◆ `assignXM` — def · `Statlib/Causal/SCM/DoConditionalLaws.lean:108`  _(also used by 3: measurable_assignXM, kernelYM, chain_rule2_pointwise)_
          ◆ `chainK12` — noncomputable def · `Statlib/Causal/SCM/ObservationalChain.lean:217`  _(also used by 1: chainK12_univ)_
          · `obs_box_indicator` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:309`
            ★ `markov_reads_unique_parent` — theorem · `Statlib/Causal/SCM/Theorems.lean:3447`  _(also used by 2: conf_v_kernel_1_reads, conf_v_kernel_2_reads)_
            · `chain_pa_parents_1` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:105`
            · `markov_chain_kernel_1_reads` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:223`
          · `markov_chain_kernel_1_eq_chainK01` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:239`
            · `chain_pa_parents_2` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:108`
            · `markov_chain_kernel_2_reads` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:231`
          · `markov_chain_kernel_2_eq_chainK12` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:247`
          · `sum_a1_pin` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:262`
          · `measure_eq_sum_singletons` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:561`  _(also used by 3: doXJointFull_marginal, sum_singleton_mass_univ, peel_mass)_
        ★ `obsChainJoint_box_mass` — theorem · `Statlib/Causal/SCM/ObservationalChain.lean:325`
      ★ `obsChainJoint_cross` — theorem · `Statlib/Causal/SCM/ObservationalChain.lean:377`
      · `ennreal_div_prod_eq` — private lemma · `Statlib/Causal/SCM/ObservationalChain.lean:640`
    · `obsChainJoint_fiber_ci` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:661`
  · `obsChainJoint_ae_indep` — lemma · `Statlib/Causal/SCM/ObservationalChain.lean:748`
★ `obs_chain_CI` — theorem · `Statlib/Causal/SCM/ObservationalChain.lean:834` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsMarkovWrt"]
  n2["◆ chainPA"]
  n3["◆ obsChainJoint"]
  n4["◆ chainCond1"]
  n5["◆ chainFiber1"]
  n6["· fiber_const_comap"]
  n7["· lintegral_condExpKernel_fiber"]
  n8["· condExpKernel_fiber_mul"]
  n9["· condExpKernel_fiber_div"]
  n10["◆ assignX"]
  n11["◆ chainK01"]
  n12["◆ obsA01"]
  n13["◆ assignXM"]
  n14["◆ chainK12"]
  n15["· obs_box_indicator"]
  n16["★ markov_reads_unique_parent"]
  n17["· chain_pa_parents_1"]
  n18["· markov_chain_kernel_1_reads"]
  n19["· markov_chain_kernel_1_eq_chainK01"]
  n20["· chain_pa_parents_2"]
  n21["· markov_chain_kernel_2_reads"]
  n22["· markov_chain_kernel_2_eq_chainK12"]
  n23["· sum_a1_pin"]
  n24["· measure_eq_sum_singletons"]
  n25["★ obsChainJoint_box_mass"]
  n26["★ obsChainJoint_cross"]
  n27["· ennreal_div_prod_eq"]
  n28["· obsChainJoint_fiber_ci"]
  n29["· obsChainJoint_ae_indep"]
  n30["★ obs_chain_CI"]
  n1 --> n0
  n2 --> n0
  n7 --> n5
  n7 --> n4
  n8 --> n4
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n9 --> n5
  n9 --> n4
  n9 --> n8
  n11 --> n10
  n12 --> n11
  n14 --> n13
  n16 --> n0
  n16 --> n1
  n17 --> n2
  n18 --> n1
  n18 --> n2
  n18 --> n16
  n18 --> n17
  n19 --> n1
  n19 --> n2
  n19 --> n11
  n19 --> n18
  n19 --> n10
  n20 --> n2
  n21 --> n1
  n21 --> n2
  n21 --> n16
  n21 --> n20
  n22 --> n1
  n22 --> n2
  n22 --> n14
  n22 --> n21
  n22 --> n13
  n25 --> n1
  n25 --> n2
  n25 --> n3
  n25 --> n12
  n25 --> n14
  n25 --> n11
  n25 --> n15
  n25 --> n19
  n25 --> n22
  n25 --> n23
  n25 --> n24
  n26 --> n1
  n26 --> n2
  n26 --> n3
  n26 --> n25
  n28 --> n1
  n28 --> n2
  n28 --> n3
  n28 --> n5
  n28 --> n4
  n28 --> n9
  n28 --> n26
  n28 --> n27
  n29 --> n1
  n29 --> n2
  n29 --> n3
  n29 --> n4
  n29 --> n5
  n29 --> n28
  n30 --> n1
  n30 --> n2
  n30 --> n3
  n30 --> n4
  n30 --> n29
  class n30 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
