# Proof narrative — semicircleMeasure_moment_catalan

Root: **semicircleMeasure_moment_catalan** (theorem) `Statlib/RandomMatrix/SemicircleMoments.lean:1066` · topic `RandomMatrix`
Closure: 11 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `semicircleDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:35`  _(also used by 4: semicircle_eq_of_moments, spectralAux0039, integral_inv_sub_semicircleMeasure, …)_
  ◆ `semicircleMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:44`  _(also used by 17: expected_wigner_moments_tendsto_aux, semicircle_eq_of_moments, tendsto_semicircle_of_moments, …)_
  ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 28: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
  ★ `semicircleMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:20`  _(also used by 14: expected_wigner_moments_tendsto_aux, semicircle_eq_of_moments, tendsto_semicircle_of_moments, …)_
      ◆ `catalanCk` — private def · `Statlib/RandomMatrix/SemicircleMoments.lean:16`
    ★ `catalanCk_eq_natCast` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1036`
    ★ `semicircle_moments_aux` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:23`
  ★ `integral_pow_even_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1046`  _(also used by 3: expected_wigner_moments_tendsto_aux, semicircle_eq_of_moments, semicircle_even_moment_le)_
  ★ `integral_pow_odd_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1051`  _(also used by 1: expected_wigner_moments_tendsto_aux)_
  ★ `stieltjesTransform_semicircleMeasure_eq_tsum_catalan` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1057`
★ `semicircleMeasure_moment_catalan` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1066` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ semicircleDensity"]
  n1["◆ semicircleMeasure"]
  n2["◆ stieltjesTransform"]
  n3["★ semicircleMeasure_isProbabilityMeasure"]
  n4["◆ catalanCk"]
  n5["★ catalanCk_eq_natCast"]
  n6["★ semicircle_moments_aux"]
  n7["★ integral_pow_even_semicircleMeasure"]
  n8["★ integral_pow_odd_semicircleMeasure"]
  n9["★ stieltjesTransform_semicircleMeasure_eq_tsum_catalan"]
  n10["★ semicircleMeasure_moment_catalan"]
  n1 --> n0
  n3 --> n1
  n3 --> n0
  n5 --> n4
  n6 --> n1
  n6 --> n4
  n6 --> n2
  n6 --> n3
  n6 --> n0
  n7 --> n1
  n7 --> n5
  n7 --> n6
  n8 --> n1
  n8 --> n6
  n9 --> n2
  n9 --> n1
  n9 --> n3
  n9 --> n5
  n9 --> n6
  n10 --> n1
  n10 --> n2
  n10 --> n3
  n10 --> n7
  n10 --> n8
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
