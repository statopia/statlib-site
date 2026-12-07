# Proof narrative — representer_projection_minimizer

Root: **representer_projection_minimizer** (theorem) `Statlib/Nonparametric/KernelRegression/Representer.lean:22` · topic `Nonparametric`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 132: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `kernelRidgeObjective` — noncomputable def · `Statlib/Nonparametric/Vocabulary/RKHS.lean:29`  _(also used by 4: krr_closed_form_pos_lam, gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, …)_
★ `representer_projection_minimizer` — theorem · `Statlib/Nonparametric/KernelRegression/Representer.lean:22` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ kernelRidgeObjective"]
  n2["★ representer_projection_minimizer"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
