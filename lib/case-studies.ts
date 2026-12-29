export interface CaseStudyMeta {
  slug: string;
  tab: string;
  label: string;
  color: string;
  context: string;
  tools: string;
}

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "signaturelove-usf",
    tab: "Project 1 of 6",
    label: "Recognition and feedback app",
    color: "#3d6470",
    context: "Compass Group, 2026. Working prototype designed and built by me.",
    tools: "Next.js, TypeScript, PostgreSQL, Drizzle ORM, Zod",
  },
  {
    slug: "healthcare-noshow-ml",
    tab: "Project 3 of 6",
    label: "Missed appointments",
    color: "#25424f",
    context: "USF class project, 2026. Team of four.",
    tools: "Python, Scikit-learn, XGBoost",
  },
  {
    slug: "garment-production-ml",
    tab: "Project 4 of 6",
    label: "Production early warning",
    color: "#1f4833",
    context: "USF class project, 2026. Team of three.",
    tools: "Python, Scikit-learn",
  },
  {
    slug: "ai-regression-audit-r",
    tab: "Project 6 of 6",
    label: "AI report audit",
    color: "#25424f",
    context: "USF solo project, 2026.",
    tools: "R, RStudio, regression diagnostics",
  },
  {
    slug: "claims-fraud-credit-risk",
    tab: "Case Study",
    label: "Insurance fraud and credit risk",
    color: "#7d3f2c",
    context: "USF class projects and GCA SQL case study, 2026.",
    tools: "Python, XGBoost, Scikit-learn, PostgreSQL",
  },
  {
    slug: "sunrise-hospital",
    tab: "Case Study",
    label: "Hospital database and dashboard",
    color: "#3d6470",
    context: "USF database and analytics project (synthetic data).",
    tools: "PostgreSQL, Python, Tableau",
  },
  {
    slug: "capital-bikeshare-analytics",
    tab: "Case Study",
    label: "Capital Bikeshare",
    color: "#1f4833",
    context: "Global Career Accelerator Python project, 2026.",
    tools: "Python, Pandas, Plotly",
  },
  {
    slug: "recording-academy-split",
    tab: "Case Study",
    label: "Recording Academy website split",
    color: "#7d3f2c",
    context: "Global Career Accelerator Python case study, 2026.",
    tools: "Python, Pandas, Plotly",
  },
  {
    slug: "intel-sustainability-sql",
    tab: "Case Study",
    label: "Intel device reuse (simulated data)",
    color: "#25424f",
    context: "Global Career Accelerator SQL project (simulated data).",
    tools: "SQL, PostgreSQL",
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
