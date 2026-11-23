# Proof narrative — mpMeasure_stieltjes_stability

Root: **mpMeasure_stieltjes_stability** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:720` · topic `RandomMatrix`
Closure: 20 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 29: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
    ◆ `mpLowerEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:56`  _(also used by 18: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_compact_interval_aux, …)_
    ◆ `mpUpperEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:62`  _(also used by 22: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_compact_interval_aux, …)_
    ◆ `mpDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:71`  _(also used by 5: mpMeasure_compl_Icc_eq_zero, integral_mp_continuous_density, integral_mpMeasure_eq_atom_add_density, …)_
  ◆ `mpMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:89`  _(also used by 22: spectralAux0005, spectralAux0041, spectralAux0014, …)_
  ★ `mpMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:138`  _(also used by 8: spectralAux0005, spectralAux0014, tendsto_integral_stieltjesTransform_sampleCovariance, …)_
  ◆ `mpSelfConsistentEquation` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:103`  _(also used by 2: mpSCE_unique_root, tendsto_integral_stieltjesTransform_sampleCovariance)_
    ◆ `mpDensity` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:338`  _(also used by 12: spectralAux0041, mpMeasure_compact_interval_aux, mpMeasure_cdf_holder_half_step_24, …)_
    ★ `tan_half_angle_integral` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:1616`
    ★ `rationalIntegral_quadratic` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:933`
        ★ `lowerHalfPlane_branch` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12957`
      ★ `mpIntegral_branch` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12986`
    ★ `mpIntegral_eval` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:13001`
    ★ `mpClosedForm_satisfies_SCE` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:1580`
  ★ `mpMeasure_stieltjesTransform_satisfies_SCE` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:13032`  _(also used by 1: tendsto_integral_stieltjesTransform_sampleCovariance)_
  ★ `mpMeasure_stieltjes_stability_step_1` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:566`
    · `mpMeasure_stieltjes_stability_step_3` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:625`
  · `mpMeasure_stieltjes_stability_step_4` — private lemma · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:633`
  ★ `mpMeasure_stieltjes_stability_step_5` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:656`
★ `mpMeasure_stieltjes_stability` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:720` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ stieltjesTransform"]
  n1["◆ mpLowerEdge"]
  n2["◆ mpUpperEdge"]
  n3["◆ mpDensity"]
  n4["◆ mpMeasure"]
  n5["★ mpMeasure_isProbabilityMeasure"]
  n6["◆ mpSelfConsistentEquation"]
  n7["◆ mpDensity"]
  n8["★ tan_half_angle_integral"]
  n9["★ rationalIntegral_quadratic"]
  n10["★ lowerHalfPlane_branch"]
  n11["★ mpIntegral_branch"]
  n12["★ mpIntegral_eval"]
  n13["★ mpClosedForm_satisfies_SCE"]
  n14["★ mpMeasure_stieltjesTransform_satisfies_SCE"]
  n15["★ mpMeasure_stieltjes_stability_step_1"]
  n16["· mpMeasure_stieltjes_stability_step_3"]
  n17["· mpMeasure_stieltjes_stability_step_4"]
  n18["★ mpMeasure_stieltjes_stability_step_5"]
  n19["★ mpMeasure_stieltjes_stability"]
  n3 --> n1
  n3 --> n2
  n4 --> n3
  n5 --> n4
  n5 --> n1
  n5 --> n2
  n5 --> n3
  n11 --> n10
  n12 --> n11
  n14 --> n6
  n14 --> n0
  n14 --> n4
  n14 --> n5
  n14 --> n7
  n14 --> n1
  n14 --> n2
  n14 --> n8
  n14 --> n9
  n14 --> n12
  n14 --> n13
  n16 --> n4
  n16 --> n7
  n17 --> n4
  n17 --> n16
  n17 --> n2
  n17 --> n1
  n17 --> n7
  n19 --> n0
  n19 --> n4
  n19 --> n5
  n19 --> n6
  n19 --> n14
  n19 --> n15
  n19 --> n17
  n19 --> n18
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
