import Link from "next/link";
import { SCENES } from "@/lib/artwork";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Experience and About | Burhan U Din Peerzada",
  description:
    "Senior at USF Muma College of Business majoring in Artificial Intelligence & Business Analytics (STEM, May 2027, 3.97 GPA).",
};

const JOBS: [string, string, string][] = [
  [
    "Jan 2026 to now",
    "Student Success Intern (Co-Op), Compass Group USA",
    "Promoted twice in 9 months (Student Associate to Student Lead to Co-Op) within USF's campus dining division, Chartwells. Built SignatureLove USF (working Next.js, TypeScript, and PostgreSQL prototype for recognition, anonymous leader feedback, and role-based access), developed turnover and retention business cases for leadership, reviewed Form I-9 compliance records, localized multilingual HR/payroll AI assistant rollout guides (English, Spanish, Haitian Creole, Brazilian Portuguese), and compared training vendors on cost and return. Selected for the national Chartwells LAUNCH 2026 student leadership panel.",
  ],
  [
    "Apr to Sep 2026",
    "Student Housing Services Clerk, USF Housing & Residential Education",
    "Managed daily front-desk operations, key-control security, and resident package workflows across 1,000+ resident records using StarRez, KeyTrak, and Qualtrics under FERPA compliance.",
  ],
  [
    "Sep 2025 to May 2026",
    "Peer Tutor (Analytics, Statistics & Accounting), Knack | USF Muma",
    "Coached roughly 20 undergraduates per semester across Excel, Tableau, Python, R, Business Statistics, and Financial & Managerial Accounting.",
  ],
  [
    "Jun to Aug 2024",
    "IT Support Assistant, Acme Solutions (Remote)",
    "Resolved 200+ school CRM and technical support tickets while building Excel status dashboards and troubleshooting guides.",
  ],
  [
    "Dec 2022 to Jan 2023",
    "Event Coordinator, Genius Career Consultancy",
    "Coordinated a 24-day inter-school tournament with 200+ participants across 17 schools, overseeing participant verification and compliance workflows.",
  ],
];

export default function AboutPage() {
  return (
    <main>
      <section className="cs-hero">
        <div className="in">
          <Link href="/" className="cs-back">
            Back to home
          </Link>

          <div className="me">
            <svg
              id="river"
              viewBox="0 0 600 720"
              role="img"
              aria-label="Paper-cut drawing of a mountain river with pines, stones and a small bridge"
              dangerouslySetInnerHTML={{ __html: SCENES.riverInner }}
            />
            <div>
              <h1 style={{ fontSize: "clamp(36px, 4.8vw, 56px)" }}>Burhan U Din Peerzada</h1>
              <p>
                I&apos;m from Kashmir, based in Tampa, and open to relocating anywhere in the US.
                I study Artificial Intelligence and Business Analytics at the University of South
                Florida Muma College of Business (graduating May 2027) and focus on SQL analytics,
                cost-sensitive machine learning, statistical auditing, and practical internal tools.
              </p>
              <div className="acts">
                <a className="btn go" href="/portfolio/resume.pdf">
                  Resume
                </a>
                <Link className="btn" href="/#work">
                  Selected work
                </Link>
                <a
                  className="btn"
                  href="https://github.com/BPeerzada"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>

              <h2 style={{ marginTop: 40, fontSize: "clamp(26px, 3.2vw, 36px)" }}>Experience</h2>
              <ul className="job">
                {JOBS.map(([dates, role, summary]) => (
                  <li key={role}>
                    <span>{dates}</span>
                    <span>
                      <b>{role}</b>
                      {summary}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ background: "#ffffff" }}>
        <div className="in">
          <h2>Education, Honors &amp; Verified Skills</h2>
          <div className="cred-grid" style={{ marginTop: 28 }}>
            <div className="cred-box" style={{ background: "#fbf4e6" }}>
              <h3>University of South Florida, Muma College of Business</h3>
              <p>
                <b>B.S. in Artificial Intelligence &amp; Business Analytics (STEM)</b> | Expected
                May 2027
              </p>
              <p>
                <b>GPA: 3.97 / 4.00</b> | 6x Dean&apos;s List (5 Consecutive 4.00 Semesters) |
                Green &amp; Gold Directors Award
              </p>
              <p>
                <b>Selected Coursework:</b> Machine Learning &amp; Responsible AI, Statistical
                Modeling &amp; Forecasting, Predictive Risk &amp; Fraud Analytics, Database Design,
                Supply Chain &amp; Operations Management, Principles of Finance, Financial &amp;
                Managerial Accounting.
              </p>
            </div>
            <div className="cred-box" style={{ background: "#fbf4e6" }}>
              <h3>Certifications, Campus Leadership &amp; Languages</h3>
              <p>
                <b>Certifications:</b> USF Citizen Data Science Certificate (Tableau), Global
                Career Accelerator (Querying Data SQL, Python &amp; Data, AI Professional Skills)
              </p>
              <p>
                <b>Organizations:</b> Association of Information Systems (AIS), Gamma Iota Sigma
                (Risk &amp; Finance)
              </p>
              <p>
                <b>Languages:</b> English, Hindi, Urdu, Kashmiri
              </p>
            </div>
          </div>

          <div className="tri" style={{ marginTop: 44 }}>
            <div>
              <h2>Data &amp; Modeling</h2>
              <p>Relational querying, statistical diagnostics, forecasting, and optimization.</p>
              <b>
                SQL (PostgreSQL), Python (Pandas, Scikit-learn, XGBoost, Plotly), R (RStudio),
                Excel (Solver LP/IP, Scenario Modeling)
              </b>
            </div>
            <div>
              <h2>BI &amp; Operations</h2>
              <p>Executive dashboards, residential/campus operations systems, and workflow audits.</p>
              <b>Tableau (Certified), Power BI (basic), StarRez, KeyTrak, Qualtrics, CaterTrax</b>
            </div>
            <div>
              <h2>Engineering &amp; AI</h2>
              <p>Full-stack prototyping, schema validation, and audited AI workflows.</p>
              <b>
                TypeScript, React 19, Next.js 15, Drizzle ORM, REST APIs, Zod, Docker, Git,
                Structured AI Workflows (Claude, ChatGPT, Gemini)
              </b>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
