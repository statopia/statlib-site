# Proof narrative — klDiv_conditional_pi_chain

Root: **klDiv_conditional_pi_chain** (theorem) `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:1105` · topic `StatFoundation`
Closure: 19 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `klDiv_conditional_pi_chain_step_1` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:13`
    ★ `rnDeriv_compProd` — theorem · `Statlib/StatFoundation/MeasureTheory/Kernel/RadonNikodym.lean:9`
    ★ `klDiv_conditional_pi_chain_step_2` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:117`
        · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 5: kernel_density_l1_error_concentration, integratedSquaredError_eq_norm_toLp_sub_sq, tendsto_semicircle_of_moments, …)_
      ★ `klDiv_conditional_pi_chain_step_3` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:150`
    ★ `klDiv_conditional_pi_chain_step_4` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:477`
          ★ `klDiv_conditional_pi_chain_step_5` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:669`
        ★ `klDiv_conditional_pi_chain_step_6` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:786`
      ★ `klDiv_conditional_pi_chain_step_7` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:845`
    ★ `klDiv_conditional_pi_chain_step_8` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:866`
  ★ `klDiv_conditional_pi_chain_step_9` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:926`
      ★ `klDiv_pi_step_1` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/Product.lean:10`
    ★ `klDiv_pi_step_2` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/Product.lean:79`
      ★ `klDiv_pi_step_3` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/Product.lean:131`
        ★ `klDiv_pi_step_4` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/Product.lean:235`
      ★ `klDiv_pi_step_5` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/Product.lean:438`
    ★ `klDiv_pi_step_6` — private theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/Product.lean:602`
  ★ `klDiv_pi` — theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/Product.lean:745`
★ `klDiv_conditional_pi_chain` — theorem · `Statlib/StatFoundation/InformationTheory/KullbackLeibler/ChainRule.lean:1105` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ klDiv_conditional_pi_chain_step_1"]
  n1["★ rnDeriv_compProd"]
  n2["★ klDiv_conditional_pi_chain_step_2"]
  n3["· integral_eq_lintegral_toReal_of_nonneg"]
  n4["★ klDiv_conditional_pi_chain_step_3"]
  n5["★ klDiv_conditional_pi_chain_step_4"]
  n6["★ klDiv_conditional_pi_chain_step_5"]
  n7["★ klDiv_conditional_pi_chain_step_6"]
  n8["★ klDiv_conditional_pi_chain_step_7"]
  n9["★ klDiv_conditional_pi_chain_step_8"]
  n10["★ klDiv_conditional_pi_chain_step_9"]
  n11["★ klDiv_pi_step_1"]
  n12["★ klDiv_pi_step_2"]
  n13["★ klDiv_pi_step_3"]
  n14["★ klDiv_pi_step_4"]
  n15["★ klDiv_pi_step_5"]
  n16["★ klDiv_pi_step_6"]
  n17["★ klDiv_pi"]
  n18["★ klDiv_conditional_pi_chain"]
  n4 --> n3
  n5 --> n4
  n7 --> n6
  n8 --> n7
  n9 --> n8
  n10 --> n0
  n10 --> n1
  n10 --> n2
  n10 --> n5
  n10 --> n9
  n12 --> n11
  n15 --> n14
  n16 --> n13
  n16 --> n15
  n17 --> n12
  n17 --> n16
  n18 --> n10
  n18 --> n17
  class n18 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
