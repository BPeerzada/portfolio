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
    href: "/projects/healthcare-noshow-ml",
    color: "#25424f",
    meta: "USF class project, team of four",
    title: "Missed Appointments",
    stat: "54% lower modeled cost than making no calls",
    summary: "A missed appointment costs seven times as much as an unneeded reminder call, but the front desks can only make about 300 calls a day. We tried nine models and used the best one to pick who to call.",
    tools: "Python, Scikit-learn, XGBoost",
  },
  {
    href: "/#inspect",
    color: "#7d3f2c",
    meta: "USF class project, led a team of five",
    title: "Aircraft Part Inspection",
    stat: "Caught 91% of bad parts at a 20% cutoff",
    summary: "A bad part that gets through costs far more than a good part stopped by mistake. Lowering the model's cutoff caught more bad parts, but it also stopped 272 good ones instead of 115. You can move the cutoff yourself.",
    tools: "Python, logistic regression",
    cta: "Try the demo",
  },
  {
    href: "/projects/ai-regression-audit-r",
    color: "#25424f",
    meta: "USF solo project, 2026",
    title: "AI Report Audit",
    stat: "11 of the AI's 15 claims were wrong",
    summary: "An AI tool wrote a sales report from a file with bad data in it, and the report missed the bad rows. Redoing the regression in R and checking every claim by hand showed what it got wrong.",
    tools: "R, RStudio, regression diagnostics",
  },
  {
    href: "/projects/signaturelove-usf",
    color: "#3d6470",
    meta: "Compass Group, 2026. Working prototype",
    title: "Recognition and Feedback App",
    stat: "50 database tables and 53 API routes, tested by 34 automated checks",
    summary: "SignatureLove USF is an app for recognition and anonymous feedback, where each role sees only what it needs. Leader scores stay hidden until five people have answered. It runs on sample data and was presented to leadership as a pilot.",
    tools: "TypeScript, PostgreSQL",
  },
];

// The three shown on the homepage under "More projects".
export const HOME_STUDIES: Study[] = [
  {
    href: "/projects/sunrise-hospital",
    color: "#3d6470",
    meta: "USF database project (made-up data)",
    title: "Sunrise General Hospital Analytics",
    stat: "7 tables and about 20,000 made-up appointments",
    summary: "A PostgreSQL database for a fictional hospital, filled using a Python script from class, with a Tableau dashboard that covers its 6 departments.",
    tools: "PostgreSQL, Python, Tableau",
  },
  {
    href: "/projects/intel-sustainability-sql",
    color: "#25424f",
    meta: "Global Career Accelerator SQL project (simulated data)",
    title: "Intel Device Reuse",
    stat: "Older devices saved about 2.5 times the energy",
    summary: "The question was which reused devices save the most energy and carbon. Joining the device and impact tables, 601,740 simulated records, made it possible to compare savings by age and region. Carbon savings per device came out about 2.4 times higher in Asia than in Europe.",
    tools: "SQL, PostgreSQL",
  },
  {
    href: "/projects/cpg-pricing-pnl-model",
    color: "#1f4833",
    meta: "USF Excel data modeling class, solo project",
    title: "Snack Company Pricing",
    stat: "Better prices raised modeled profit by 3.1%",
    summary: "An Excel profit model for a snack company, with Solver finding the best price for each of its 10 products. It also shows how long a new product would take to pay back $1.6M in R&D.",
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
    summary: "The goal was to warn supervisors early when a garment team was likely to miss its daily target. We trained on earlier days and tested on later ones, so the model never saw the future. It caught more misses, but it raised 65 false alarms where the baseline raised 11. I led the fairness review, which found it worked much better in Finishing than in Sewing.",
    tools: "Python, Scikit-learn",
  },
  {
    color: "#7d3f2c",
    meta: "Compass Group, 2026. Business case for leadership",
    title: "Turnover Business Case",
    stat: "Hiring costs alone, and hiring plus the first week of training",
    summary: "When an hourly worker leaves, someone has to hire and train the next one. This case estimates what that costs, low and high, and builds retention and referral pilots around it. It was presented to campus leadership. The figures belong to the company, so they aren't shown here.",
    tools: "Cost modeling, scenario analysis, pilot design",
  },
  {
    href: "/projects/capital-bikeshare-analytics",
    color: "#1f4833",
    meta: "Global Career Accelerator Python project",
    title: "Capital Bikeshare Rides",
    stat: "862,444 rides, 771 stations. The median ride was 10 minutes",
    summary: "About 15% of rides had no station ID. They turned out to be dockless e-bikes, so they stayed in the ride totals. Commutes peak at 5 PM and 8 AM, and the 20 least used stations were flagged for rebalancing docks.",
    tools: "Python, Pandas, Plotly",
  },
  {
    href: "/projects/recording-academy-split",
    color: "#7d3f2c",
    meta: "Global Career Accelerator Python case study",
    title: "Recording Academy Website Split",
    stat: "The AI memo left out the drop on grammy.com",
    summary: "The Recording Academy split its website in two in February 2022. Visits to recordingacademy.com got longer, but visits to grammy.com averaged 83 seconds, down from 103 on the old combined site. An AI-written memo skipped the second part.",
    tools: "Python, Pandas, Plotly",
  },
  {
    href: "/projects/claims-fraud-credit-risk",
    color: "#7d3f2c",
    meta: "USF machine learning and Global Career Accelerator SQL",
    title: "Claims Fraud, Credit Risk & Startups",
    stat: "Caught 506 of 699 fraud cases in the test data",
    summary: "These are three smaller projects. An XGBoost model flagged insurance fraud, but it also sent 115 claims that weren't fraud for review. A cost-based cutoff for loans caught more defaults, but it refused more good borrowers. A SQL search of 27,000+ startups compared how often they close.",
    tools: "Python, XGBoost, PostgreSQL",
  },
  {
    href: "/projects/operations-lp-forecasting",
    color: "#3d6470",
    meta: "USF statistical programming class",
    title: "Staffing Plan & Seasonal Forecast",
    stat: "A shift plan with 13.4% lower modeled wages",
    summary: "Staffing a 24-hour restaurant in Excel Solver, where adding part-timers saved $813 a day in modeled wages. In R, adding the seasonal pattern to a visitor forecast cut its error by 76%.",
    tools: "Excel Solver, R",
  },
];
