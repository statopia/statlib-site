# Proof narrative — isContiguous_of_tiltedFamily

Root: **isContiguous_of_tiltedFamily** (theorem) `Statlib/StatFoundation/Statistics/Asymptotic/Contiguity.lean:199` · topic `StatFoundation`
Closure: 6 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsUniformlyIntegrableAlong` — def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:65`
  ◆ `IsContiguous` — def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:49`  _(also used by 1: isContiguous_refl)_
  ◆ `localAlternative` — noncomputable def · `Statlib/StatFoundation/Statistics/Asymptotic/Vocabulary.lean:76`  _(also used by 7: llr_localAlternative_lanExpansion, tilted_tendsto_of_tendsto, leCam_third_lemma_integral_tilted, …)_
    ★ `setLIntegral_ofReal_le_add_escape` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/Contiguity.lean:57`  _(also used by 1: tilted_apply_le)_
  ★ `tendsto_setLIntegral_of_isUniformlyIntegrableAlong` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/Contiguity.lean:100`
★ `isContiguous_of_tiltedFamily` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/Contiguity.lean:199` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsUniformlyIntegrableAlong"]
  n1["◆ IsContiguous"]
  n2["◆ localAlternative"]
  n3["★ setLIntegral_ofReal_le_add_escape"]
  n4["★ tendsto_setLIntegral_of_isUniformlyIntegrableAlong"]
  n5["★ isContiguous_of_tiltedFamily"]
  n4 --> n0
  n4 --> n3
  n5 --> n0
  n5 --> n1
  n5 --> n2
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
