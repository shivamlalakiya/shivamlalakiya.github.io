export type PublicationType = "Conference" | "Journal" | "Preprint" | "Book" | "Article";

export type PublicationItem = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PublicationType;
  description: string;
  link?: string;
  /** Present only for papers that get their own static page at /research/<slug>/ (see scripts/paperPages.ts). */
  paper?: {
    slug: string;
    published: string; // YYYY-MM-DD
    abstract: string;
    pdf: string;
    doi: string;
    arxiv?: string;
    bibtex: string;
  };
};

export const publications: PublicationItem[] = [
  {
    title:
      "A Level Is Not a Rank: An Empirical Audit of Quantile-to-Index Conversion in 10 Released Conformal-Prediction Libraries",
    authors: "S. Lalakiya",
    venue: "arXiv (cs.SE)",
    year: 2026,
    type: "Preprint",
    description:
      "Audits 39 level-to-rank conversion sites across 10 conformal-prediction packages, finding wrong-rank coverage loss and silent finite returns below the feasibility floor; 6 of 19 upstream fixes merged.",
    link: "https://arxiv.org/abs/2611.23329",
    paper: {
      slug: "level-is-not-a-rank",
      published: "2026-11-16",
      abstract:
        "Context. A conformal interval at 0.90 keeps that guarantee only at the right rank: a fresh score falls at or below the rth smallest of n with probability r/(n + 1). The libraries we study instead hand a level to a quantile function, which can land elsewhere. At n = 20, the upper end of statsforecast's interval sits at position 18.05 where rank 19 is required. Objective. Where does installed code resolve the wrong rank, at what cost in coverage, and what does it return when no rank reaches the level? Method. We audit 39 sites where a level becomes an index in 10 pinned packages, a named set rather than a systematic search. 12 are classified by running them, 11 through their shared numpy method, the rest from source. Coverage is paired against the required rank on the same scores. Results. All 7 tabular implementations reach the required rank. In darts, on one code path, coverage is unchanged (0.0000) where the ranks agree and 0.0280 to 0.0560 lower where they differ; a second archive repeats that split but not its range. Below the feasibility floor, n < 1/α − 1, of 14 public call paths 5 silently return a finite number; the rest raise or warn. Conclusions. Quantile interfaces take only a level; statsforecast's default calibrates below its floor. 6 of 19 upstream filings have merged, one fixing a coverage shortfall. A conformance suite classifies helpers by the rank they reach, and a checklist guides review.",
      pdf: "https://arxiv.org/pdf/2611.23329",
      doi: "10.48550/arXiv.2611.23329",
      arxiv: "2611.23329",
      bibtex: `@misc{lalakiya2026level,
  title         = {A Level Is Not a Rank: An Empirical Audit of Quantile-to-Index Conversion in 10 Released Conformal-Prediction Libraries},
  author        = {Lalakiya, Shivam},
  year          = {2026},
  eprint        = {2611.23329},
  archivePrefix = {arXiv},
  primaryClass  = {cs.SE},
  doi           = {10.48550/arXiv.2611.23329},
  url           = {https://arxiv.org/abs/2611.23329}
}`,
    },
  },
  {
    title: "Does a Donor Model Beat the List You'd Make Yourself?",
    authors: "S. Lalakiya",
    venue: "aysra Insights",
    year: 2026,
    type: "Article",
    description:
      "Out-of-time test of PhilanthroPy against rule-based lists on four public datasets: KDD Cup 1998, DonorsChoose, PSID, and Karlan and List.",
    link: "https://www.aysra.com/shivam-donor-model-insights",
  },
  {
    title: "The Check Your Donor Score Has Probably Never Had",
    authors: "S. Lalakiya",
    venue: "Apra Connections",
    year: 2026,
    type: "Article",
    description:
      "A five-step check for whether a donor score is measuring what fundraisers think it measures. Published by Apra, the prospect development association.",
    link: "https://connections.aprahome.org/Articles/the-check-your-donor-score-has-probably-never-had",
  },
  {
    title:
      "Auxiliary-Table Timing, Not Splitter Choice, Dominates Leakage in Donor Propensity Models: Evidence from Synthetic and Real Fundraising Panels",
    authors: "S. Lalakiya",
    venue: "Zenodo",
    year: 2026,
    type: "Preprint",
    description:
      "Measures where temporal leakage in donor propensity models actually comes from, on a synthetic donor-year panel and a KDD Cup 1998 replication.",
    link: "https://doi.org/10.5281/zenodo.22665386",
    paper: {
      slug: "auxiliary-table-timing-leakage",
      published: "2026-09-08",
      abstract:
        "Donor-propensity models built from CRM exports routinely join in auxiliary tables (clinical encounters, event attendance, wealth-screening appends) that arrive as a separate table passed to a transformer's constructor rather than as rows of X. Because those rows are never part of any train/test split, standard leakage defenses (Pipeline, cross_val_score, GroupKFold) have no jurisdiction over them at all: a transformer can aggregate the whole auxiliary table, including rows that postdate the gift being scored, and no splitter will ever see it happen. We measure how much this costs against the standard prescription of splitter choice, on both a seeded synthetic donor-year panel (3,000 donors, six years, five seeds) and a real donor file (KDD Cup 1998, 95,412 donors, reshaped into a 22-period mail/response panel). Building auxiliary features over the whole export rather than as of each decision point inflates walk-forward ROC-AUC by +0.126 AUC on synthetic data and +0.376 AUC on real data (0.482 to 0.858), three times larger, not smaller as we predicted before running the real-data experiment. Splitter choice, the leakage source practitioner folklore usually names, costs an order of magnitude less on both panels. We report the software (PhilanthroPy, an open-source scikit-learn-native toolkit) that operationalizes the fix as a single as_of cutoff parameter, and the disagreement between our prediction and the result, rather than revising the prediction after the fact.",
      pdf: "https://zenodo.org/records/22665386/files/preprint.pdf",
      doi: "10.5281/zenodo.22665386",
      bibtex: `@misc{lalakiya2026auxiliary,
  title     = {Auxiliary-Table Timing, Not Splitter Choice, Dominates Leakage in Donor Propensity Models: Evidence from Synthetic and Real Fundraising Panels},
  author    = {Lalakiya, Shivam},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.22665386},
  url       = {https://doi.org/10.5281/zenodo.22665386}
}`,
    },
  },
  {
    title:
      "AI-Driven Donor Affinity Forecasting Framework for Data-Driven Fundraising in Healthcare and Academic Institutions",
    authors: "S. Lalakiya",
    venue: "Intl. Conf. on Advances in Computer Science, Electrical, Electronics, and Communication Technologies (CE2CT)",
    year: 2026,
    type: "Conference",
    description:
      "A framework for forecasting donor affinity to guide fundraising in healthcare and academic institutions.",
    link: "https://ieeexplore.ieee.org/document/11756076",
  },
  {
    title:
      "AI for Advancement: Predictive Donor Analytics and Fundraising Intelligence at Scale",
    authors: "S. Lalakiya",
    venue: "IEEE Intl. Conf. on Computing, Engineering and Design",
    year: 2025,
    type: "Conference",
    description:
      "Predictive analytics for donor behavior and fundraising performance at scale.",
    link: "https://ieeexplore.ieee.org/abstract/document/11325064",
  },
  {
    title:
      "Enterprise AI Agents: Secure, Scalable, and Autonomous Intelligence for the Modern Workforce",
    authors: "S. K. Venugopal, S. Lalakiya, R. Bharathan, P. Raja",
    venue: "IEEE Intl. Conf. on Computing, Engineering and Design",
    year: 2025,
    type: "Conference",
    description:
      "A framework for secure, autonomous AI agents in enterprise workflows.",
    link: "https://ieeexplore.ieee.org/document/11324763",
  },
  {
    title: "AI-Driven Observability for Real-Time Incident Management",
    authors: "P. Verma, S. Lalakiya, R. Bharathan",
    venue: "Intl. Conf. on Recent Trends in Electrical, Electronics and Computing Technologies",
    year: 2025,
    type: "Conference",
    description:
      "AI-driven observability tooling for real-time incident detection and response.",
    link: "https://ieeexplore.ieee.org/document/11448853",
  },
  {
    title:
      "Smart Segmentation in Medical Fundraising Using Clustering and Donor Lifecycle Models (HMMs)",
    authors: "S. Lalakiya",
    venue: "Intl. Journal of Research and Analytical Reviews",
    year: 2025,
    type: "Journal",
    description:
      "Donor segmentation for medical fundraising using clustering and Hidden Markov Models.",
    link:
      "https://www.researchgate.net/publication/396470366_Smart_Segmentation_in_Medical_Fundraising_Using_Clustering_and_Donor_Lifecycle_Models_HMMs",
  },
  {
    title:
      "Hybrid LSTM-ARIMA Modeling for Accurate Financial Forecasting in Nonprofit Fundraising",
    authors: "S. Lalakiya",
    venue: "Intl. Journal of Science and Research Archive",
    year: 2025,
    type: "Journal",
    description: "A hybrid LSTM-ARIMA model for nonprofit financial forecasting.",
    link: "https://doi.org/10.30574/ijsra.2025.16.1.2090",
  },
  {
    title:
      "Data-Driven Fundraising Intelligence: From Donor Scoring to Campaign Optimization",
    authors: "S. Lalakiya",
    venue: "Google Books",
    year: 2025,
    type: "Book",
    description:
      "End-to-end donor scoring and campaign optimization for fundraising teams.",
    link:
      "https://www.researchgate.net/publication/399863093_Data-Driven_Fundraising_Intelligence_From_Donor_Scoring_to_Campaign_Optimization",
  },
];
