export interface CaseStudyMeta {
  slug: string;
  tab: string;
  label: string;
  color: string;
  context: string;
  tools: string;
  facts: [string, string][];
}

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "signaturelove-usf",
    tab: "Project 1 of 6",
    label: "Recognition and feedback app",
    color: "#3d6470",
    context: "Compass Group, 2026. Working prototype designed and built by me.",
    tools: "Next.js 15, React 19, TypeScript, PostgreSQL 17, Drizzle ORM, Zod",
    facts: [
      ["Status", "Working prototype and leadership pilot proposal (not in production)"],
      ["Architecture", "50 relational tables, 53 REST APIs, 44 App Router pages"],
      ["Verification", "34 automated QA checks using sample data only"],
      ["Key Guardrail", "Anonymous upward feedback locks until 5 responses arrive"],
    ],
  },
  {
    slug: "healthcare-noshow-ml",
    tab: "Project 3 of 6",
    label: "Missed appointments",
    color: "#25424f",
    context: "USF class project, 2026. Team of four.",
    tools: "Python, Scikit-learn, XGBoost",
    facts: [
      ["Dataset", "22-clinic appointment records; 28 duplicate training rows removed (3,030 to 3,002)"],
      ["Model Selection", "Best of 9 models at 0.8099 test ROC AUC"],
      ["Cost Outcome", "$28,381 to $12,995 modeled cost per 1,000 appointments (54% lower)"],
      ["Fairness Check", "Roughly 99% call-list overlap after removing age and insurance"],
    ],
  },
  {
    slug: "garment-production-ml",
    tab: "Project 4 of 6",
    label: "Production early warning",
    color: "#1f4833",
    context: "USF class project, 2026. Team of three.",
    tools: "Python, Scikit-learn (LR, Random Forest, KNN)",
    facts: [
      ["Dataset", "1,197 team-days (943 train / 254 future chronological test)"],
      ["Recall Lift", "49 of 68 missed targets caught vs. 21 baseline (31% to 72%, F1 0.5385)"],
      ["Alert Tradeoff", "65 false alarms against 11 for baseline; 5,000 paired bootstrap CI"],
      ["Fairness Audit", "Exposed Finishing (84.9%) vs. Sewing (26.7%) recall disparity"],
    ],
  },
  {
    slug: "ai-regression-audit-r",
    tab: "Project 6 of 6",
    label: "AI report audit",
    color: "#25424f",
    context: "USF solo project, 2026.",
    tools: "R, RStudio, VIF, Breusch-Pagan, Cook's Distance",
    facts: [
      ["Audit Scope", "15 AI-generated regression claims audited across 700 -> 685 records"],
      ["Verdict", "11 of 15 claims invalid (only 4 held up against raw data)"],
      ["Errors Caught", "70-year tenure outlier and $660K entered as $660M"],
      ["Model Recovery", "R-squared restored from 0.009 to 0.6415; residual SE $25,210k to $75.05k"],
    ],
  },
  {
    slug: "sunrise-hospital",
    tab: "Case Study",
    label: "Hospital database and dashboard",
    color: "#3d6470",
    context: "USF database and analytics project (synthetic data).",
    tools: "PostgreSQL, Python, Tableau Public",
    facts: [
      ["Schema", "7 normalized PostgreSQL tables with strict status/duration check constraints"],
      ["Synthetic Volume", "Roughly 20,000 generated appointments across 6 hospital departments"],
      ["Dashboard", "Live Tableau Public workbook + interactive Python data generator"],
      ["Modeled Metrics", "$1.49M synthetic billing, 49.83% collection rate, $748K outstanding"],
    ],
  },
  {
    slug: "intel-sustainability-sql",
    tab: "Case Study",
    label: "Intel device reuse (simulated data)",
    color: "#25424f",
    context: "Global Career Accelerator SQL portfolio project (simulated data).",
    tools: "SQL, PostgreSQL (CTEs, LEFT JOIN, Window Functions)",
    facts: [
      ["Dataset", "601,740 simulated device records (illustrative results per assignment)"],
      ["Illustrative Totals", "15.49M kWh/year and 6,768.42 metric tons CO2/year saved"],
      ["Age Cohort Split", "Devices >6 yrs save 48.02 kWh (~2.5x <=3 yr units at 19.07 kWh)"],
      ["Regional Split", "Asia CO2/device (0.0155 t) is ~2.4x Europe (0.0064 t)"],
    ],
  },
  {
    slug: "capital-bikeshare-analytics",
    tab: "Case Study",
    label: "Capital Bikeshare fleet operations",
    color: "#1f4833",
    context: "Global Career Accelerator Python project, 2026.",
    tools: "Python, Pandas, Plotly",
    facts: [
      ["Scale", "862,444 Washington, D.C. rides across 771 stations (Mar-Apr 2024)"],
      ["Data Hygiene", "Preserved 15% null station IDs after verifying dockless e-bike trips"],
      ["Duration Skew", "10.0 min median ride vs. 18.28 min mean"],
      ["Rebalancing", "5 PM (93,224) & 8 AM (53,780) peaks; bottom-20 stations = 0.0118%"],
    ],
  },
  {
    slug: "recording-academy-split",
    tab: "Case Study",
    label: "Recording Academy website split",
    color: "#7d3f2c",
    context: "Global Career Accelerator Python case study, 2026.",
    tools: "Python, Pandas, Plotly",
    facts: [
      ["Dataset", "6 traffic CSVs merged into 1,857 daily rows (2017 to 2023)"],
      ["Event Peak", "1.39M GRAMMY Show Night visits (43x normal daily average)"],
      ["Split Tradeoff", "recordingacademy.com bounce fell 41.58% -> 33.67% (dwell 128.5s)"],
      ["QA Catch", "Caught AI memo omitting grammy.com dwell drop (102.85s -> 82.99s)"],
    ],
  },
  {
    slug: "claims-fraud-credit-risk",
    tab: "Case Study",
    label: "Insurance fraud, credit risk & venture screening",
    color: "#7d3f2c",
    context: "USF machine learning coursework & GCA SQL case study, 2026.",
    tools: "Python, XGBoost, Scikit-learn, PostgreSQL",
    facts: [
      ["Claims Fraud", "506 of 699 fraud cases caught on 2,000-claim test set (84.6% acc, F1 0.767)"],
      ["Credit Risk", "2,000 loans under 5:1 costs; p = 0.29 cut missed defaults from 29 to 8"],
      ["Venture SQL", "27,000+ Crunchbase records; cleantech closure 7.01% vs. 7.9% baseline"],
      ["Validation", "Evaluated on untouched holdout test splits with explicit cost ratios"],
    ],
  },
  {
    slug: "operations-lp-forecasting",
    tab: "Case Study",
    label: "Operations LP & time-series forecasting",
    color: "#3d6470",
    context: "USF quantitative operations & forecasting coursework, 2026.",
    tools: "Excel Solver (LP/IP), R, Seasonal Decomposition",
    facts: [
      ["24/7 Staffing LP", "Cut modeled daily wages 13.4% ($813/day) while meeting shift coverage"],
      ["Production LP", "6-week manufacturing & inventory plan at $1.11M minimum modeled cost"],
      ["Product-Mix LP", "Optimized mix achieving $136,880 modeled profit with shadow pricing"],
      ["Time Series (R)", "Multiplicative seasonal decomposition lifted R-squared 0.486 -> 0.943 (RMSE -75.5%)"],
    ],
  },
];

export function getCaseStudyMeta(slug: string): CaseStudyMeta {
  return (
    CASE_STUDIES.find((c) => c.slug === slug) || {
      slug,
      tab: "Case Study",
      label: slug.replace(/-/g, " "),
      color: "#25424f",
      context: "Analytics case study.",
      tools: "SQL, Python",
      facts: [["Tools", "SQL, Python"]],
    }
  );
}

export function getAdjacentCaseStudies(slug: string) {
  const idx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (idx === -1) {
    return { prev: CASE_STUDIES[CASE_STUDIES.length - 1], next: CASE_STUDIES[0] };
  }
  return {
    prev: CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length],
    next: CASE_STUDIES[(idx + 1) % CASE_STUDIES.length],
  };
}
