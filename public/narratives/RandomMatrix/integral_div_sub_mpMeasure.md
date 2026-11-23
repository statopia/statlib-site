# Proof narrative — integral_div_sub_mpMeasure

Root: **integral_div_sub_mpMeasure** (theorem) `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5907` · topic `RandomMatrix`
Closure: 15 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `mpLowerEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:56`  _(also used by 12: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_stieltjesTransform_satisfies_SCE, …)_
  ◆ `mpUpperEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:62`  _(also used by 16: mpSqrtBranchAsymptotic, spectralAux0041, mpMeasure_stieltjesTransform_satisfies_SCE, …)_
    ◆ `mpDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:71`  _(also used by 1: trace_weighted_resolvent_tendsto)_
  ◆ `mpMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:89`  _(also used by 21: spectralAux0005, spectralAux0041, spectralAux0014, …)_
  · `mpExteriorQ` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:41`  _(also used by 9: mpExteriorQ_subcritical_lt_one, mpExteriorQ_supercritical_root_signs, tendsto_topEigenvalue_of_supercritical_secular, …)_
    ★ `mpMeasure_compl_Icc_eq_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:667`
    ★ `mpMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:138`  _(also used by 7: spectralAux0005, spectralAux0014, mpMeasure_stieltjesTransform_satisfies_SCE, …)_
        ★ `integral_mp_continuous_density` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:770`
      ★ `integral_mpMeasure_eq_atom_add_density` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:888`
    ★ `mpMeasure_density_atom_decomposition` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:973`
      ★ `hasDerivAt_mp_integral_primitive` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:191`
    ★ `integral_mp_sqrt_div_gap` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:352`
    ★ `mpExteriorQ_tendsto_atTop` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:523`
  ★ `mpExteriorQ_properties` — private theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:1084`  _(also used by 2: mpExteriorQ_supercritical_root_signs, trace_weighted_resolvent_tendsto)_
★ `integral_div_sub_mpMeasure` — theorem · `Statlib/RandomMatrix/SampleCovariance/Spiked.lean:5907` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ mpLowerEdge"]
  n1["◆ mpUpperEdge"]
  n2["◆ mpDensity"]
  n3["◆ mpMeasure"]
  n4["· mpExteriorQ"]
  n5["★ mpMeasure_compl_Icc_eq_zero"]
  n6["★ mpMeasure_isProbabilityMeasure"]
  n7["★ integral_mp_continuous_density"]
  n8["★ integral_mpMeasure_eq_atom_add_density"]
  n9["★ mpMeasure_density_atom_decomposition"]
  n10["★ hasDerivAt_mp_integral_primitive"]
  n11["★ integral_mp_sqrt_div_gap"]
  n12["★ mpExteriorQ_tendsto_atTop"]
  n13["★ mpExteriorQ_properties"]
  n14["★ integral_div_sub_mpMeasure"]
  n2 --> n0
  n2 --> n1
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n5 --> n0
  n5 --> n1
  n5 --> n3
  n5 --> n2
  n6 --> n3
  n6 --> n0
  n6 --> n1
  n6 --> n2
  n7 --> n2
  n7 --> n0
  n7 --> n1
  n8 --> n3
  n8 --> n0
  n8 --> n1
  n8 --> n2
  n8 --> n6
  n8 --> n7
  n9 --> n3
  n9 --> n0
  n9 --> n1
  n9 --> n2
  n9 --> n8
  n9 --> n6
  n11 --> n10
  n12 --> n4
  n12 --> n0
  n12 --> n1
  n13 --> n1
  n13 --> n3
  n13 --> n0
  n13 --> n4
  n13 --> n5
  n13 --> n9
  n13 --> n6
  n13 --> n11
  n13 --> n12
  n14 --> n3
  n14 --> n4
  n14 --> n0
  n14 --> n1
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
