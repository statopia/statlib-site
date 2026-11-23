# Proof narrative — airy_integral_representation_smoothness_and_asymptotics

Root: **airy_integral_representation_smoothness_and_asymptotics** (private theorem) `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2020` · topic `RandomMatrix`
Closure: 14 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `airy` — def · `Statlib/RandomMatrix/Vocabulary/TracyWidom.lean:22`  _(also used by 23: contDiff_airy, deriv_deriv_airy, airy_positive_tail_asymptotics, …)_
    ★ `polynomial_gaussian_integrable_and_tendsto_zero` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:26`
  ★ `contDiff_airy_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:1834`
      ★ `airy_integrand_derivative_bound` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:110`
    ★ `airy_integrand_derivatives_and_domination` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:333`
      ★ `integral_eq_zero_of_primitive_tendsto_zero` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:476`
    ★ `airy_parameter_derivative_integral_eq_zero` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:537`
  ★ `airy_parameter_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:725`
  ★ `deriv_airy_parameter_integral` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:857`
  ★ `deriv_deriv_airy_aux` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:1039`
    ★ `airy_scaled_gaussian_integrals` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:1230`
  ★ `airy_positive_tail_limits` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:1400`
  ★ `airy_positive_tail_envelope` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:1564`
★ `airy_integral_representation_smoothness_and_asymptotics` — private theorem · `Statlib/RandomMatrix/GaussianEdge/TracyWidom.lean:2020` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ airy"]
  n1["★ polynomial_gaussian_integrable_and_tendsto_zero"]
  n2["★ contDiff_airy_aux"]
  n3["★ airy_integrand_derivative_bound"]
  n4["★ airy_integrand_derivatives_and_domination"]
  n5["★ integral_eq_zero_of_primitive_tendsto_zero"]
  n6["★ airy_parameter_derivative_integral_eq_zero"]
  n7["★ airy_parameter_integral"]
  n8["★ deriv_airy_parameter_integral"]
  n9["★ deriv_deriv_airy_aux"]
  n10["★ airy_scaled_gaussian_integrals"]
  n11["★ airy_positive_tail_limits"]
  n12["★ airy_positive_tail_envelope"]
  n13["★ airy_integral_representation_smoothness_and_asymptotics"]
  n2 --> n0
  n2 --> n1
  n3 --> n1
  n4 --> n3
  n6 --> n4
  n6 --> n5
  n7 --> n0
  n7 --> n4
  n7 --> n6
  n8 --> n0
  n8 --> n1
  n8 --> n7
  n8 --> n4
  n9 --> n0
  n9 --> n4
  n9 --> n6
  n9 --> n8
  n10 --> n0
  n10 --> n7
  n10 --> n8
  n11 --> n0
  n11 --> n1
  n11 --> n10
  n12 --> n0
  n12 --> n1
  n12 --> n10
  n13 --> n0
  n13 --> n2
  n13 --> n9
  n13 --> n11
  n13 --> n12
  n13 --> n7
  n13 --> n8
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
