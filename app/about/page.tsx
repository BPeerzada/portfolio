export const metadata = {
    title: "About | Burhan U Din Peerzada",
    description:
        "Senior at USF Muma College of Business majoring in Artificial Intelligence & Business Analytics (STEM, May 2027, 3.97 GPA).",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-black">
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-6">
                        Burhan U Din Peerzada
                    </h1>
                    <p className="text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
                        Senior at the University of South Florida Muma College of Business majoring in
                        Artificial Intelligence and Business Analytics (STEM). I focus on SQL analytics,
                        cost-sensitive machine learning, statistical auditing, and building practical
                        internal software for business operations.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                        <span>Tampa, FL (Open to Relocation)</span>
                        <span className="w-1 h-1 bg-neutral-300 rounded-full"></span>
                        <a
                            href="mailto:peerzadabshah@gmail.com"
                            className="hover:text-blue-600 transition-colors"
                        >
                            peerzadabshah@gmail.com
                        </a>
                        <span className="w-1 h-1 bg-neutral-300 rounded-full"></span>
                        <a
                            href="https://www.linkedin.com/in/budpeer"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-blue-600 transition-colors"
                        >
                            linkedin.com/in/budpeer
                        </a>
                        <span className="w-1 h-1 bg-neutral-300 rounded-full"></span>
                        <a
                            href="https://github.com/BPeerzada"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-blue-600 transition-colors"
                        >
                            github.com/BPeerzada
                        </a>
                    </div>
                </div>

                {/* Education */}
                <section className="mb-16">
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-2">
                        Education
                    </h2>
                    <div className="bg-gray-50 dark:bg-neutral-900/50 p-6 rounded-2xl">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                            <h3 className="font-semibold text-neutral-900 dark:text-white">
                                University of South Florida, Muma College of Business
                            </h3>
                            <span className="text-sm text-neutral-500">Expected May 2027</span>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                            B.S. in Artificial Intelligence & Business Analytics (STEM Designated)
                        </p>
                        <div className="flex flex-wrap gap-2 text-xs font-medium">
                            <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded">
                                GPA: 3.97 / 4.00
                            </span>
                            <span className="bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-2.5 py-1 rounded">
                                6x Dean&apos;s List (5 Consecutive 4.00 Semesters)
                            </span>
                            <span className="bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-2.5 py-1 rounded">
                                Green & Gold Directors Award
                            </span>
                        </div>
                        <p className="mt-4 text-sm text-neutral-500">
                            <strong className="text-neutral-700 dark:text-neutral-300">Selected Coursework:</strong>{" "}
                            Machine Learning & Responsible AI, Statistical Modeling & Forecasting,
                            Predictive Risk & Fraud Analytics, Database Design, Principles of Finance,
                            Financial & Managerial Accounting.
                        </p>
                    </div>
                </section>

                {/* Technical Skills */}
                <section className="mb-16">
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-2">
                        Technical Skills & Certifications
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SkillCategory
                            title="Data, ML & Statistical Modeling"
                            skills={[
                                "SQL (PostgreSQL)",
                                "Python (Pandas, Scikit-learn, XGBoost, Plotly)",
                                "R (RStudio, Diagnostics, Time Series)",
                                "Excel (Solver LP/IP, Scenario & ROI Modeling)",
                            ]}
                        />
                        <SkillCategory
                            title="Analytics, BI & Operations Tools"
                            skills={[
                                "Tableau (USF Citizen Data Science Certified)",
                                "Power BI (basic)",
                                "StarRez",
                                "KeyTrak",
                                "Qualtrics",
                                "CaterTrax",
                            ]}
                        />
                        <SkillCategory
                            title="Full-Stack & AI Engineering Workflows"
                            skills={[
                                "TypeScript",
                                "React 19",
                                "Next.js 15",
                                "Drizzle ORM",
                                "REST APIs",
                                "Zod",
                                "Docker",
                                "Git",
                                "Structured AI Workflows (Claude, ChatGPT, Gemini)",
                            ]}
                        />
                        <SkillCategory
                            title="Certifications & Languages"
                            skills={[
                                "Tableau Citizen Data Science (USF)",
                                "Global Career Accelerator (SQL & Python Tracks)",
                                "English",
                                "Hindi",
                                "Urdu",
                                "Kashmiri",
                            ]}
                        />
                    </div>
                </section>

                {/* Experience */}
                <section className="mb-16">
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-2">
                        Experience
                    </h2>
                    <div className="space-y-8">
                        <ExperienceItem
                            role="Student Success Intern (Co-Op) & Former Student Lead"
                            company="Chartwells Higher Education / Compass Group USA (USF Dining Services)"
                            date="Jan 2026 - Present"
                            description={[
                                "Promoted twice in 9 months from Student Associate to Student Lead (Jun-Sep 2026) and Student Success Co-Op (Oct 2026-Present) across USF campus dining operations.",
                                "Built SignatureLove USF, a working Next.js 15 and PostgreSQL 17 internal operations pilot platform (50 tables, 53 REST APIs, 44 pages, 34 automated QA checks) covering 5 campus dining units with anonymous upward feedback locks and role-gated HR escalations.",
                                "Diagnosed hourly turnover across 40+ campus dining units ($253K-$354K estimated annual replacement cost including hiring and first-week training) and pitched retention and referral pilot business cases projecting $37.9K-$53.1K/year in modeled savings (assuming 15% fewer replacement hires) on a $5,543 budget.",
                                "Audited Form I-9 work-authorization records across 12+ cost centers, localized 4-language onboarding materials and 'Meet Dot' HR/Payroll AI rollout guides (English, Spanish, Haitian Creole, Brazilian Portuguese), and benchmarked 6-9 training vendors on cohort ROI.",
                                "Selected as Chartwells LAUNCH 2026 Student Panelist (Dec 2026) to discuss student experiences, frontline operational challenges, and practical solutions with Chartwells leadership nationwide.",
                            ]}
                        />
                        <ExperienceItem
                            role="Student Housing Services Clerk"
                            company="USF Housing & Residential Education"
                            date="Apr 2026 - Sep 2026"
                            description={[
                                "Managed front-desk operations, key-control security, and resident package workflows across 1,000+ resident records using StarRez, KeyTrak, and Qualtrics under FERPA compliance.",
                            ]}
                        />
                        <ExperienceItem
                            role="Peer Tutor (Analytics, Statistics & Accounting)"
                            company="Knack | USF Muma College of Business"
                            date="Sep 2025 - May 2026"
                            description={[
                                "Tutored ~20 undergraduates per semester across Excel, Tableau, Python, R, Business Statistics, and Financial & Managerial Accounting, lifting average concept-test scores by +15%.",
                            ]}
                        />
                        <ExperienceItem
                            role="IT Support Assistant"
                            company="Acme Solutions (Remote)"
                            date="Jun 2024 - Aug 2024"
                            description={[
                                "Achieved 98% first-level resolution across 200+ school CRM and technical support tickets while building Excel tracking dashboards and troubleshooting SOPs.",
                            ]}
                        />
                        <ExperienceItem
                            role="Event Coordinator"
                            company="Genius Career Consultancy"
                            date="Dec 2022 - Jan 2023"
                            description={[
                                "Coordinated a 24-day inter-school tournament with 200+ participants across 17 schools, overseeing participant verification and compliance workflows.",
                            ]}
                        />
                    </div>
                </section>
            </div>
        </main>
    );
}

function SkillCategory({ title, skills }: { title: string; skills: string[] }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">{title}</h3>
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="text-xs bg-gray-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-2.5 py-1 rounded"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

function ExperienceItem({
    role,
    company,
    date,
    description,
}: {
    role: string;
    company: string;
    date: string;
    description: string[];
}) {
    return (
        <div className="relative pl-8 border-l border-neutral-200 dark:border-neutral-800">
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-white dark:ring-black"></div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                <h3 className="font-semibold text-neutral-900 dark:text-white">{role}</h3>
                <span className="text-sm text-neutral-500">{date}</span>
            </div>
            <div className="text-blue-600 dark:text-blue-400 text-sm mb-3">{company}</div>
            <ul className="list-disc list-outside ml-4 space-y-2 text-neutral-600 dark:text-neutral-400 text-sm">
                {description.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
