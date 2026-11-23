# Proof narrative — mpMeasure_cdf_holder_half

Root: **mpMeasure_cdf_holder_half** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:549` · topic `RandomMatrix`
Closure: 39 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `mpLowerEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:56`  _(also used by 17: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_stieltjesTransform_satisfies_SCE, …)_
      ◆ `mpUpperEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:62`  _(also used by 22: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_stieltjesTransform_satisfies_SCE, …)_
    ◆ `mpDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:71`  _(also used by 5: mpMeasure_compl_Icc_eq_zero, integral_mp_continuous_density, integral_mpMeasure_eq_atom_add_density, …)_
  ◆ `mpMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:89`  _(also used by 20: spectralAux0005, spectralAux0041, spectralAux0014, …)_
    ◆ `mpLambdaMinus` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:13`
      ◆ `mpLambdaPlus` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:18`
    ◆ `rootedMPDensity` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:23`
      ★ `mpMeasure_cdf_holder_half_step_4` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:32`
            ★ `mpMeasure_cdf_holder_half_step_5` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:50`
            ★ `mpMeasure_cdf_holder_half_step_6` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:58`
            ★ `mpMeasure_cdf_holder_half_step_7` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:76`
        ★ `mpMeasure_cdf_holder_half_step_8` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:86`
      ★ `mpMeasure_cdf_holder_half_step_9` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:95`
            ★ `mpMeasure_cdf_holder_half_step_10` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:106`
            ★ `mpMeasure_cdf_holder_half_step_11` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:157`
            ★ `mpMeasure_cdf_holder_half_step_12` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:170`
      ★ `mpMeasure_cdf_holder_half_step_13` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:179`
          ★ `mpMeasure_cdf_holder_half_step_14` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:189`
      ★ `mpMeasure_cdf_holder_half_step_15` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:203`
        ★ `mpMeasure_cdf_holder_half_step_16` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:222`
      ★ `mpMeasure_cdf_holder_half_step_17` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:232`
      ★ `mpMeasure_cdf_holder_half_step_18` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:255`
    ★ `mpMeasure_cdf_holder_half_step_19` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:277`
  ★ `mpMeasure_cdf_holder_half_step_20` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:298`
    · `mpMeasure_cdf_holder_half_step_21` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:312`
    · `mpMeasure_cdf_holder_half_step_22` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:326`
      ◆ `mpDensity` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:338`  _(also used by 6: spectralAux0041, mpMeasure_stieltjesTransform_satisfies_SCE, mpMeasure_compact_interval_aux, …)_
        · `mpMeasure_cdf_holder_half_step_24` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:348`
        · `mpMeasure_cdf_holder_half_step_25` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:356`
        · `mpMeasure_cdf_holder_half_step_26` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:368`
    · `mpMeasure_cdf_holder_half_step_27` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:383`
        ★ `mpMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:138`  _(also used by 9: spectralAux0005, spectralAux0014, mpMeasure_stieltjesTransform_satisfies_SCE, …)_
      · `mpMeasure_cdf_holder_half_step_28` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:397`
    · `mpMeasure_cdf_holder_half_step_29` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:415`
    · `mpMeasure_cdf_holder_half_step_30` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:427`
      · `mpMeasure_cdf_holder_half_step_31` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:444`
    · `mpMeasure_cdf_holder_half_step_32` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:485`
  ★ `mpMeasure_cdf_holder_half_step_33` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:523`
★ `mpMeasure_cdf_holder_half` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:549` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ mpLowerEdge"]
  n1["◆ mpUpperEdge"]
  n2["◆ mpDensity"]
  n3["◆ mpMeasure"]
  n4["◆ mpLambdaMinus"]
  n5["◆ mpLambdaPlus"]
  n6["◆ rootedMPDensity"]
  n7["★ mpMeasure_cdf_holder_half_step_4"]
  n8["★ mpMeasure_cdf_holder_half_step_5"]
  n9["★ mpMeasure_cdf_holder_half_step_6"]
  n10["★ mpMeasure_cdf_holder_half_step_7"]
  n11["★ mpMeasure_cdf_holder_half_step_8"]
  n12["★ mpMeasure_cdf_holder_half_step_9"]
  n13["★ mpMeasure_cdf_holder_half_step_10"]
  n14["★ mpMeasure_cdf_holder_half_step_11"]
  n15["★ mpMeasure_cdf_holder_half_step_12"]
  n16["★ mpMeasure_cdf_holder_half_step_13"]
  n17["★ mpMeasure_cdf_holder_half_step_14"]
  n18["★ mpMeasure_cdf_holder_half_step_15"]
  n19["★ mpMeasure_cdf_holder_half_step_16"]
  n20["★ mpMeasure_cdf_holder_half_step_17"]
  n21["★ mpMeasure_cdf_holder_half_step_18"]
  n22["★ mpMeasure_cdf_holder_half_step_19"]
  n23["★ mpMeasure_cdf_holder_half_step_20"]
  n24["· mpMeasure_cdf_holder_half_step_21"]
  n25["· mpMeasure_cdf_holder_half_step_22"]
  n26["◆ mpDensity"]
  n27["· mpMeasure_cdf_holder_half_step_24"]
  n28["· mpMeasure_cdf_holder_half_step_25"]
  n29["· mpMeasure_cdf_holder_half_step_26"]
  n30["· mpMeasure_cdf_holder_half_step_27"]
  n31["★ mpMeasure_isProbabilityMeasure"]
  n32["· mpMeasure_cdf_holder_half_step_28"]
  n33["· mpMeasure_cdf_holder_half_step_29"]
  n34["· mpMeasure_cdf_holder_half_step_30"]
  n35["· mpMeasure_cdf_holder_half_step_31"]
  n36["· mpMeasure_cdf_holder_half_step_32"]
  n37["★ mpMeasure_cdf_holder_half_step_33"]
  n38["★ mpMeasure_cdf_holder_half"]
  n2 --> n0
  n2 --> n1
  n3 --> n2
  n6 --> n5
  n6 --> n4
  n7 --> n6
  n7 --> n5
  n7 --> n4
  n8 --> n6
  n9 --> n6
  n9 --> n5
  n9 --> n4
  n10 --> n6
  n10 --> n8
  n10 --> n9
  n11 --> n5
  n12 --> n4
  n13 --> n6
  n13 --> n5
  n13 --> n4
  n13 --> n12
  n13 --> n11
  n14 --> n6
  n14 --> n5
  n14 --> n11
  n14 --> n8
  n14 --> n13
  n15 --> n6
  n15 --> n5
  n15 --> n10
  n15 --> n14
  n16 --> n4
  n16 --> n6
  n16 --> n5
  n17 --> n6
  n17 --> n5
  n17 --> n15
  n17 --> n16
  n17 --> n12
  n17 --> n11
  n18 --> n6
  n18 --> n5
  n18 --> n17
  n19 --> n5
  n19 --> n6
  n19 --> n4
  n20 --> n6
  n20 --> n7
  n20 --> n18
  n20 --> n12
  n20 --> n5
  n20 --> n16
  n20 --> n19
  n22 --> n4
  n22 --> n6
  n22 --> n20
  n22 --> n18
  n22 --> n21
  n23 --> n4
  n23 --> n6
  n23 --> n22
  n24 --> n4
  n24 --> n6
  n24 --> n12
  n24 --> n16
  n25 --> n6
  n25 --> n7
  n25 --> n18
  n27 --> n3
  n27 --> n26
  n28 --> n26
  n29 --> n26
  n29 --> n0
  n30 --> n3
  n30 --> n26
  n30 --> n27
  n30 --> n28
  n30 --> n29
  n31 --> n3
  n31 --> n0
  n31 --> n1
  n31 --> n2
  n32 --> n26
  n32 --> n3
  n32 --> n31
  n32 --> n27
  n32 --> n28
  n32 --> n29
  n33 --> n26
  n33 --> n0
  n33 --> n1
  n34 --> n3
  n34 --> n26
  n34 --> n30
  n34 --> n32
  n34 --> n33
  n35 --> n6
  n35 --> n26
  n35 --> n4
  n35 --> n12
  n35 --> n5
  n35 --> n11
  n35 --> n0
  n35 --> n1
  n36 --> n6
  n36 --> n26
  n36 --> n35
  n37 --> n3
  n37 --> n4
  n37 --> n6
  n37 --> n24
  n37 --> n25
  n37 --> n34
  n37 --> n36
  n37 --> n30
  n37 --> n33
  n38 --> n3
  n38 --> n23
  n38 --> n37
  class n38 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
