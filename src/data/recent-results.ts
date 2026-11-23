import type { TheoremEntry, TopicArea } from "./theorems";

// Selected additions from the verified November 2026 Statlib release.
// The complete source tree and counts are refreshed separately.
export const recentTheorems: Record<string, TheoremEntry[]> = {
  statistics: [
    {
      name: "Frisch–Waugh–Lovell residualization identity",
      lean: "frisch_waugh_lovell_identity",
      latex: "\\hat\\gamma=(X_2^\\top M_1X_2)^{-1}X_2^\\top M_1y",
      blurb: "For a full-column-rank block design, the second coefficient block of a least-squares minimizer equals the regression coefficient after residualizing against the first block.",
      status: "proved",
    },
    {
      name: "Exact ridge regression mean squared error",
      lean: "ridge_regression_mean_squared_error",
      latex: "\\mathbb{E}\\|\\hat\\beta-\\beta^\\star\\|^2=\\lambda^2\\|A^{-1}\\beta^\\star\\|^2+\\sigma^2\\operatorname{tr}(A^{-1}X^\\top XA^{-1})",
      blurb: "For a fixed design and square-integrable centered noise with covariance σ²I, positive ridge regularization gives the exact coefficient bias–variance identity, with A = XᵀX + λI.",
      status: "proved",
    },
    {
      name: "Exact Student-t law for OLS contrasts",
      lean: "exact_student_t_distribution_ols_contrast",
      latex: "\\frac{a^\\top\\hat\\beta-c}{\\hat\\sigma\\sqrt{a^\\top(X^\\top X)^{-1}a}}\\sim t_{n-p}",
      blurb: "Under full column rank, n > p, spherical Gaussian noise and a nonzero contrast satisfying aᵀβ⋆ = c, the usual OLS contrast statistic has the exact Student-t law with n − p degrees of freedom.",
      status: "proved",
    },
  ],
  "hd-concentration": [
    {
      name: "Gaussian maximum comparison under covariance perturbation",
      lean: "gaussianMax_kolmogorov_comparison",
      latex: "\\sup_x|\\Pr(\\max_jX_j\\le x)-\\Pr(\\max_jY_j\\le x)|\\le C(a,b)\\Delta^{1/3}\\max\\{1,\\log(p/\\Delta)\\}^{2/3}",
      blurb: "For p ≥ 2 and centered Gaussian vectors, the maximum CDFs are controlled by entrywise covariance discrepancy Δ. The comparison variances are bounded between positive a and b; covariance may be singular, and Δ = 0 has an explicit zero bound.",
      status: "proved",
    },
  ],
  "hd-regression": [
    {
      name: "Lasso coordinatewise maximum-error bound",
      lean: "lasso_infinity_norm_error_bound",
      latex: "\\Pr\\!\\left(\\forall\\hat\\theta\\in\\operatorname{argmin}L,\\ \\|\\hat\\theta-\\theta^\\star\\|_\\infty\\le\\frac{6\\sigma}{\\gamma}\\sqrt{\\frac{\\log d}{n}}\\right)\\ge1-\\frac2d",
      blurb: "With normalized fixed-design columns, sparse truth, spherical Gaussian noise and the stated cone invertibility bound γ, every Lasso minimizer has the displayed coordinate error bound at tuning λ = 4σ√(log d / n).",
      status: "proved",
    },
  ],
  spectral: [
    {
      name: "GUE largest-eigenvalue Tracy–Widom limit",
      lean: "gue_largest_eigenvalue_tracy_widom_limit",
      latex: "n^{2/3}\\!\\left(\\frac{\\lambda_{\\max}(G_n)}{\\sqrt n}-2\\right)\\xrightarrow{d}\\mathrm{TW}_2",
      blurb: "For the formal GUE coordinate law, the scaled largest-eigenvalue laws converge weakly, with pointwise CDF convergence, to the unique probability measure whose CDF is the concrete Airy Fredholm determinant.",
      status: "proved",
    },
  ],
};

export const recentTopics: TopicArea[] = [
  {
    id: "information-theory",
    title: "Information theory & measure kernels",
    summary: "KL product and chain identities, Radon–Nikodym factorization, Hellinger distance, and Gaussian change-of-measure foundations.",
    theorems: [
      {
        name: "KL additivity for finite product measures",
        lean: "klDiv_pi",
        latex: "D_{\\mathrm{KL}}\\!\\left(\\bigotimes_iP_i\\,\\middle\\|\\,\\bigotimes_iQ_i\\right)=\\sum_iD_{\\mathrm{KL}}(P_i\\|Q_i)",
        blurb: "The relative entropy of two finite products of probability measures equals the sum of the coordinate relative entropies, including extended-valued cases.",
        status: "proved",
      },
      {
        name: "Conditional-product KL chain rule",
        lean: "klDiv_conditional_pi_chain",
        latex: "D_{\\mathrm{KL}}(Q\\otimes K\\|H\\otimes L)=D_{\\mathrm{KL}}(Q\\|H)+\\int\\sum_iD_{\\mathrm{KL}}(K_i(\\theta)\\|L_i(\\theta))\\,dQ(\\theta)",
        blurb: "For a positive finite coordinate count and measurable families of probability measures satisfying the stated countability and KL-measurability conditions, joint KL splits into marginal KL and the expected sum of conditional coordinate KLs.",
        status: "proved",
      },
    ],
  },
  {
    id: "markov-chain",
    title: "Markov-chain Monte Carlo",
    summary: "Formal Markov-kernel and invariant-measure results for Hamiltonian Monte Carlo, and rejection-based lower bounds for Metropolis–Hastings.",
    theorems: [
      {
        name: "Hamiltonian Monte Carlo target invariance",
        lean: "hmcKernel_invariant",
        latex: "\\int K_{U,\\varepsilon,L}(x,A)\\,d\\pi(x)=\\pi(A)",
        blurb: "For positive dimension and step size, differentiable potential U and a probability density proportional to exp(−U), the formal HMC kernel with any fixed leapfrog-step count preserves the target measure.",
        status: "proved",
      },
    ],
  },
  {
    id: "nonparametric-estimation",
    title: "Nonparametric estimation & density risk",
    summary: "Kernel and orthogonal-series density estimators, integrated L² risk, nonexpansive density correction, and functional-data estimation.",
    theorems: [
      {
        name: "Kernel density mean and exact variance",
        lean: "kernel_density_mean_variance",
        latex: "\\mathbb{E}\\hat f_h(x)=\\int K(u)f(x+hu)\\,du",
        blurb: "For independent samples with a common bounded density and a nonnegative normalized square-integrable kernel, the KDE has the displayed mean and an exact finite-sample variance formula at every positive bandwidth.",
        status: "proved",
      },
      {
        name: "Kernel density L1-error concentration",
        lean: "kernel_density_l1_error_concentration",
        latex: "\\Pr\\!\\left(\\|\\hat f_h-f\\|_1\\ge\\mathbb{E}\\|\\hat f_h-f\\|_1+\\delta\\right)\\le e^{-n\\delta^2/8}",
        blurb: "For independent identically distributed density samples, a nonnegative normalized integrable kernel, positive bandwidth and δ ≥ 0, the integrated absolute error concentrates around its expectation.",
        status: "proved",
      },
      {
        name: "Nonexpansive density correction with a risk bound",
        lean: "exists_nonexpansive_density_projection",
        latex: "\\mathbb{E}\\|\\pi(X)-f\\|_2^2+\\mathbb{E}\\|X-\\pi(X)\\|_2^2\\le\\mathbb{E}\\|X-f\\|_2^2",
        blurb: "Over a probability reference measure, a single 1-Lipschitz L² projection returns nonnegative unit-mass densities. For every square-integrable random estimate and true L² density, correction risk plus squared residual is bounded by the original risk.",
        status: "proved",
      },
    ],
  },
];
