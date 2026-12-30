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
      ["Status", "Working prototype, presented to leadership"],
      ["Size", "50 database tables, 53 API routes, 44 pages"],
      ["Testing", "34 automated checks on sample data"],
      ["Access", "Each role sees only what it needs"],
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
      ["Data", "Appointments from 22 dental offices"],
      ["Model", "Logistic regression, the best of nine"],
      ["Result", "54% lower modeled cost than making no calls"],
      ["My team", "Four people"],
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
      ["Data", "1,197 team-days from a public dataset"],
      ["Result", "49 of 68 missed targets caught, against 21"],
      ["Tradeoff", "65 false alarms, against 11"],
      ["My part", "Led the fairness and privacy review"],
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
      ["Data", "700 sales rep records, 685 after cleaning"],
      ["Result", "11 of 15 claims were wrong"],
      ["My part", "Solo project"],
      ["Residual standard error", "$25,210k before, $75.05k after"],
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
      ["Schema", "7 PostgreSQL tables"],
      ["Synthetic Volume", "Roughly 20,000 generated appointments across 6 hospital departments"],
      ["Dashboard", "Tableau Public"],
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
      ["Data", "601,740 simulated device records"],
      ["Program", "Global Career Accelerator"],
      ["Result", "Older devices saved about 2.5 times the energy"],
      ["By region", "Asia saved about 2.4 times as much carbon per device as Europe"],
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
      ["Data", "862,444 rides, 771 stations, March to April 2024"],
      ["Missing station IDs", "15% of rides, all dockless e-bikes"],
      ["Median ride", "10 minutes"],
      ["Commute peaks", "5 PM and 8 AM"],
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
      ["Data", "Six traffic files, 2017 into 2023"],
      ["Awards nights", "1.39M visitors on average"],
      ["What got better", "Longer visits on recordingacademy.com"],
      ["What the memo missed", "Shorter visits on grammy.com"],
    ],
  },
  {
    slug: "claims-fraud-credit-risk",
    tab: "Case Study",
    label: "Insurance fraud, loans and startups",
    color: "#7d3f2c",
    context: "USF machine learning coursework & GCA SQL case study, 2026.",
    tools: "Python, XGBoost, Scikit-learn, PostgreSQL",
    facts: [
      ["Fraud", "506 of 699 cases caught"],
      ["Loans", "Missed defaults down from 29 to 8, with more good borrowers refused"],
      ["Startups", "27,000+ records searched"],
    ],
  },
  {
    slug: "operations-lp-forecasting",
    tab: "Case Study",
    label: "Staffing plan and seasonal forecast",
    color: "#3d6470",
    context: "USF statistical programming class, 2026.",
    tools: "Excel Solver (LP/IP), R, seasonal decomposition",
    facts: [
      ["Staffing", "13.4% lower wages with part-timers added"],
      ["Production", "$1.11M lowest modeled cost"],
      ["Product mix", "$136,880 modeled profit"],
      ["Forecast", "Error down 76%"],
    ],
  },
  {
    slug: "cpg-pricing-pnl-model",
    tab: "Case Study",
    label: "CPG pricing and P&L model",
    color: "#1f4833",
    context: "USF data modeling solo project (ISM 4547), Fall 2025.",
    tools: "Microsoft Excel, Solver, Data Tables, P&L & Breakeven Modeling",
    facts: [
      ["Quarterly revenue", "$10.94M across 10 SKUs and 4 regions"],
      ["Price optimization", "Solver +/-15% elasticity across all 10 SKUs"],
      ["R&D breakeven", "4.45 months (403,693 units) on $1.6M spend"],
      ["My part", "Solo project"],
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
