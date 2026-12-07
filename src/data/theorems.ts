// ---------------------------------------------------------------------------
// The library catalog that powers /library.
//
// GENERATED from the statlib repo (`main`) Lean sources via the
// statlib-catalog-extract workflow. To refresh: re-run the workflow against an
// updated statlib checkout, then regenerate this file. Hand-edits are fine too —
// follow the same shape.
//
//   "proved"  -> fully machine-checked, no sorry
//   "wip"     -> formalized statement, proof in progress
//   "planned" -> on the roadmap, not yet stated
// ---------------------------------------------------------------------------

import { recentTheorems, recentTopics } from "./recent-results";
import { releaseTheorems, releaseTopics } from "./release-results-20261207";

export type TheoremStatus = "proved" | "wip" | "planned";

export interface TheoremEntry {
  name: string;
  lean?: string;
  latex?: string;
  mobileLatex?: string;
  blurb: string;
  status: TheoremStatus;
}

export interface TopicArea {
  id: string;
  title: string;
  summary: string;
  theorems: TheoremEntry[];
}

export const topics: TopicArea[] = [
  {
    id: "concentration",
    title: "Concentration inequalities",
    summary: "Tail and moment bounds controlling how sums and functions of independent (or martingale) random variables deviate from their means.",
    theorems: [
      {
        name: "Hoeffding's inequality (sub-Gaussian sum)",
        lean: "hoeffding_sum_meas_ge_le_exp",
        latex: "\\mathbb{P}\\!\\left(\\sum_i X_i \\ge t\\right) \\le \\exp\\!\\left(\\frac{-t^2}{2\\sum_i \\sigma_i^2}\\right)",
        blurb: "For independent zero-mean sub-Gaussian variables, the probability the sum exceeds t decays like a Gaussian tail in t.",
        status: "proved",
      },
      {
        name: "Cramér–Chernoff bound",
        lean: "cramer_chernoff",
        latex: "\\mathbb{P}(X \\ge t) \\le e^{-\\lambda t}\\, \\mathbb{E}\\!\\left[e^{\\lambda X}\\right]",
        blurb: "The foundational moment-generating-function tail bound obtained by combining monotonicity of the exponential with Markov's inequality.",
        status: "proved",
      },
      {
        name: "Bernstein's inequality (sub-exponential sum)",
        lean: "bernstein_sum_meas_ge_le_exp",
        latex: "\\mathbb{P}\\!\\left(\\sum_i X_i \\ge t\\right) \\le \\exp\\!\\left(-\\tfrac12 \\min\\!\\left(\\tfrac{t^2}{\\sum_i \\sigma_i^2},\\, \\tfrac{t}{b_{\\max}}\\right)\\right)",
        blurb: "For independent zero-mean sub-exponential variables, the tail interpolates between Gaussian and exponential decay depending on the deviation scale.",
        status: "proved",
      },
      {
        name: "Bernstein's inequality (bounded two-sided form)",
        lean: "bernstein_bounded_sum_meas_abs_ge_le_two_exp",
        latex: "\\mathbb{P}\\!\\left(\\left|\\sum_i X_i\\right| \\ge t\\right) \\le 2\\exp\\!\\left(-\\frac{t^2}{2(v + Mt/3)}\\right)",
        blurb: "For independent zero-mean bounded variables with |X_i| <= M and total second moment at most v, the absolute deviation of the sum has the classical Bernstein tail.",
        status: "proved",
      },
      {
        name: "Azuma–Hoeffding inequality",
        lean: "azuma_sum_meas_ge_le_exp",
        latex: "\\mathbb{P}\\!\\left(\\sum_k d_k \\ge t\\right) \\le \\exp\\!\\left(\\frac{-t^2}{2\\sum_k c_k^2}\\right)",
        blurb: "A bounded martingale-difference sequence concentrates with a Gaussian-type tail, giving a martingale analogue of Hoeffding's inequality.",
        status: "proved",
      },
      {
        name: "McDiarmid's bounded-differences inequality",
        lean: "mcdiarmid_meas_ge_le_exp",
        latex: "\\mathbb{P}\\!\\left(f(X) - \\mathbb{E}f(X) \\ge t\\right) \\le \\exp\\!\\left(\\frac{-2t^2}{\\sum_i c_i^2}\\right)",
        blurb: "A function of independent variables that changes by at most c_i when one coordinate changes concentrates sharply around its mean.",
        status: "proved",
      },
      {
        name: "Efron–Stein inequality",
        lean: "efron_stein_inequality",
        latex: "\\mathrm{Var}\\big(f(X)\\big) \\le \\tfrac12 \\sum_i \\mathbb{E}\\!\\left[\\big(f(X) - f(X^{(i)})\\big)^2\\right]",
        blurb: "Bounds the variance of a function of independent variables by the expected squared effect of resampling each coordinate independently.",
        status: "proved",
      },
    ],
  },
  {
    id: "convergence",
    title: "Convergence & limit theorems",
    summary: "Formalizes the central limit theorems (IID, Lindeberg-Feller, multivariate), the Lévy continuity and Cramér-Wold tools behind weak convergence, and uniform laws of large numbers including Glivenko-Cantelli.",
    theorems: [
      {
        name: "Central Limit Theorem (IID)",
        lean: "central_limit_theorem",
        latex: "\\frac{S_n}{\\sigma\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0,1)",
        blurb: "For i.i.d. centered random variables with finite variance and third moment, the standardized partial sums converge in distribution to the standard normal.",
        status: "proved",
      },
      {
        name: "Lindeberg-Feller Central Limit Theorem",
        lean: "lindeberg_feller_central_limit_theorem",
        latex: "\\frac{\\sum_{j} X_{n,j}}{s_n} \\xrightarrow{d} \\mathcal{N}(0,1) \\text{ under Lindeberg's condition}",
        blurb: "A triangular array of independent, centered row-variables whose normalized sums satisfy the Lindeberg condition converges in distribution to the standard normal.",
        status: "proved",
      },
      {
        name: "Uniform Strong Law of Large Numbers",
        lean: "uniform_strong_law",
        latex: "\\sup_{\\theta \\in \\Theta}\\left|\\frac1n\\sum_{j<n} U(X_j,\\theta) - \\mathbb{E}U(X,\\theta)\\right| \\xrightarrow{a.s.} 0",
        blurb: "For i.i.d. samples and a compact parameter space, continuous dominated criterion functions satisfy uniform almost-sure convergence of sample averages to population means.",
        status: "proved",
      },
      {
        name: "Multivariate Central Limit Theorem",
        lean: "multivariate_central_limit_theorem",
        latex: "\\langle c, \\tfrac{1}{\\sqrt{n}}\\sum_{i} X_i\\rangle \\xrightarrow{d} \\mathcal{N}(0,\\sigma_c^2)",
        blurb: "For i.i.d. random vectors, every one-dimensional projection of the standardized sums converges to a Gaussian, giving the vector CLT via Cramér-Wold.",
        status: "proved",
      },
      {
        name: "Lévy Continuity Theorem",
        lean: "levy_continuity",
        latex: "\\varphi_{\\mu_n}(t) \\to f(t),\\ f \\text{ cont. at } 0 \\;\\Rightarrow\\; \\mu_n \\xrightarrow{w} \\mu_0",
        blurb: "Pointwise convergence of characteristic functions to a function continuous at zero implies weak convergence of the underlying probability measures.",
        status: "proved",
      },
      {
        name: "Cramér-Wold Theorem",
        lean: "cramer_wold_iff",
        latex: "\\mu_n \\xrightarrow{w} \\mu_0 \\iff \\forall c,\\ \\langle c, \\cdot\\rangle_*\\mu_n \\xrightarrow{w} \\langle c, \\cdot\\rangle_*\\mu_0",
        blurb: "Weak convergence of measures on a finite-dimensional space is equivalent to weak convergence of all one-dimensional linear projections.",
        status: "proved",
      },
      {
        name: "Glivenko-Cantelli Theorem",
        lean: "glivenko_cantelli_continuous_cdf",
        latex: "\\sup_{t} |F_n(t) - F(t)| \\xrightarrow{a.s.} 0",
        blurb: "For i.i.d. samples with continuous population CDF, the empirical CDF converges almost surely to the true CDF uniformly over the real line.",
        status: "proved",
      },
      {
        name: "Gaussian maximum comparison (diagonal case)",
        lean: "gaussianMax_cube_root_comparison_diagonal",
        latex: "\\sup_t\\left|\\Pr(\\max_j V_j\\le t)-\\Pr(\\max_j Y_j\\le t)\\right|\\le C(c_1,C_1)\\,\\Delta^{1/3}\\left(1\\vee\\log(p/\\Delta)\\right)^{2/3}",
        blurb: "For independent centered Gaussian vectors with diagonal variances bounded above and away from zero, a covariance gap Δ in (0, 1) controls the difference between their maximum distributions.",
        status: "proved",
      },
    ],
  },
  {
    id: "empirical-processes",
    title: "Empirical processes",
    summary: "Rademacher complexity, contraction and symmetrization tools, Dudley entropy, bounded-difference controls, and quantitative Glivenko-Cantelli statements for uniform deviation arguments.",
    theorems: [
      {
        name: "Rademacher contraction inequality",
        lean: "rademacher_contraction",
        latex: "\\mathbb{E}_{\\varepsilon}\\sup_j\\sum_k \\varepsilon_k\\phi(a_{j,k}) \\le \\mathbb{E}_{\\varepsilon}\\sup_j\\sum_k \\varepsilon_k a_{j,k}",
        blurb: "A one-Lipschitz transform fixing zero does not increase the finite-class Rademacher comparison functional.",
        status: "proved",
      },
      {
        name: "Finite-class Rademacher complexity bound",
        lean: "finite_class_rademacher_complexity",
        latex: "\\widehat{\\mathfrak R}_n(\\mathcal{F}) \\lesssim B\\sqrt{\\frac{\\log N}{n}}",
        blurb: "Finite classes have Rademacher complexity controlled by the range bound and the logarithm of the class size.",
        status: "proved",
      },
      {
        name: "Rademacher generalization bound",
        lean: "rademacher_generalization_bound",
        latex: "\\sup_{f\\in\\mathcal{F}}(Pf-P_nf)\\le 2\\mathfrak R_n(\\mathcal{F})+\\sqrt{\\frac{\\log(1/\\delta)}{2n}}",
        blurb: "For a finite class of measurable [0, 1]-valued functions and IID samples, the one-sided generalization gap is bounded by twice its Rademacher complexity plus a confidence term with probability at least 1 − δ.",
        status: "proved",
      },
      {
        name: "Empirical symmetrization",
        lean: "empirical_symmetrization",
        latex: "\\mathbb{E}\\sup_f |P_nf-Pf| \\le 2\\,\\mathbb{E}\\sup_f \\left|\\frac1n\\sum_i \\varepsilon_i f(X_i)\\right|",
        blurb: "The standard ghost-sample and Rademacher-sign reduction from uniform empirical deviation to a symmetrized process.",
        status: "proved",
      },
      {
        name: "Quantitative Glivenko-Cantelli bound",
        lean: "glivenko_cantelli_quantitative",
        latex: "\\Pr\\!\\left(\\sup_t |F_n(t)-F(t)|>\\varepsilon\\right) \\le C(\\varepsilon,n)",
        blurb: "A finite-sample Glivenko-Cantelli theorem giving an explicit tail bound for the empirical distribution function.",
        status: "proved",
      },
      {
        name: "Dudley entropy integral",
        lean: "dudley_entropy_integral",
        latex: "\\mathbb{E}\\sup_{t\\in T} X_t \\le C\\int_0^{\\operatorname{diam}(T)}\\sqrt{\\log N(T,\\rho,\\varepsilon)}\\,d\\varepsilon",
        blurb: "A chaining-style entropy integral control for finite sub-Gaussian processes.",
        status: "proved",
      },
      {
        name: "Uniform deviation for finite classes",
        lean: "uniform_deviation_finite_class",
        latex: "\\Pr\\!\\left(\\sup_{f\\in\\mathcal{F}} |P_n f-P f|>t\\right) \\le |\\mathcal{F}|\\,e^{-c n t^2}",
        blurb: "A union-bound finite-class uniform deviation theorem for bounded measurable functions.",
        status: "proved",
      },
    ],
  },
  {
    id: "random-variables",
    title: "Tail behavior of random variables",
    summary: "Concentration and tail-bound theory for sub-Gaussian and sub-exponential random variables, plus Gaussian functional inequalities culminating in dimension-free Lipschitz concentration.",
    theorems: [
      {
        name: "Sub-Gaussian one-sided tail bound",
        lean: "subgaussian_meas_ge_le_exp",
        latex: "\\mathbb{P}(X \\ge t) \\le e^{-t^2/(2\\sigma^2)}",
        blurb: "A mean-zero sigma^2-sub-Gaussian random variable has its right tail bounded by a Gaussian exponential decay.",
        status: "proved",
      },
      {
        name: "Sub-Gaussian two-sided tail bound",
        lean: "subgaussian_meas_abs_ge_le_two_exp",
        latex: "\\mathbb{P}(|X| \\ge t) \\le 2\\,e^{-t^2/(2\\sigma^2)}",
        blurb: "A mean-zero sub-Gaussian random variable concentrates around zero with a two-sided exponential tail.",
        status: "proved",
      },
      {
        name: "Hoeffding's lemma (bounded implies sub-Gaussian)",
        lean: "subgaussian_mgf_le_of_bounded",
        latex: "a \\le X \\le b,\\ \\mathbb{E}X=0 \\implies X \\text{ is } \\tfrac{(b-a)^2}{4}\\text{-sub-Gaussian}",
        blurb: "A bounded mean-zero random variable is sub-Gaussian with proxy variance (b-a)^2/4, giving the classical Hoeffding MGF bound.",
        status: "proved",
      },
      {
        name: "Sub-exponential Bernstein tail bound",
        lean: "subexp_meas_ge_le_exp",
        latex: "\\mathbb{P}(X \\ge t) \\le \\exp\\!\\left(-\\tfrac{1}{2}\\min\\!\\left(\\tfrac{t^2}{\\sigma^2},\\tfrac{t}{b}\\right)\\right)",
        blurb: "A mean-zero sub-exponential random variable obeys a Bernstein-type tail that is Gaussian for small t and exponential for large t.",
        status: "proved",
      },
      {
        name: "Sub-exponential MGF bound for squared sub-Gaussian",
        lean: "subexp_mgf_le_of_sq_subgaussian",
        latex: "X \\text{ sub-Gaussian} \\implies X^2 \\text{ is sub-exponential}",
        blurb: "The square of a sub-Gaussian random variable is sub-exponential, with an explicit moment generating function bound.",
        status: "proved",
      },
      {
        name: "Gaussian concentration for Lipschitz functions",
        lean: "gaussian_lipschitz_concentration",
        latex: "\\mathbb{P}\\!\\left(|f(X)-\\mathbb{E}f(X)|\\ge t\\right) \\le 2\\exp\\!\\left(-\\frac{t^2}{2L^2}\\right)",
        blurb: "An L-Lipschitz function of a vector with independent standard Gaussian coordinates has a dimension-free two-sided Gaussian tail around its mean.",
        status: "proved",
      },
      {
        name: "Sub-exponential implies local finite MGF",
        lean: "subexp_mgf_finite",
        latex: "X \\text{ sub-exponential} \\implies \\exists c_0>0,\\ \\mathbb{E}e^{\\lambda X}<\\infty\\ \\text{ for } |\\lambda|\\le c_0",
        blurb: "A bundled sub-exponential MGF condition guarantees integrability of exp(lambda X) throughout a nontrivial neighborhood of the origin.",
        status: "proved",
      },
      {
        name: "Exponential tail implies local finite MGF",
        lean: "subexp_mgf_finite_of_exp_tail",
        latex: "\\mathbb{P}(|X|\\ge t) \\le c_1e^{-c_2t}\\ \\Rightarrow\\ \\exists c_0>0,\\ \\mathbb{E}e^{\\lambda X}<\\infty\\ \\text{ for } |\\lambda|\\le c_0",
        blurb: "A clean two-sided exponential tail bound is converted into finite moment-generating functions near zero.",
        status: "proved",
      },
      {
        name: "Local finite MGF implies sub-exponential",
        lean: "subexp_of_mgf_finite",
        latex: "\\mathbb{E}X=0,\\ \\mathbb{E}e^{\\lambda X}<\\infty\\ \\text{ near }0 \\Rightarrow X \\text{ is sub-exponential}",
        blurb: "The converse direction: a mean-zero variable with finite MGF on a neighborhood of zero admits sub-exponential parameters.",
        status: "proved",
      },
      {
        name: "Ornstein-Uhlenbeck Mehler formula",
        lean: "standardReal_ou_mehler_basic",
        latex: "P_t f(x)=\\mathbb{E}\\,f(e^{-t}x+\\sqrt{1-e^{-2t}}Z)",
        blurb: "The Gaussian Mehler semigroup is formalized as the analytic backbone of the functional-inequality and concentration chain.",
        status: "proved",
      },
      {
        name: "Gaussian OU generator positivity",
        lean: "standardReal_ou_mehler_generator_pos",
        latex: "\\int f\\,L f\\,d\\gamma \\ge 0\\ \\text{ in the Mehler generator normalization}",
        blurb: "A generator-side positivity statement in the standard real Gaussian functional-inequality development.",
        status: "proved",
      },
    ],
  },
  {
    id: "statistics",
    title: "Statistical inference & sufficiency",
    summary: "A measure-theoretic foundation for sufficient, ancillary, and complete statistics, culminating in the Lehmann-Scheffé and Basu theorems of classical estimation theory.",
    theorems: [
      {
        name: "Lehmann-Scheffé theorem",
        lean: "lehmannScheffe_umvue",
        latex: "\\exists h,\\; \\mathbb{E}_\\theta[(h\\circ T-g(\\theta))^2] \\le \\mathbb{E}_\\theta[(\\delta'-g(\\theta))^2]\\quad(\\forall\\delta'\\text{ unbiased})",
        mobileLatex: "\\begin{aligned}\\exists h,\\quad &\\mathbb{E}_\\theta[(h\\circ T-g(\\theta))^2]\\\\ &\\le \\mathbb{E}_\\theta[(\\delta'-g(\\theta))^2]\\\\ &(\\forall\\delta'\\text{ unbiased})\\end{aligned}",
        blurb: "If T is complete and sufficient and δ is unbiased for g(θ), a function of T is unbiased and has no greater mean squared error than any other unbiased estimator.",
        status: "proved",
      },
      {
        name: "Basu's theorem",
        lean: "basu_indepFun",
        latex: "T \\text{ complete sufficient},\\ V \\text{ ancillary} \\implies T \\perp\\!\\!\\!\\perp V \\text{ under each } P_i",
        blurb: "A boundedly complete sufficient statistic is independent of every ancillary statistic under each measure in the family.",
        status: "proved",
      },
      {
        name: "Conditioning reduces MSE",
        lean: "condExp_reduces_mse",
        latex: "\\int (\\mathbb{E}[f\\mid m] - c)^2 \\, d\\mu \\le \\int (f - c)^2 \\, d\\mu",
        blurb: "The Rao-Blackwell L² projection step: replacing an estimator by its conditional expectation given a sub-σ-algebra never increases mean squared error.",
        status: "proved",
      },
      {
        name: "Completeness uniqueness of unbiased estimators",
        lean: "ae_eq_of_complete_unbiased",
        latex: "T \\text{ complete},\\ \\mathbb{E}_\\theta[f_i\\circ T]=g(\\theta) \\implies f_1\\circ T \\stackrel{a.e.}{=} f_2\\circ T",
        blurb: "Under a complete statistic, any two unbiased σ(T)-measurable estimators of the same parameter coincide almost everywhere.",
        status: "proved",
      },
      {
        name: "Sufficiency invariance of conditional expectation",
        lean: "condExp_eq_of_sufficient",
        latex: "T \\text{ sufficient} \\implies \\mathbb{E}_{\\theta_1}[f\\mid \\sigma(T)] \\stackrel{a.e.}{=} \\mathbb{E}_{\\theta_2}[f\\mid \\sigma(T)]",
        blurb: "If T is sufficient, the conditional expectation given σ(T) does not depend on the parameter θ.",
        status: "proved",
      },
      {
        name: "Parametric family and sufficiency vocabulary",
        lean: "ParametricFamily",
        latex: "P : \\Theta \\to \\mathrm{Measure}(\\Omega),\\quad \\forall\\theta\\ \\text{IsProbabilityMeasure}(P_\\theta)",
        blurb: "The headline structure modeling a parametric family of probability measures, underpinning the definitions of sufficient, complete, ancillary, and unbiased statistics.",
        status: "proved",
      },
    ],
  },
  {
    id: "matrix-analysis",
    title: "Matrix analysis",
    summary: "Operator-convexity, trace exponential, Lieb concavity, variational, quantum-relative-entropy, and Wedin sin-theta infrastructure supporting matrix concentration and spectral perturbation.",
    theorems: [
      {
        name: "Operator convexity of A log A",
        lean: "op_convex_mul_log",
        latex: "(\\theta A+(1-\\theta)B)\\log(\\theta A+(1-\\theta)B) \\preceq \\theta A\\log A+(1-\\theta)B\\log B",
        blurb: "The operator-convexity step that now replaces the former matrix Lieb trace axiom path.",
        status: "proved",
      },
      {
        name: "Hansen-Pedersen Jensen for A log A",
        lean: "hp_jensen_mul_log",
        latex: "(C_1^*A_1C_1+C_2^*A_2C_2)\\log(\\cdots) \\preceq C_1^*(A_1\\log A_1)C_1+C_2^*(A_2\\log A_2)C_2",
        blurb: "A matrix Jensen theorem for the operator-convex function A log A, used in the Lieb trace chain.",
        status: "proved",
      },
      {
        name: "Lieb trace exponential concavity",
        lean: "trace_exp_add_log_concave",
        latex: "A\\mapsto \\operatorname{tr}\\exp(H+\\log A)\\quad\\text{is concave}",
        blurb: "The finite-dimensional real-matrix form of Lieb's trace concavity theorem, for a fixed Hermitian H and positive definite matrices A.",
        status: "proved",
      },
      {
        name: "Simple-function Jensen step for Lieb trace",
        lean: "trace_exp_add_log_simpleFunc_jensen_posDef",
        latex: "\\operatorname{tr}\\exp\\!\\left(H+\\log\\mathbb{E}A\\right) \\ge \\mathbb{E}\\operatorname{tr}\\exp(H+\\log A)",
        blurb: "The positive-definite simple-function Jensen step feeding the matrix Bernstein Laplace-transform argument.",
        status: "proved",
      },
      {
        name: "Integral Jensen step for Lieb trace",
        lean: "trace_exp_add_log_jensen_integral_posDef",
        latex: "\\operatorname{tr}\\exp\\!\\left(H+\\log\\int A\\,d\\mu\\right) \\ge \\int \\operatorname{tr}\\exp(H+\\log A)\\,d\\mu",
        blurb: "The measurable integral version of the Lieb trace Jensen inequality for positive-definite random matrices.",
        status: "proved",
      },
      {
        name: "Joint convexity of quantum relative entropy",
        lean: "relative_entropy_joint_convex",
        latex: "D(\\theta\\rho_1+(1-\\theta)\\rho_2\\,\\|\\,\\theta\\sigma_1+(1-\\theta)\\sigma_2) \\le \\theta D(\\rho_1\\|\\sigma_1)+(1-\\theta)D(\\rho_2\\|\\sigma_2)",
        blurb: "A real-matrix quantum relative entropy joint-convexity theorem built from the matrix perspective chain.",
        status: "proved",
      },
      {
        name: "Wedin sin-theta theorem for singular subspaces",
        lean: "wedin_sin_theta",
        latex: "\\max\\{\\|UU^\\top-\\hat U\\hat U^\\top\\|_F,\\|VV^\\top-\\hat V\\hat V^\\top\\|_F\\}\\le \\sqrt{2r}\\,\\|E\\|_{\\mathrm{op}}/\\delta",
        blurb: "For Ahat = A + E with a separated top-r singular spectrum and small operator-norm perturbation, the left and right singular subspace projectors move by at most a Wedin sin-theta bound.",
        status: "proved",
      },
    ],
  },
  {
    id: "low-rank-matrices",
    title: "Low-rank matrix recovery and completion tools",
    summary: "Nuclear-norm recovery under restricted isometry, compact-factor subgradients, and reusable tangent-space tools for matrix completion. The completion proof chain is still being developed.",
    theorems: [
      {
        name: "Stable nuclear-norm matrix recovery under RIP",
        lean: "matrix_rip_recovery_bound",
        latex: "\\|\\widehat A-A^\\star\\|_F\\le C_0(\\delta)\\,\\frac{\\|A^\\star-A_r^\\star\\|_*}{\\sqrt r}+C_1(\\delta)\\,\\varepsilon",
        blurb: "Under rank-4r restricted isometry with δ below √2−1, a feasible nuclear-norm minimizer has Frobenius error bounded by the rank-r approximation tail and observation noise. The positive constants depend on δ.",
        status: "proved",
      },
      {
        name: "Compact-factor nuclear-norm subgradient",
        lean: "nuclear_subgradient_compact",
        latex: "\\partial\\|\\cdot\\|_*(M)=\\{UV^\\top+W:U^\\top W=0,\\ WV=0,\\ \\|W\\|_{\\mathrm{op}}\\le1\\}",
        blurb: "For a positive-singular-value compact factorization M = U diag(σ) Vᵀ with orthonormal factor columns, characterizes the nuclear-norm subdifferential and supplies tangent-space certificate inequalities.",
        status: "proved",
      },
    ],
  },
  {
    id: "hd-concentration",
    title: "High-dimensional concentration",
    summary: "Concentration inequalities for high-dimensional random objects — sub-Gaussian maxima, the matrix Bernstein inequality for sums of independent random matrices, and the Hanson-Wright bound for quadratic forms.",
    theorems: [
      {
        name: "Matrix Bernstein inequality",
        lean: "matrix_bernstein",
        latex: "\\mathbb{P}\\!\\left(\\Big\\|\\sum_k X_k\\Big\\| \\ge t\\right) \\le 2n\\,\\exp\\!\\left(\\frac{-t^2/2}{\\sigma^2 + Rt/3}\\right)",
        blurb: "For a sum of independent, centered, Hermitian random matrices with spectral norm bounded by R and total variance σ², the operator norm of the sum has a Bernstein-type sub-exponential tail.",
        status: "proved",
      },
      {
        name: "Rectangular matrix Bernstein inequality",
        lean: "matrix_bernstein_rect",
        latex: "\\mathbb{P}\\!\\left(\\Big\\|\\sum_k X_k\\Big\\| \\ge t\\right) \\le (p+q)\\,\\exp\\!\\left(\\frac{-t^2/2}{\\sigma^2 + Rt/3}\\right)",
        blurb: "The matrix Bernstein bound extended to sums of independent centered rectangular p×q random matrices via Hermitian dilation, with variance the max of the two one-sided second-moment norms.",
        status: "proved",
      },
      {
        name: "Sub-Gaussian maximum tail bound",
        lean: "subgaussian_linf_tail",
        latex: "\\mathbb{P}\\!\\left(\\max_{i\\le n} |X_i| \\ge t\\right) \\le 2n\\,e^{-t^2/(2\\sigma^2)}",
        blurb: "A union bound giving a sub-Gaussian tail for the ℓ∞ norm (coordinate-wise maximum) of a centered sub-Gaussian random vector.",
        status: "proved",
      },
      {
        name: "Expected sub-Gaussian maximum bound",
        lean: "subgaussian_linf_expectation",
        latex: "\\mathbb{E}\\!\\left[\\max_{i\\le n} |X_i|\\right] \\le \\sigma\\sqrt{2\\log(2n)}",
        blurb: "The expected coordinate-wise maximum of a centered sub-Gaussian random vector grows only like σ times the square root of the log dimension.",
        status: "proved",
      },
      {
        name: "Hanson-Wright inequality",
        lean: "hanson_wright",
        latex: "\\mathbb{P}\\big(|X^\\top A X - \\mathbb{E}[X^\\top A X]| \\ge t\\big) \\le 2\\exp\\!\\left(-c\\min\\!\\Big(\\tfrac{t^2}{\\sigma^4\\|A\\|_F^2}, \\tfrac{t}{\\sigma^2\\|A\\|}\\Big)\\right)",
        blurb: "A quadratic form of a centered, independent-coordinate, sub-Gaussian random vector concentrates around its mean with a mixed sub-Gaussian / sub-exponential tail governed by the Frobenius and operator norms of A.",
        status: "proved",
      },
      {
        name: "Hanson-Wright inequality (isotropic)",
        lean: "hanson_wright_isotropic",
        latex: "\\mathbb{P}\\big(|X^\\top A X - \\operatorname{tr}A| \\ge t\\big) \\le 2\\exp\\!\\left(-c\\min\\!\\Big(\\tfrac{t^2}{\\sigma^4\\|A\\|_F^2}, \\tfrac{t}{\\sigma^2\\|A\\|}\\Big)\\right)",
        blurb: "The isotropic specialization of Hanson-Wright, where the centering term is exactly the trace of A.",
        status: "proved",
      },
    ],
  },
  {
    id: "covariance",
    title: "Covariance matrices",
    summary: "Finite-sample covariance estimates and asymptotic sample-covariance spectra, including the Marchenko–Pastur law and Bai–Yin edges from Statlib.RandomMatrix.",
    theorems: [
      {
        name: "Sample covariance matrix concentration",
        lean: "sampleCovariance_concentration",
        latex: "\\mathbb{P}\\big(\\|\\hat\\Sigma - \\Sigma\\| \\ge C\\sigma^2(\\sqrt{(n+t)/m} + (n+t)/m)\\big) \\le 2e^{-t}",
        blurb: "For i.i.d. centered sub-Gaussian vectors there is a universal constant so the sample second-moment matrix concentrates around the true covariance in operator norm with exponential tails.",
        status: "proved",
      },
      {
        name: "Sample covariance concentration (fixed-confidence form)",
        lean: "sampleCovariance_confidence",
        latex: "\\|\\hat\\Sigma - \\Sigma\\| \\le C\\sigma^2\\big(\\sqrt{(n+\\log(2/\\delta))/m} + (n+\\log(2/\\delta))/m\\big) \\text{ w.p. } \\ge 1-\\delta",
        blurb: "Restates the concentration bound as a high-probability operator-norm error guarantee holding with probability at least 1 minus delta.",
        status: "proved",
      },
      {
        name: "Unbiasedness of the sample second-moment estimator",
        lean: "sampleSecondMoment_unbiased",
        latex: "\\mathbb{E}[\\hat\\Sigma_{ij}] = \\Sigma_{ij} \\quad \\forall i,j",
        blurb: "Each entry of the sample second-moment matrix is an unbiased estimate of the corresponding entry of the population covariance matrix.",
        status: "proved",
      },
      {
        name: "Sample second-moment (covariance) matrix",
        lean: "sampleSecondMoment",
        latex: "\\hat\\Sigma(\\omega) = \\frac{1}{m}\\sum_{k=1}^m X_k(\\omega) X_k(\\omega)^\\top",
        blurb: "The headline estimator: the empirical average of outer products of the sample vectors, a random symmetric matrix.",
        status: "proved",
      },
      {
        name: "Isotropic norm concentration",
        lean: "isotropic_norm_concentration",
        latex: "\\mathbb{P}\\big(\\big|\\|X\\|^2 - n\\big| \\ge t\\big) \\le 2\\exp\\!\\big(-c\\min(t^2/(\\sigma^4 n),\\, t/\\sigma^2)\\big)",
        blurb: "An isotropic sub-Gaussian vector has squared norm tightly concentrated about its dimension n, with Bernstein-type sub-exponential tails.",
        status: "proved",
      },
      {
        name: "Marchenko–Pastur law for sample covariance",
        lean: "marchenko_pastur_convergence",
        latex: "\\mu_{X_n^\\top X_n/n} \\Rightarrow \\mu_{\\mathrm{MP},\\gamma}\\quad\\text{a.s.}",
        blurb: "For IID sample-covariance ensembles with aspect ratio tending to a positive limit and a uniform fourth-moment bound, the empirical spectral measures converge weakly almost surely to the Marchenko–Pastur law.",
        status: "proved",
      },
      {
        name: "Bai–Yin sample-covariance spectral edges",
        lean: "SampleCovariance.ae_tendsto_norm_and_lowerEdgeEigenvalue",
        latex: "\\|X_n^\\top X_n/n\\|\\to(1+\\sqrt\\gamma)^2,\\quad\\lambda_{\\mathrm{nonforced}}\\to(1-\\sqrt\\gamma)^2\\quad\\text{a.s.}",
        blurb: "For centered, unit-variance IID entries with finite fourth moment, the covariance operator norm and first nonforced eigenvalue converge almost surely to the upper and lower spectral edges.",
        status: "proved",
      },
    ],
  },
  {
    id: "hd-geometry",
    title: "High-dimensional geometry",
    summary: "Geometric foundations of high-dimensional statistics: covering numbers, Johnson-Lindenstrauss dimension reduction, isotropic and anisotropic RIP, and restricted eigenvalue transfers.",
    theorems: [
      {
        name: "Covering number bounds for the Euclidean unit ball",
        lean: "covering_number_euclidean_ball",
        latex: "(1/\\varepsilon)^n \\le N(B_2^n,\\varepsilon) \\le \\lceil 3/\\varepsilon \\rceil^{\\,n}",
        blurb: "The Euclidean unit ball has matching volumetric lower and constructive upper covering-number bounds, up to constants.",
        status: "proved",
      },
      {
        name: "Covering number lower bound (volumetric)",
        lean: "covering_number_euclidean_ball_lower",
        latex: "(1/\\varepsilon)^n \\le N(B_2^n,\\varepsilon)",
        blurb: "Any epsilon-cover of the unit ball must contain at least (1/epsilon)^n points, matching the upper bound up to constants.",
        status: "proved",
      },
      {
        name: "Johnson-Lindenstrauss embedding (probabilistic)",
        lean: "jl_distortion_probabilistic",
        latex: "\\Pr\\big[\\forall i,j:\\,(1-\\varepsilon)\\|v_{ij}\\|^2 \\le \\tfrac1k\\|\\Phi v_{ij}\\|^2 \\le (1+\\varepsilon)\\|v_{ij}\\|^2\\big] \\ge 1 - 2N^2 e^{-k\\varepsilon^2/4000}",
        blurb: "A random k-by-n sub-Gaussian projection preserves all pairwise distances among N points up to (1±epsilon) distortion with high probability.",
        status: "proved",
      },
      {
        name: "Restricted isometry property of sub-Gaussian matrices",
        lean: "subgaussian_rip_sample_complexity",
        latex: "m \\gtrsim \\sigma^4 s\\,\\log(en/s)/\\delta^2 \\;\\Rightarrow\\; \\Pr[X \\text{ is } (s,\\delta)\\text{-RIP}] \\ge 1 - 2e^{-c\\delta^2 m/\\sigma^4}",
        blurb: "An m-by-n matrix with i.i.d. isotropic sub-Gaussian rows satisfies the (s,delta) restricted isometry property with high probability once m exceeds order s·log(en/s)/delta^2.",
        status: "proved",
      },
      {
        name: "Anisotropic sub-Gaussian RIP tail bound",
        lean: "subgaussian_rip_tail_anisotropic",
        latex: "m \\gtrsim \\frac{\\sigma^4}{\\kappa^2}\\frac{s\\log(en/s)}{\\delta^2}\\Rightarrow \\Pr\\!\\left[\\forall s\\text{-sparse }\\beta,\\ (1\\pm\\delta)\\beta^\\top\\Sigma\\beta\\right]\\ge 1-2e^{-c\\delta^2m\\kappa^2/\\sigma^4}",
        blurb: "A heterogeneous-covariance RIP concentration inequality: sub-Gaussian rows concentrate around their covariance quadratic form under a covariance lower bound κ.",
        status: "proved",
      },
      {
        name: "RIP implies restricted eigenvalue condition",
        lean: "rip_implies_uniformRE",
        latex: "(n,\\delta)\\text{-RIP},\\quad 0<\\delta<\\sqrt2-1\\quad\\Rightarrow\\quad (s,3)\\text{-uniform RE with }\\kappa=\\sqrt{1-\\delta(1+\\sqrt2)}",
        blurb: "Full ambient-order RIP gives the uniform restricted-eigenvalue condition used in LASSO bounds. The theorem requires RIP at order n, rather than only at order 2s.",
        status: "proved",
      },
    ],
  },
  {
    id: "hd-regression",
    title: "High-dimensional regression",
    summary: "Restricted-eigenvalue and LASSO bounds for fixed and sub-Gaussian random designs, plus conditional debiased-inference and Wald-coverage transfers.",
    theorems: [
      {
        name: "LASSO solution (minimizer of the LASSO objective)",
        lean: "IsLassoSolution",
        latex: "\\hat\\beta \\in \\arg\\min_{\\beta}\\ \\tfrac{1}{2m}\\|y-X\\beta\\|_2^2 + \\lambda\\|\\beta\\|_1",
        blurb: "Defines the LASSO estimator as a minimizer of the squared-error plus L1-penalty objective over all coefficient vectors.",
        status: "proved",
      },
      {
        name: "LASSO oracle prediction-error bound",
        lean: "lasso_oracle_prediction",
        latex: "\\tfrac{1}{m}\\|X(\\hat\\beta-\\beta^\\star)\\|_2^2 \\le \\frac{16\\,\\lambda^2 s}{\\kappa^2}",
        blurb: "Under the Restricted Eigenvalue condition RE(s,3,κ) and a noise control on λ, the in-sample prediction error of the LASSO is bounded by a sparsity-scaled multiple of λ².",
        status: "proved",
      },
      {
        name: "LASSO oracle L1 estimation bound",
        lean: "lasso_oracle_l1",
        latex: "\\|\\hat\\beta-\\beta^\\star\\|_1 \\le \\frac{8\\,\\lambda s}{\\kappa^2}",
        blurb: "The L1 estimation error of the LASSO is bounded by a sparsity-scaled multiple of λ under the Restricted Eigenvalue condition.",
        status: "proved",
      },
      {
        name: "LASSO oracle L2 (support-restricted) bound",
        lean: "lasso_oracle_l2",
        latex: "\\sum_{j\\in S}(\\hat\\beta_j-\\beta^\\star_j)^2 \\le \\Big(\\frac{4\\lambda}{\\kappa^2}\\Big)^2 s",
        blurb: "The squared L2 estimation error restricted to the true support S is bounded by a sparsity-scaled function of λ and the RE constant κ.",
        status: "proved",
      },
      {
        name: "LASSO cone condition",
        lean: "lasso_cone_condition",
        latex: "\\|(\\hat\\beta-\\beta^\\star)_{S^c}\\|_1 \\le 3\\,\\|(\\hat\\beta-\\beta^\\star)_{S}\\|_1",
        blurb: "Any LASSO solution's error vector lies in the cone where off-support L1 mass is at most three times the on-support L1 mass, enabling the RE condition to apply.",
        status: "proved",
      },
      {
        name: "Fixed-design LASSO oracle bound under L1-RSE",
        lean: "fixed_design_lasso_oracle_of_l1RSE",
        latex: "\\frac1m\\|X(\\hat\\beta-\\beta^\\star)\\|_2^2+\\lambda\\|\\hat\\beta-\\beta^\\star\\|_1 \\lesssim \\frac{s\\lambda^2}{\\kappa^2}",
        blurb: "A fixed-design LASSO oracle inequality stated through an L1 restricted-strong-eigenvalue condition.",
        status: "proved",
      },
      {
        name: "Sub-Gaussian random-design L1-RSE",
        lean: "subgaussian_design_l1RSE",
        latex: "\\Pr\\!\\left(\\operatorname{L1RSE}(X,\\kappa/2,C\\sigma^4\\log(p)/(\\kappa m))\\right)\\ge 1-2e^{-c m\\kappa^2/\\sigma^4}",
        blurb: "Independent centered sub-Gaussian design rows with covariance bounded below by κI satisfy an L1 restricted-strong-eigenvalue condition with an explicit tolerance and exponential failure bound.",
        status: "proved",
      },
      {
        name: "Random-design LASSO oracle inequality",
        lean: "subgaussian_random_design_lasso_oracle",
        latex: "\\frac{\\|X(\\hat\\beta-\\beta^\\star)\\|_2^2}{m}\\le\\frac{64s\\lambda^2}{\\kappa}",
        blurb: "With independent sub-Gaussian design/noise pairs, a covariance lower bound, sparsity and tuning conditions, every LASSO minimizer satisfies high-probability prediction, L1 and squared L2 error bounds; the theorem does not assert existence of a minimizer.",
        status: "proved",
      },
      {
        name: "Debiased LASSO Wald coverage under score and error conditions",
        lean: "tendsto_measure_debiasedLasso_standardWaldCI_coverage_iidScoreSum_real",
        latex: "\\mathbb{P}\\!\\left(\\beta_j\\in \\hat b_j \\pm c\\,\\hat s_j/a_n\\right)\\to 1-\\alpha",
        blurb: "Given an IID score representation, row-approximation error and L1-rate control, consistent standard errors, and Gaussian critical-value calibration, the debiased LASSO Wald interval has asymptotic coverage. The theorem assumes these inputs.",
        status: "proved",
      },
      {
        name: "Growing-dimension debiased LASSO Wald transfer",
        lean: "debiasedLasso_growing_dimension_studentized_wald_transfer",
        latex: "\\Pr\\!\\left(\\beta_{j_n}\\in\\mathrm{CI}_n\\right)\\to 1-\\alpha",
        blurb: "A conditional transfer theorem for changing dimensions and sample-dependent approximate inverses: given score CLT, row-error and L1-rate control, and consistent standard errors, studentized convergence yields Wald coverage. It does not construct those inputs.",
        status: "proved",
      },
    ],
  },
  {
    id: "spectral",
    title: "Spectral analysis",
    summary: "Eigenvalue and eigenspace perturbation bounds, together with Wigner semicircle and operator-norm limits from Statlib.RandomMatrix.",
    theorems: [
      {
        name: "Weyl's inequality (per-index form)",
        lean: "weyl_sorted",
        latex: "|\\tilde\\lambda_k(A+E) - \\tilde\\lambda_k(A)| \\le \\lVert E\\rVert_{\\mathrm{op}}",
        blurb: "Each sorted eigenvalue of a Hermitian matrix moves by at most the operator norm of the perturbation.",
        status: "proved",
      },
      {
        name: "Davis-Kahan eigenvector bound",
        lean: "davis_kahan_eigvec",
        latex: "\\exists\\,\\hat u:\\ \\lVert \\hat u - u\\rVert_2 \\le \\tfrac{4\\lVert E\\rVert_{\\mathrm{op}}}{\\Delta}",
        blurb: "For a simple eigenvalue with eigengap Δ and a small symmetric perturbation, the perturbed unit eigenvector stays within 4‖E‖/Δ of the original.",
        status: "proved",
      },
      {
        name: "Davis-Kahan subspace bound (rank-r)",
        lean: "davis_kahan_subspace",
        latex: "\\lVert \\hat U\\hat U^\\top - UU^\\top\\rVert_F^2 \\le \\left(\\tfrac{2r\\lVert E\\rVert_{\\mathrm{op}}}{\\Delta}\\right)^2",
        blurb: "The r-dimensional invariant subspace of a Hermitian matrix is stable in Frobenius distance, controlled by the spectral gap separating the eigenvalue cluster.",
        status: "proved",
      },
      {
        name: "PCA eigenvector perturbation via covariance concentration",
        lean: "pca_eigvec_perturbation",
        latex: "\\lVert \\hat u_k - u_k\\rVert_2 \\le \\tfrac{2C\\sigma^2}{\\Delta}\\sqrt{\\tfrac{n+\\log(2/\\delta)}{m}}",
        blurb: "With high probability the empirical eigenvector from m sub-Gaussian samples converges to the population eigenvector at a rate set by dimension, sample size, and eigengap.",
        status: "proved",
      },
      {
        name: "Wigner semicircle law",
        lean: "wigner_semicircle_convergence",
        latex: "\\mu_{W_n/\\sqrt n}\\Rightarrow\\mu_{\\mathrm{sc}}\\quad\\text{a.s.}",
        blurb: "For symmetric Wigner ensembles with independent upper-triangular entries and uniform moment bounds of every order, the empirical spectral measures converge weakly almost surely to the semicircle law.",
        status: "proved",
      },
      {
        name: "Bounded Wigner operator-norm limit",
        lean: "Wigner.norm_tail_le_and_ae_tendsto_norm",
        latex: "\\|W_n/\\sqrt n\\|\\to 2\\quad\\text{a.s.}",
        blurb: "For Wigner ensembles whose entries share a uniform almost-sure bound, the normalized operator norm converges almost surely to 2, with an eventual upper-tail bound at most any fixed inverse power of n.",
        status: "proved",
      },
    ],
  },
  {
    id: "nonparametric-approximation",
    title: "Nonparametric approximation",
    summary: "Approximation-error bounds for finite sieves, Holder balls, splines, wavelets, RKHS balls, and neural-network candidate classes.",
    theorems: [
      {
        name: "Sieve zero-order self-approximation",
        lean: "finite_linear_span_class_approximation_error_self_series_le_zero",
        latex: "\\mathcal{E}(\\operatorname{span}\\{\\phi_j\\}_{j<m},\\sum_j\\theta_j\\phi_j)\\le 0",
        blurb: "The finite linear span has zero approximation error against one of its own series functions, giving the 0-order sieve base theorem.",
        status: "proved",
      },
      {
        name: "Zero-order Holder selector-indicator sieve rate",
        lean: "selector_indicator_uniform_sieve_holder_approximation_rate_of_cover",
        latex: "\\exists\\phi:\\ \\forall f_0\\in\\mathcal{H}^{\\alpha}(C,B),\\ \\mathcal{E}_m(f_0)\\le \\nu(X)(C A^{\\alpha})^2 m^{-2\\alpha/d}",
        blurb: "A measurable m-cell selector cover gives a piecewise-constant selector-indicator sieve with integrated squared-error rate m^{-2 alpha / d} over a Holder ball.",
        status: "proved",
      },
      {
        name: "Unit-cube zero-order Holder grid rate",
        lean: "unit_cube_selector_indicator_uniform_sieve_holder_approximation_grid_rate",
        latex: "\\mathcal{E}_{K^d}(f_0)\\le \\nu([0,1]^d) C^2 K^{-2\\alpha}",
        blurb: "On the unit cube, a selector-indicator grid realizes the same zero-order Holder sieve approximation rate.",
        status: "proved",
      },
      {
        name: "Finite linear span approximation from pointwise series error",
        lean: "finite_linear_span_class_approximation_error_le_of_pointwise_series_approximation",
        latex: "\\sup_x |\\sum_{j<m}\\theta_j\\phi_j(x)-f_0(x)|\\le\\varepsilon \\Rightarrow \\mathcal{E}(\\operatorname{span}\\phi,f_0)\\le \\nu(X)\\varepsilon^2",
        blurb: "A pointwise series approximation bound transfers to an integrated squared-error class-approximation bound.",
        status: "proved",
      },
      {
        name: "Uniform sieve approximation from pointwise series witnesses",
        lean: "exists_uniform_sieve_approximation_error_bound_of_pointwise_series_approximation",
        latex: "\\forall f_0\\in\\mathcal{F}\\,\\exists\\theta:\\sup_x |s_\\theta(x)-f_0(x)|\\le\\varepsilon \\Rightarrow \\forall f_0\\in\\mathcal{F},\\ \\mathcal{E}_m(f_0)\\le \\nu(X)\\varepsilon^2",
        blurb: "Uniform pointwise series witnesses imply a uniform sieve approximation-error guarantee for a whole function class.",
        status: "proved",
      },
      {
        name: "Holder selector-net class approximation rate",
        lean: "selector_indicator_holder_class_approximation_error_le_rate",
        latex: "\\nu(X)(C\\varepsilon^\\alpha)^2\\le R\\quad\\Rightarrow\\quad\\mathcal{E}(\\mathcal{F}_m,f)\\le R",
        blurb: "For a measurable selector-indicator sieve with an ε-cover and a Holder target, a supplied rate bound transfers to class approximation error.",
        status: "proved",
      },
      {
        name: "High-order multivariate B-spline Holder rate",
        lean: "unit_cube_bspline_high_order_holder_smooth_uniform_sieve_approximation_rate",
        latex: "f_0\\in\\mathcal{H}^{r+\\beta}([0,1]^d)\\implies\\mathcal{E}_{m_K}(f_0)\\le M\\,m_K^{-2(r+\\beta)/d}",
        mobileLatex: "\\begin{gathered}f_0\\in\\mathcal{H}^{r+\\beta}([0,1]^d)\\implies\\\\\\mathcal{E}_{m_K}(f_0)\\le M\\,m_K^{-2(r+\\beta)/d}\\end{gathered}",
        blurb: "A positive-degree tensor-product B-spline system on the high-dimensional unit cube achieves the uniform squared-error sieve rate m^(-2(r+beta)/d) over the trace Holder-smooth ball.",
        status: "proved",
      },
      {
        name: "Wavelet Holder approximation",
        lean: "wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate",
        latex: "\\mathcal{E}_m(\\mathcal{H}^{r+\\beta})\\le \\nu(X)A^2 m^{-2(r+\\beta)/d}",
        blurb: "A wavelet sieve converts a Holder-smooth projection-rate assumption and exact dyadic basis count into an integrated squared-error guarantee.",
        status: "proved",
      },
      {
        name: "RKHS ball approximation from a pointwise witness",
        lean: "rkhsBall_classApproximationError_le_of_exists_pointwise",
        latex: "\\exists f\\in\\mathcal{H}_R:\\sup_x |f(x)-f_0(x)|\\le\\varepsilon \\Rightarrow \\mathcal{E}(\\mathcal{H}_R,f_0)\\le \\nu(X)\\varepsilon^2",
        blurb: "A reusable RKHS approximation interface: a pointwise candidate in the ball gives an integrated class-approximation bound.",
        status: "proved",
      },
      {
        name: "Uniform ReLU approximation of a Holder ball",
        lean: "exists_reluNetworkClass_holderSmoothBall_unitCube_uniform_architecture",
        latex: "\\forall\\varepsilon>0,\\;\\exists L,W,\\;\\forall f\\in\\mathcal{H}^{r+\\beta}_{C,B},\\;\\exists g\\in\\mathcal{N}_{L,W}:\\;\\sup_{x\\in[0,1]^d}|g(x)-f(x)|\\le\\varepsilon",
        blurb: "For any positive accuracy and Holder-smooth ball on the unit cube, one fully connected ReLU architecture admits an approximant for every function in the ball. The architecture is chosen uniformly over the ball.",
        status: "proved",
      },
    ],
  },
  {
    id: "nonparametric-vocabulary",
    title: "Nonparametric vocabulary",
    summary: "Reusable definitions and measurability/continuity facts for risks, sieves, splines, wavelets, kernels, RKHS balls, neural networks, estimators, and losses.",
    theorems: [
      {
        name: "Tensor-product spline sieve measurability",
        lean: "tensorProductSplineSieve_measurable",
        latex: "s\\in\\mathcal{S}_{\\mathrm{spline}} \\Rightarrow s\\ \\text{is measurable}",
        blurb: "A reusable measurability fact for tensor-product spline sieve elements.",
        status: "proved",
      },
      {
        name: "Tensor-product spline sieve continuity",
        lean: "tensorProductSplineSieve_continuous",
        latex: "s\\in\\mathcal{S}_{\\mathrm{spline}} \\Rightarrow s\\ \\text{is continuous}",
        blurb: "A continuity interface for spline sieve candidates over topological domains.",
        status: "proved",
      },
      {
        name: "Wavelet sieve measurability",
        lean: "waveletSieve_measurable_of_system",
        latex: "s\\in\\mathcal{S}_{\\mathrm{wavelet}} \\Rightarrow s\\ \\text{is measurable}",
        blurb: "A measurability theorem for wavelet sieve functions built from a measurable system.",
        status: "proved",
      },
      {
        name: "Wavelet sieve continuity",
        lean: "waveletSieve_continuous_of_system",
        latex: "s\\in\\mathcal{S}_{\\mathrm{wavelet}} \\Rightarrow s\\ \\text{is continuous}",
        blurb: "A continuity theorem for wavelet sieve functions built from a continuous system.",
        status: "proved",
      },
    ],
  },
  {
    id: "nonparametric-oracle",
    title: "Oracle interfaces",
    summary: "Risk and oracle-comparison interfaces for estimator classes, prediction losses, and candidate families.",
    theorems: [
      {
        name: "Oracle risk is bounded by any member",
        lean: "oracleRisk_le_of_member",
        latex: "\\inf_{f\\in\\mathcal{F}} R(f)\\le R(f_i)",
        blurb: "The abstract oracle risk for a candidate family is bounded above by the prediction risk of each admissible member.",
        status: "proved",
      },
    ],
  },
  {
    id: "stochastic-order",
    title: "Stochastic-order asymptotics",
    summary: "Big-O and little-o in probability, rate bounds, Slutsky-type product theorems, and convergence bridges connecting stochastic orders to classical limit theorems.",
    theorems: [
      {
        name: "Slutsky product theorem (big-O × little-o)",
        lean: "isBigOInProbability_mul_isLittleOInProbability",
        latex: "X_n = O_{\\mathbb{P}}(1),\\ Y_n = o_{\\mathbb{P}}(1) \\Rightarrow X_n Y_n = o_{\\mathbb{P}}(1)",
        blurb: "The product of a probabilistically bounded sequence and a sequence converging in probability to zero also converges to zero in probability.",
        status: "proved",
      },
      {
        name: "Little-o rate refinement under deterministic scaling",
        lean: "isLittleOInProbability_mul_rate",
        latex: "Y_n = o_{\\mathbb{P}}(r_n) \\Rightarrow a_n Y_n = o_{\\mathbb{P}}(a_n r_n)",
        blurb: "Little-o probability rates scale linearly with deterministic sequences, enabling rate transfer across normalizations.",
        status: "proved",
      },
    ],
  },
  {
    id: "uniform-integrability",
    title: "Uniform integrability",
    summary: "Uniformly integrable families, Vitali convergence, integral-convergence bridges, and conditions ensuring L¹ convergence from convergence in probability.",
    theorems: [
      {
        name: "Vitali convergence theorem",
        lean: "inLpConvergence_one_of_inProbabilityConvergence_of_isUniformIntegrable",
        latex: "X_n\\xrightarrow{\\mathbb{P}}X,\\ \\{X_n\\}\\ \\text{UI} \\Rightarrow X_n\\xrightarrow{L^1}X",
        blurb: "Convergence in probability plus uniform integrability implies L¹ convergence.",
        status: "proved",
      },
      {
        name: "Integral convergence under UI domination",
        lean: "tendsto_integral_continuousLinearMap_of_inProbabilityConvergence_of_isUniformIntegrable",
        latex: "\\{X_n\\}\\ \\text{UI},\\ X_n\\xrightarrow{\\mathbb{P}}X \\Rightarrow \\mathbb{E}[X_n]\\to\\mathbb{E}[X]",
        blurb: "For uniformly integrable sequences converging in probability, expectations converge.",
        status: "proved",
      },
    ],
  },
  {
    id: "conformal",
    title: "Conformal prediction",
    summary: "Reusable score-coverage and event-inclusion interfaces for conformal prediction, plus measurable finite-score ranking vocabulary.",
    theorems: [
      {
        name: "Prediction coverage from score coverage",
        lean: "prediction_coverage_of_score_subset",
        latex: "\\operatorname{ScoreCoveredBy}(s,t)\\subseteq E,\\quad \\operatorname{HasScoreCoverage}(s,t,\\alpha)\\Rightarrow\\operatorname{MarginalCoverage}(E,\\alpha)",
        blurb: "A proved score-coverage event transfers its marginal coverage bound to any prediction event containing it.",
        status: "proved",
      },
      {
        name: "Prediction miscoverage from score miscoverage",
        lean: "prediction_miscoverage_of_subset",
        latex: "E_{\\mathrm{bad}}\\subseteq\\operatorname{ScoreMiscoveredBy}(s,t),\\quad \\operatorname{HasScoreMiscoverageBound}(s,t,\\alpha)\\Rightarrow\\operatorname{MarginalEventBound}(E_{\\mathrm{bad}},\\alpha)",
        blurb: "A score miscoverage bound transfers to any smaller bad-prediction event.",
        status: "proved",
      },
    ],
  },
];

for (const topic of topics) {
  topic.theorems.push(...(recentTheorems[topic.id] ?? []));
  topic.theorems.push(...(releaseTheorems[topic.id] ?? []));
}
topics.push(...recentTopics, ...releaseTopics);
