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
    "I started as a Student Associate in USF's dining division (Chartwells) and was promoted twice in nine months, to Student Lead and then to the Co-Op in October 2026. I built SignatureLove USF, a working prototype for recognition, anonymous leader feedback and role-based access, in Next.js, TypeScript and PostgreSQL. I made the business case for retention and referral pilots. I also reviewed Form I-9 records, compared training vendors on cost and return, and made rollout guides for an HR and payroll AI assistant in English, Spanish, Haitian Creole and Brazilian Portuguese. I was picked for the national Chartwells LAUNCH 2026 student leadership panel.",
  ],
  [
    "Apr to Sep 2026",
    "Student Housing Services Clerk, USF Housing & Residential Education",
    "I ran the front desk, checked keys in and out, and handled packages for 1,000+ residents. I used StarRez, KeyTrak and Qualtrics and followed FERPA privacy rules.",
  ],
  [
    "Sep 2025 to May 2026",
    "Peer Tutor (Analytics, Statistics & Accounting), Knack at USF Muma",
    "I tutored about 20 students a semester in Excel, Tableau, Python, R, business statistics, and financial and managerial accounting.",
  ],
  [
    "Jun to Aug 2024",
    "IT Support Assistant, Acme Solutions (Remote)",
    "I resolved 200+ CRM and tech support tickets for schools, built Excel dashboards to track them, and wrote troubleshooting guides.",
  ],
  [
    "Dec 2022 to Jan 2023",
    "Event Coordinator, Genius Career Consultancy",
    "I coordinated a 24-day tournament for 17 schools and 200+ participants. I checked who was eligible and set the schedule.",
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
                I&apos;m from Kashmir, I live in Tampa, and I can move anywhere in the US. I&apos;m a
                senior at USF&apos;s Muma College of Business, studying Artificial Intelligence and
                Business Analytics, and I graduate in May 2027.
              </p>
              <p>
                I&apos;ve always had an eye for detail and patterns. When something goes wrong, I want
                to find out why. I also like improving things, whether that means adjusting them,
                improvising with what I have or making something new. I like this field because it
                lets me do all of that and take on many roles at once.
              </p>
              <p>
                My program encourages us to use AI for analytics, so a lot of the work is judging
                what it gives you. The hard part has been making sure its numbers are right. I check
                results by hand, and sometimes the math gets complex. On team projects, the
                challenge was sometimes bringing everyone&apos;s ideas into one project and agreeing
                on a workflow.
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

          <div className="badge-section" style={{ marginTop: 32 }}>
            <h3 className="badge-heading">Global Career Accelerator Credentials (Accredible)</h3>
            <div className="badge-grid">
              <figure className="badge-card">
                <img
                  src="/portfolio/badges/gca-querying-data-intel.png"
                  alt="The Global Career Accelerator Querying Data badge: Using SQL to pull data from large datasets with Intel"
                  width={136}
                  height={136}
                  loading="lazy"
                />
                <figcaption>
                  <b>Querying Data (SQL)</b>
                  <span>With Intel</span>
                </figcaption>
              </figure>
              <figure className="badge-card">
                <img
                  src="/portfolio/badges/gca-python-data-grammy.png"
                  alt="The Global Career Accelerator Python and Data badge: Using Python to analyze data with Recording Academy GRAMMY Awards"
                  width={136}
                  height={136}
                  loading="lazy"
                />
                <figcaption>
                  <b>Python &amp; Data</b>
                  <span>With Recording Academy</span>
                </figcaption>
              </figure>
              <figure className="badge-card">
                <img
                  src="/portfolio/badges/gca-ai-skills-openai.png"
                  alt="The Global Career Accelerator AI Professional Skills badge: Applying AI to real-world projects with OpenAI"
                  width={136}
                  height={136}
                  loading="lazy"
                />
                <figcaption>
                  <b>AI Professional Skills</b>
                  <span>With OpenAI</span>
                </figcaption>
              </figure>
              <figure className="badge-card">
                <img
                  src="/portfolio/badges/gca-intercultural-unesco.png"
                  alt="The Global Career Accelerator Intercultural Skills badge: Collaborating with a diverse and global team with UNESCO"
                  width={136}
                  height={136}
                  loading="lazy"
                />
                <figcaption>
                  <b>Intercultural Skills</b>
                  <span>With UNESCO</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="tri" style={{ marginTop: 44 }}>
            <div>
              <h2>Data and models</h2>
              <p>Queries, regression checks, forecasts and optimization.</p>
              <b>
                SQL (PostgreSQL), Python (Pandas, Scikit-learn, XGBoost, Plotly), R (RStudio),
                Excel (Solver LP/IP, Power Pivot, Scenario Modeling)
              </b>
            </div>
            <div>
              <h2>Dashboards and operations</h2>
              <p>Dashboards, plus the systems I used at work in housing and dining.</p>
              <b>Tableau (USF Citizen Data Science certificate), Power BI (basic), StarRez, KeyTrak, Qualtrics, CaterTrax</b>
            </div>
            <div>
              <h2>Software and AI</h2>
              <p>I build prototypes with AI coding tools and check what they produce.</p>
              <b>
                TypeScript, React 19, Next.js 15, Drizzle ORM, REST APIs, Zod, Docker, Git,
                AI tools (Claude, ChatGPT, Gemini)
              </b>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
