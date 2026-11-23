# Proof narrative — obs_collider_CI

Root: **obs_collider_CI** (theorem) `Statlib/Causal/SCM/ObservationalCollider.lean:1071` · topic `Causal`
Closure: 37 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `ParentMap` — abbrev · `Statlib/Causal/SCM/Vocabulary.lean:36`  _(also used by 100: chainPA, gBarXZ, branchPA, …)_
  ◆ `IsMarkovWrt` — def · `Statlib/Causal/SCM/Vocabulary.lean:99`  _(also used by 30: isMarkovWrt_doModel, doDAGJoint_globalMarkov, isFiniteMeasure_doDAGJoint, …)_
  ◆ `paConfV` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:84`  _(also used by 18: acyclic_paConfV, confAdj, pa_conf_v_no_parents_0, …)_
  ◆ `obsColliderJoint` — noncomputable def · `Statlib/Causal/SCM/ObservationalCollider.lean:344`  _(also used by 2: obsDAGJoint_eq_obsColliderJoint, isFiniteMeasure_obsColliderJoint)_
  ◆ `confCond0` — private def · `Statlib/Causal/SCM/ObservationalCollider.lean:736`
    ◆ `confFiber0` — private def · `Statlib/Causal/SCM/ObservationalCollider.lean:740`
          · `conf_fiber_const` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:707`
          · `conf_lintegral_condExpKernel_fiber` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:748`
        · `conf_condExpKernel_fiber_mul` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:834`
      · `conf_condExpKernel_fiber_div` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:879`
          ◆ `assignW` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:332`
          ◆ `colliderXBlock` — noncomputable def · `Statlib/Causal/SCM/ObservationalCollider.lean:558`
          ◆ `colliderYBlock` — noncomputable def · `Statlib/Causal/SCM/ObservationalCollider.lean:567`
          ◆ `assignXY` — def · `Statlib/Causal/SCM/ObservationalCollider.lean:335`
            · `measure_eq_sum_singletons` — lemma · `Statlib/Causal/SCM/DoConditionalLaws.lean:561`  _(also used by 3: doXJointFull_marginal, obsChainJoint_box_mass, peel_mass)_
          · `sum_singleton_mass_univ` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:535`
          · `coll_box_indicator` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:544`
            ★ `markov_reads_unique_parent` — theorem · `Statlib/Causal/SCM/Theorems.lean:3447`  _(also used by 2: markov_chain_kernel_1_reads, markov_chain_kernel_2_reads)_
            · `pa_conf_v_parents_1` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:110`
            · `conf_v_kernel_1_reads` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:417`
            · `conf_v_kernel_1_eq_assignW` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:450`
          · `conf_v_kernel_1_eq_w` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:472`
            · `pa_conf_v_parents_2` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:114`
            · `conf_v_kernel_2_reads` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:425`
            · `conf_v_kernel_2_eq_assignW` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:457`
          · `conf_v_kernel_2_eq_w` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:484`
            · `pa_conf_v_parents_3` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:118`
            ★ `markov_reads_finite_parents` — theorem · `Statlib/Causal/SCM/Theorems.lean:3462`
            · `conf_v_kernel_3_reads` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:433`
          · `conf_v_kernel_3_eq_assignXY` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:464`
          · `sum_w_pin` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:496`
        ★ `obsCollider_box_mass` — theorem · `Statlib/Causal/SCM/ObservationalCollider.lean:580`
      ★ `obsCollider_cross` — theorem · `Statlib/Causal/SCM/ObservationalCollider.lean:663`
      · `ennreal_div_prod_eq` — private lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:896`
    · `obsCollider_fiber_ci` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:914`
  · `obsCollider_ae_indep` — lemma · `Statlib/Causal/SCM/ObservationalCollider.lean:990`
★ `obs_collider_CI` — theorem · `Statlib/Causal/SCM/ObservationalCollider.lean:1071` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ ParentMap"]
  n1["◆ IsMarkovWrt"]
  n2["◆ paConfV"]
  n3["◆ obsColliderJoint"]
  n4["◆ confCond0"]
  n5["◆ confFiber0"]
  n6["· conf_fiber_const"]
  n7["· conf_lintegral_condExpKernel_fiber"]
  n8["· conf_condExpKernel_fiber_mul"]
  n9["· conf_condExpKernel_fiber_div"]
  n10["◆ assignW"]
  n11["◆ colliderXBlock"]
  n12["◆ colliderYBlock"]
  n13["◆ assignXY"]
  n14["· measure_eq_sum_singletons"]
  n15["· sum_singleton_mass_univ"]
  n16["· coll_box_indicator"]
  n17["★ markov_reads_unique_parent"]
  n18["· pa_conf_v_parents_1"]
  n19["· conf_v_kernel_1_reads"]
  n20["· conf_v_kernel_1_eq_assignW"]
  n21["· conf_v_kernel_1_eq_w"]
  n22["· pa_conf_v_parents_2"]
  n23["· conf_v_kernel_2_reads"]
  n24["· conf_v_kernel_2_eq_assignW"]
  n25["· conf_v_kernel_2_eq_w"]
  n26["· pa_conf_v_parents_3"]
  n27["★ markov_reads_finite_parents"]
  n28["· conf_v_kernel_3_reads"]
  n29["· conf_v_kernel_3_eq_assignXY"]
  n30["· sum_w_pin"]
  n31["★ obsCollider_box_mass"]
  n32["★ obsCollider_cross"]
  n33["· ennreal_div_prod_eq"]
  n34["· obsCollider_fiber_ci"]
  n35["· obsCollider_ae_indep"]
  n36["★ obs_collider_CI"]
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
  n12 --> n10
  n15 --> n14
  n17 --> n0
  n17 --> n1
  n18 --> n2
  n19 --> n1
  n19 --> n2
  n19 --> n17
  n19 --> n18
  n20 --> n1
  n20 --> n2
  n20 --> n10
  n20 --> n19
  n21 --> n1
  n21 --> n2
  n21 --> n10
  n21 --> n20
  n22 --> n2
  n23 --> n1
  n23 --> n2
  n23 --> n17
  n23 --> n22
  n24 --> n1
  n24 --> n2
  n24 --> n10
  n24 --> n23
  n25 --> n1
  n25 --> n2
  n25 --> n10
  n25 --> n24
  n26 --> n2
  n27 --> n0
  n27 --> n1
  n28 --> n1
  n28 --> n2
  n28 --> n26
  n28 --> n27
  n29 --> n1
  n29 --> n2
  n29 --> n13
  n29 --> n28
  n31 --> n1
  n31 --> n2
  n31 --> n3
  n31 --> n11
  n31 --> n12
  n31 --> n10
  n31 --> n13
  n31 --> n15
  n31 --> n16
  n31 --> n21
  n31 --> n25
  n31 --> n29
  n31 --> n30
  n32 --> n1
  n32 --> n2
  n32 --> n3
  n32 --> n31
  n34 --> n1
  n34 --> n2
  n34 --> n3
  n34 --> n5
  n34 --> n4
  n34 --> n9
  n34 --> n32
  n34 --> n33
  n35 --> n1
  n35 --> n2
  n35 --> n3
  n35 --> n4
  n35 --> n5
  n35 --> n34
  n36 --> n1
  n36 --> n2
  n36 --> n3
  n36 --> n4
  n36 --> n35
  class n36 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
