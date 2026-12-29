import Link from "next/link";
import { SCENES } from "@/lib/artwork";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Experience and About | Burhan U Din Peerzada",
  description:
    "Data and business analyst studying AI and Business Analytics at USF (May 2027). Experience at Compass Group USA, USF Housing, Knack, and Acme Solutions.",
};

const JOBS: [string, string, string][] = [
  [
    "Jan 2026 to now",
    "Student Success Intern (Co-Op), Compass Group USA",
    "Build internal tools and business cases for the campus dining division, Chartwells. Promoted twice, from associate to student lead to co-op. Picked for the student panel at its national LAUNCH 2026 event.",
  ],
  [
    "Apr to Sep 2026",
    "Student Housing Services Clerk, USF",
    "Ran the front desk and handled resident records under FERPA privacy rules.",
  ],
  [
    "Sep 2025 to May 2026",
    "Peer Tutor, Knack",
    "Taught Excel, Tableau, Python, R and statistics to about 20 students a semester.",
  ],
  [
    "Summer 2024",
    "IT Support Assistant, Acme Solutions",
    "Handled 200+ support tickets for schools and built status dashboards in Excel.",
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
              <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>Burhan U Din Peerzada</h1>
              <p>
                I&apos;m from Kashmir, based in Tampa, and open to relocating. I find where
                operations lose time and money, then build the model or tool that helps.
              </p>
              <div className="acts">
                <a className="btn go" href="/portfolio/resume.pdf">
                  Resume
                </a>
                <Link className="btn" href="/#work">
                  Selected work
                </Link>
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

              <p className="lang">
                <b>Education:</b> B.S. in Artificial Intelligence and Business Analytics (STEM),
                University of South Florida, May 2027. Dean&apos;s List.
              </p>
              <p className="lang">
                <b>Certifications:</b> USF Citizen Data Science (Tableau), Global Career Accelerator
                (SQL, Python and Data).
              </p>
              <p className="lang">
                <b>Languages:</b> English, Hindi, Urdu, Kashmiri.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="fitin" className="band" aria-label="Technical skills">
        <div className="in tri">
          <div>
            <h2>Analyze</h2>
            <p>Pull the data, clean it, and say what it means in plain words.</p>
            <b>SQL, Excel, Tableau, Power BI (basic)</b>
          </div>
          <div>
            <h2>Predict</h2>
            <p>Build models, then choose the cutoff by what each mistake costs.</p>
            <b>Python, Scikit-learn, XGBoost, R</b>
          </div>
          <div>
            <h2>Build</h2>
            <p>Turn the answer into a tool people can use at work.</p>
            <b>PostgreSQL, TypeScript, Next.js</b>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
