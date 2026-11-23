# Proof narrative — exact_student_t_distribution_ols_contrast

Root: **exact_student_t_distribution_ols_contrast** (theorem) `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:2926` · topic `HypothesisTesting`
Closure: 18 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `tPdfReal` — noncomputable def · `Statlib/StatFoundation/Probability/TDistribution.lean:25`  _(also used by 5: two_sample_t_test, t_isProbabilityMeasure, t_measure_eq_ratio, …)_
  ◆ `tMeasure` — noncomputable def · `Statlib/StatFoundation/Probability/TDistribution.lean:31`  _(also used by 6: one_sample_t_test, two_sample_t_test, t_isProbabilityMeasure, …)_
  ★ `exact_student_t_distribution_ols_contrast_step_11` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:1903`
    ★ `exact_student_t_distribution_ols_contrast_step_12` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:2090`
  ★ `exact_student_t_distribution_ols_contrast_step_13` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:2251`
  · `exact_student_t_distribution_ols_contrast_step_1` — private noncomputable def · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:530`
    ★ `exact_student_t_distribution_ols_contrast_step_14` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:2393`
      ★ `exact_student_t_distribution_ols_contrast_step_7` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:1257`
            ★ `exact_student_t_distribution_ols_contrast_step_4` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:915`
          ★ `exact_student_t_distribution_ols_contrast_step_5` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:1045`
        ★ `exact_student_t_distribution_ols_contrast_step_6` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:1136`
      ★ `exact_student_t_distribution_ols_contrast_step_8` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:1666`
    ★ `exact_student_t_distribution_ols_contrast_step_9` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:1749`
  ★ `exact_student_t_distribution_ols_contrast_step_15` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:2765`
      ★ `exact_student_t_distribution_ols_contrast_step_2` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:540`
    ★ `exact_student_t_distribution_ols_contrast_step_3` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:670`
  ★ `exact_student_t_distribution_ols_contrast_step_10` — private theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:1787`
★ `exact_student_t_distribution_ols_contrast` — theorem · `Statlib/HypothesisTesting/NormalTheory/LinearRegression.lean:2926` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ tPdfReal"]
  n1["◆ tMeasure"]
  n2["★ exact_student_t_distribution_ols_contrast_step_11"]
  n3["★ exact_student_t_distribution_ols_contrast_step_12"]
  n4["★ exact_student_t_distribution_ols_contrast_step_13"]
  n5["· exact_student_t_distribution_ols_contrast_step_1"]
  n6["★ exact_student_t_distribution_ols_contrast_step_14"]
  n7["★ exact_student_t_distribution_ols_contrast_step_7"]
  n8["★ exact_student_t_distribution_ols_contrast_step_4"]
  n9["★ exact_student_t_distribution_ols_contrast_step_5"]
  n10["★ exact_student_t_distribution_ols_contrast_step_6"]
  n11["★ exact_student_t_distribution_ols_contrast_step_8"]
  n12["★ exact_student_t_distribution_ols_contrast_step_9"]
  n13["★ exact_student_t_distribution_ols_contrast_step_15"]
  n14["★ exact_student_t_distribution_ols_contrast_step_2"]
  n15["★ exact_student_t_distribution_ols_contrast_step_3"]
  n16["★ exact_student_t_distribution_ols_contrast_step_10"]
  n17["★ exact_student_t_distribution_ols_contrast"]
  n1 --> n0
  n4 --> n3
  n7 --> n5
  n8 --> n5
  n9 --> n5
  n9 --> n8
  n10 --> n5
  n10 --> n9
  n11 --> n5
  n11 --> n10
  n11 --> n7
  n12 --> n5
  n12 --> n7
  n12 --> n11
  n13 --> n5
  n13 --> n6
  n13 --> n12
  n14 --> n5
  n15 --> n5
  n15 --> n14
  n16 --> n5
  n16 --> n15
  n17 --> n1
  n17 --> n2
  n17 --> n4
  n17 --> n5
  n17 --> n13
  n17 --> n16
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
