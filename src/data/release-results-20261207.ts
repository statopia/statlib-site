import type { TheoremEntry, TopicArea } from "./theorems";

// Representative additions from Statlib commit 11a65d5 (2026-12-07).
export const releaseTheorems: Record<string, TheoremEntry[]> = {
  covariance: [
    {
      name: "Hilbert-space empirical covariance Bernstein bound",
      lean: "empirical_covariance_operator_bernstein",
      latex: "\\Pr\\!\\left(\\|\\widehat C_n-C\\|_{\\mathrm{op}}>2048B^2\\!\\left(\\sqrt{t/n}+t/n\\right)\\right)\\le4e^{-t}",
      blurb: "For iid observations in a complete separable real Hilbert space with norm at most B, the sample-mean-centered covariance with divisor n concentrates in operator norm. The theorem also gives positivity, the population covariance identity and a sharper moment-dependent bound; n > 0 and t ≥ 0.",
      status: "proved",
    },
  ],
  spectral: [
    {
      name: "Asymptotic independence of the two GUE spectral edges",
      lean: "gue_extreme_eigenvalues_asymptotically_independent",
      latex: "\\Pr(L_n\\le s,\\ R_n\\le t)\\longrightarrow F_2(s)F_2(t)",
      blurb: "Under the formal GUE law, the largest and reflected smallest eigenvalue fluctuations have a joint CDF converging to the product of the Airy Fredholm CDFs, for every pair of real thresholds.",
      status: "proved",
    },
    {
      name: "Tracy–Widom calibration for the GUE spectral norm",
      lean: "gue_spectral_norm_tracy_widom_calibration",
      latex: "\\Pr\\!\\left(n^{2/3}\\!\\left(\\|G_n/\\sqrt n\\|-2\\right)\\le s\\right)\\longrightarrow F_2(s)^2",
      blurb: "The spectral-norm fluctuation is the maximum of the two edge fluctuations. Its limiting CDF is F₂², yielding asymptotic coverage 1 − α at the Tracy–Widom quantile with probability level √(1 − α), for 0 < α < 1.",
      status: "proved",
    },
  ],
};

export const releaseTopics: TopicArea[] = [
  {
    id: "nonparametric-minimax",
    title: "Nonparametric minimax rates",
    summary: "Matching statistical lower and constructive upper bounds for Hölder density estimation and random-design regression on the unit cube.",
    theorems: [
      {
        name: "Hölder density estimation minimax rate",
        lean: "unit_cube_holder_density_minimax_rate",
        latex: "c\\,n^{-2\\alpha/(2\\alpha+d)}\\le\\inf_{\\hat f}\\sup_f\\mathbb{E}_f\\|\\hat f-f\\|_2^2\\le C\\,n^{-2\\alpha/(2\\alpha+d)}",
        blurb: "For d ≥ 1, 0 < α ≤ 1, positive Hölder constant and density cap B > 1 on the unit cube, the theorem proves the two-sided rate over all Borel measurable L²-valued estimators. A measurable Haar estimator realizes the upper bound, with constants chosen before n.",
        status: "proved",
      },
      {
        name: "Hölder regression minimax rate under uniform random design",
        lean: "unit_cube_holder_regression_minimax_rate",
        latex: "\\inf_{\\hat m}\\sup_m\\mathbb{E}_m\\|\\hat m-m\\|_2^2\\asymp n^{-2\\alpha/(2\\alpha+d)}",
        blurb: "For uniform unit-cube design, ±1 responses, Hölder means bounded by 1/2 and 0 < α ≤ 1, a measurable label-weighted Haar estimator matches the lower bound over all Borel measurable L²-valued estimators. The joint model and conditional-mean identities are established in the theorem.",
        status: "proved",
      },
    ],
  },
  {
    id: "kernel-learning",
    title: "Kernel & Hilbert-space learning",
    summary: "Population RKHS learning guarantees, fixed-design kernel-ridge source/capacity rates, and bounded random-design ridge population risk.",
    theorems: [
      {
        name: "RKHS approximate-ERM polynomial learning rate",
        lean: "rkhs_square_loss_approx_erm_polynomial_rate",
        latex: "\\Pr\\!\\left(\\mathcal E(\\hat f_n)>C_1n^{-2s/(2s+1)}+C_2t/n\\right)\\le e^{-t}",
        blurb: "With bounded representers and labels, a realizable conditional-mean model, a dense grid in the fixed RKHS ball and covariance spectral decay of order j⁻²ˢ with s > 1/2, a measurable approximate ERM has the displayed population prediction-risk bound with explicit constants, for iid data and t ≥ 0.",
        status: "proved",
      },
      {
        name: "Fixed-design Gaussian KRR source/capacity rate",
        lean: "gaussian_krr_source_capacity_risk_rate",
        latex: "\\frac1n\\mathbb{E}\\|\\hat f-f_0\\|^2\\le\\left(R^2+\\frac{\\sigma^2C^p}{1-p}\\right)n^{-2r/(2r+p)}",
        blurb: "For the actual fixed-design Gram spectrum, a source condition of order 0 < r ≤ 1 and eigenvalue decay Cj⁻¹ᐟᵖ with 0 < p < 1 yield the empirical Gaussian prediction-risk rate at λ = n⁻¹ᐟ⁽²ʳ⁺ᵖ⁾. The theorem constructs the unique measurable KRR minimizer and derives the effective-dimension bound.",
        status: "proved",
      },
      {
        name: "Bounded random-design ridge population risk",
        lean: "bounded_random_design_ridge_population_risk",
        latex: "\\Pr\\!\\left(\\mathcal R(\\hat\\beta)>C_{\\kappa,R,\\sigma}\\!\\left(\\sqrt{\\frac{\\log(8/\\delta)}n}+\\frac{\\log(8/\\delta)}n\\right)\\right)\\le\\delta",
        blurb: "For bounded Hilbert-valued features, bounded residuals orthogonal to all feature directions, and a coefficient of norm at most R, the theorem constructs a continuous unique ridge minimizer and bounds its population excess risk under iid sampling. Here Cκ,R,σ = 4160(1 + κ²)R² + σ²; the regularization is explicit and 0 < δ < 1.",
        status: "proved",
      },
    ],
  },
  {
    id: "functional-data",
    title: "Hilbert-valued inference",
    summary: "Observable confidence balls for bounded Hilbert-valued means, built from independent paired-difference variance estimates.",
    theorems: [
      {
        name: "Empirical Bernstein confidence ball for a Hilbert mean",
        lean: "hilbert_mean_empirical_bernstein_confidence_ball",
        latex: "\\Pr\\!\\left(\\|\\bar X-\\mu\\|>80\\!\\left[\\sqrt{\\widehat V\\log(3/\\delta)/n}+B\\log(3/\\delta)/n\\right]\\right)\\le\\delta",
        blurb: "For n ≥ 2 iid observations of norm at most B in a complete separable real Hilbert space, an observable paired-difference variance gives a measurable closed confidence ball with coverage at least 1 − δ. Its radius uses the sample and B; paired-variance unbiasedness and integrability are proved as well.",
        status: "proved",
      },
    ],
  },
  {
    id: "kernel-testing",
    title: "Kernel two-sample testing",
    summary: "Finite-sample MMD level/power guarantees and eventual almost-sure correctness for bounded universal kernels on compact metric spaces.",
    theorems: [
      {
        name: "Strong consistency of universal-kernel MMD testing",
        lean: "universal_kernel_mmd_strong_consistency",
        latex: "\\phi_n\\longrightarrow\\mathbf 1_{\\{P\\ne Q\\}}\\quad\\text{almost surely}",
        blurb: "For a bounded continuous universal RKHS on a compact metric space and two independent iid sample streams, the explicit MMD test is eventually correct almost surely under both null and alternative. Under the null its stage-n rejection probability is at most (n + 2)⁻², and equality of kernel means is equivalent to equality of measures.",
        status: "proved",
      },
    ],
  },
];
