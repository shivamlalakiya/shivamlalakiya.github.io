export type PublicationType = "Conference" | "Journal" | "Preprint" | "Book" | "Article";

export type PublicationItem = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PublicationType;
  description: string;
  link?: string;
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
