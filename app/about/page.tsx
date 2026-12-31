import { BASE } from "@/lib/base";
import { CredentialBadges } from "@/components/CredentialBadges";
import Link from "next/link";
import { SCENES } from "@/lib/artwork";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Experience and About | Burhan U Din Peerzada",
  description:
    "Senior at USF Muma College of Business majoring in Artificial Intelligence & Business Analytics (STEM, May 2027, 3.97 GPA).",
};

const JOBS: [string, string, string | string[]][] = [
  [
    "Jan 2026 to now",
    "Student Success Intern (Co-Op), Compass Group USA",
    [
      "Started as a Student Associate in USF's dining division (Chartwells) and was promoted twice in nine months, to Student Lead and then to the Co-Op in October 2026.",
      "Built SignatureLove USF, a working prototype for recognition, anonymous leader feedback and role-based access, in Next.js, TypeScript and PostgreSQL.",
      "Estimated what it costs to replace an hourly worker and presented the case for retention and referral pilots to campus leadership.",
      "Reviewed Form I-9 records and compared training vendors on cost and return.",
      "Made rollout guides for an HR and payroll AI assistant in English, Spanish, Haitian Creole and Brazilian Portuguese.",
      "Picked for the national Chartwells LAUNCH 2026 student leadership panel, to talk with leadership from across the country about student dining and frontline work.",
    ],
  ],
  [
    "Apr to Sep 2026",
    "Student Housing Services Clerk, USF Housing & Residential Education",
    "Ran the front desk, keys and packages for 1,000+ residents in StarRez, KeyTrak and Qualtrics, following FERPA privacy rules.",
  ],
  [
    "Sep 2025 to May 2026",
    "Peer Tutor (Analytics, Statistics & Accounting), Knack at USF Muma",
    "Tutored about 20 students a semester in Excel, Tableau, Python, R, business statistics, and financial and managerial accounting.",
  ],
  [
    "Jun to Aug 2024",
    "IT Support Assistant, Acme Solutions (Remote)",
    "Resolved 200+ CRM and tech support tickets for schools, built Excel dashboards to track them, and wrote troubleshooting guides.",
  ],
  [
    "Dec 2022 to Jan 2023",
    "Event Coordinator, Genius Career Consultancy",
    "Coordinated a 24-day tournament for 17 schools and 200+ participants, which meant checking who was eligible and setting the schedule.",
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
                From Kashmir, living in Tampa, and open to moving anywhere in the US. Graduating in May
                2027 from USF&apos;s Muma College of Business with a degree in Artificial Intelligence and
                Business Analytics.
              </p>
              <p>
                I&apos;ve always had an eye for detail and patterns. When something goes wrong, I want to
                find out why, and then find a way to make it better. That can mean adjusting what is
                there, improvising, or making something new, and analytics has room for all of it.
              </p>
              <p>
                The program encourages using AI, so a lot of the work is judging what it gives you. The
                hard part is making sure the numbers are right, which still means checking them by hand.
                On team projects, the challenge is sometimes bringing everyone&apos;s ideas into one
                project and agreeing on a workflow.
              </p>
              <div className="acts">
                <a className="btn go" href={`${BASE}/resume.pdf`}>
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
                      {Array.isArray(summary) ? (
                        <ul className="job-points">
                          {summary.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        summary
                      )}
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
          <h2>Education, honors and skills</h2>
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
              <h3>Certifications, clubs and languages</h3>
              <p>
                <b>Certifications:</b> USF Citizen Data Science Certificate (Tableau), Global
                Career Accelerator (Querying Data with Intel, Python &amp; Data with Recording
                Academy, AI Professional Skills with OpenAI, Intercultural Skills with UNESCO)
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

          <CredentialBadges />

          <div className="tri" style={{ marginTop: 44 }}>
            <div>
              <h2>Data and models</h2>
              <p>Querying data, checking regression results, forecasting and optimization.</p>
              <b>
                SQL (PostgreSQL), Python (Pandas, Scikit-learn, XGBoost, Plotly), R (RStudio),
                Excel (Solver LP/IP, Power Pivot, Scenario Modeling)
              </b>
            </div>
            <div>
              <h2>Dashboards and operations</h2>
              <p>Dashboards for class projects, and Qualtrics surveys at work.</p>
              <b>Tableau (USF Citizen Data Science certificate), Power BI (basic), Qualtrics</b>
            </div>
            <div>
              <h2>Software and AI</h2>
              <p>Prototypes built with AI coding tools, with the output reviewed by hand.</p>
              <b>
                TypeScript, PostgreSQL, REST APIs, Git, AI workflows (Claude, Gemini)
              </b>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
