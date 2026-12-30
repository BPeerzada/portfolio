export type Study = {
  // Leave href out when there is no page to open. The card then has no link.
  href?: string;
  color: string;
  meta: string;
  title: string;
  stat: string;
  summary: string;
  tools: string;
  cta?: string;
};

// The four main projects, written out in full on the homepage.
export const MAIN_STUDIES: Study[] = [
  {
    href: "/projects/signaturelove-usf",
    color: "#3d6470",
    meta: "Compass Group, 2026. Working prototype",
    title: "Recognition and Feedback App",
    stat: "50 database tables, 53 API routes, 34 automated checks",
    summary: "I designed and built SignatureLove USF, an app for recognition and anonymous feedback where each role sees only what it needs. It runs on sample data and I presented it to leadership.",
    tools: "TypeScript, PostgreSQL",
  },
  {
    href: "/projects/healthcare-noshow-ml",
    color: "#25424f",
    meta: "USF class project, team of four",
    title: "Missed Appointments",
    stat: "54% lower modeled cost than making no calls",
    summary: "The front desks can make about 300 reminder calls a day. We tried nine models and used the best one to pick who to call.",
    tools: "Python, Scikit-learn, XGBoost",
  },
  {
    href: "/#inspect",
    color: "#7d3f2c",
    meta: "USF class project, team of five",
    title: "Aircraft Part Inspection",
    stat: "Caught 91% of bad parts at a 20% cutoff",
    summary: "I led the team that built a model to flag bad parts. Lowering the cutoff caught more of them but stopped 272 good parts, up from 115. You can move the cutoff yourself.",
    tools: "Python, logistic regression",
    cta: "Try the demo",
  },
  {
    href: "/projects/ai-regression-audit-r",
    color: "#25424f",
    meta: "USF solo project, 2026",
    title: "AI Report Audit",
    stat: "11 of the AI's 15 claims were wrong",
    summary: "An AI tool wrote a sales report from a file with bad data in it. I redid the regression in R and checked every claim.",
    tools: "R, RStudio, regression diagnostics",
  },
];

// The three shown on the homepage under "More projects".
export const HOME_STUDIES: Study[] = [
  {
    href: "/projects/sunrise-hospital",
    color: "#3d6470",
    meta: "USF database project (made-up data)",
    title: "Sunrise General Hospital Analytics",
    stat: "7 tables, about 20,000 made-up appointments, one dashboard",
    summary: "I designed a PostgreSQL database for a fictional hospital, filled it using a Python script from class, and built a Tableau dashboard covering 6 departments.",
    tools: "PostgreSQL, Python, Tableau",
  },
  {
    href: "/projects/intel-sustainability-sql",
    color: "#25424f",
    meta: "Global Career Accelerator SQL project (simulated data)",
    title: "Intel Device Reuse",
    stat: "Older devices saved about 2.5 times the energy",
    summary: "I joined device and impact tables covering 601,740 records and compared savings by age and region. Carbon savings per device were about 2.4 times higher in Asia than in Europe.",
    tools: "SQL, PostgreSQL",
  },
  {
    href: "/projects/cpg-pricing-pnl-model",
    color: "#1f4833",
    meta: "USF Excel data modeling class, solo project",
    title: "Snack Company Pricing",
    stat: "Better prices raised modeled profit by 3.1%",
    summary: "I built a profit model for a snack company in Excel, then used Solver to find the best price for each of its 10 products. I also worked out how long a new product would take to pay back $1.6M in R&D.",
    tools: "Excel, Solver",
  },
];

// Only on the all-projects page.
export const OTHER_STUDIES: Study[] = [
  {
    href: "/projects/garment-production-ml",
    color: "#1f4833",
    meta: "USF class project, team of three",
    title: "Production Early Warning",
    stat: "Caught 49 of 68 missed targets. The baseline caught 21",
    summary: "We trained on earlier days and tested on later ones. The tradeoff was 65 false alarms against 11. I led the fairness review, which found the model worked much better in Finishing than in Sewing.",
    tools: "Python, Scikit-learn",
  },
  {
    color: "#7d3f2c",
    meta: "Compass Group, 2026. Business case for leadership",
    title: "Turnover Business Case",
    stat: "Hiring costs alone, and hiring plus the first week of training",
    summary: "When an hourly worker leaves, someone has to hire and train the next one. I worked out what that costs, with a low and a high estimate, designed retention and referral pilots around it, and presented the case to campus leadership. The figures belong to the company, so they aren't shown here.",
    tools: "Cost modeling, scenario analysis, pilot design",
  },
  {
    href: "/projects/capital-bikeshare-analytics",
    color: "#1f4833",
    meta: "Global Career Accelerator Python project",
    title: "Capital Bikeshare Rides",
    stat: "862,444 rides, 771 stations. The median ride was 10 minutes",
    summary: "I found the commute peaks (5 PM and 8 AM) and the 20 least used stations. About 15% of rides had no station ID. Those were dockless e-bikes, so I kept them in the totals.",
    tools: "Python, Pandas, Plotly",
  },
  {
    href: "/projects/recording-academy-split",
    color: "#7d3f2c",
    meta: "Global Career Accelerator Python case study",
    title: "Recording Academy Website Split",
    stat: "The AI memo left out half the story",
    summary: "The Recording Academy split its website in two in February 2022. Visits to recordingacademy.com got longer, but visits to grammy.com averaged 83 seconds, down from 103 on the old combined site. An AI-written memo skipped the second part, and I caught it.",
    tools: "Python, Pandas, Plotly",
  },
  {
    href: "/projects/claims-fraud-credit-risk",
    color: "#7d3f2c",
    meta: "USF machine learning and Global Career Accelerator SQL",
    title: "Claims Fraud, Credit Risk & Startups",
    stat: "Caught 506 of 699 fraud cases in the test data",
    summary: "Three smaller projects: an XGBoost model for insurance fraud, a cost-based cutoff for approving loans, and a SQL search of 27,000+ startups to compare how often they close.",
    tools: "Python, XGBoost, PostgreSQL",
  },
  {
    href: "/projects/operations-lp-forecasting",
    color: "#3d6470",
    meta: "USF statistical programming class",
    title: "Staffing Plan & Seasonal Forecast",
    stat: "A shift plan with 13.4% lower modeled wages",
    summary: "I used Excel Solver to staff a 24-hour restaurant, and adding part-timers saved $813 a day. In R, I added the seasonal pattern to a visitor forecast, and the error dropped by 76%.",
    tools: "Excel Solver, R",
  },
];
