# Proof narrative — oldb063p_delta_back_innovSum

Root: **oldb063p_delta_back_innovSum** (noncomputable def) `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:68` · topic `StatFoundation`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `oldb063p_delta_back_eta` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:21`  _(also used by 1: martingale_triangular_array_clt_from_conditional_lindeberg_profile_real)_
    ◆ `oldb063p_delta_back_suf` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:27`  _(also used by 1: martingale_triangular_array_clt_from_conditional_lindeberg_profile_real)_
  ◆ `oldb063p_delta_back_btailS` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:35`  _(also used by 2: oldb063p_delta_back_delta, martingale_triangular_array_clt_from_conditional_lindeberg_profile_real)_
  ◆ `oldb063p_delta_back_succOrSelf` — def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:65`
◆ `oldb063p_delta_back_innovSum` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:68` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ oldb063p_delta_back_eta"]
  n1["◆ oldb063p_delta_back_suf"]
  n2["◆ oldb063p_delta_back_btailS"]
  n3["◆ oldb063p_delta_back_succOrSelf"]
  n4["◆ oldb063p_delta_back_innovSum"]
  n1 --> n0
  n2 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
