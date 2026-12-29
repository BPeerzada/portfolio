import Link from "next/link";
import { TableauEmbed } from "@/components/TableauEmbed";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Retail Performance Analytics | Burhan U Din Peerzada",
  description:
    "Archived coursework project exploring retail sales, discount impact, and customer segments in Tableau and Python.",
};

export default function SuperstoreProjectPage() {
  return (
    <main>
      <section className="cs-hero">
        <div className="in">
          <Link href="/#work" className="cs-back">
            Back to selected work
          </Link>

          <article
            className="cs-card"
            style={{ "--c": "#7d3f2c" } as React.CSSProperties}
          >
            <header className="cs-header">
              <span className="cs-tab">Archived Project</span>
              <span className="cs-label">Retail performance analytics</span>
            </header>

            <div className="cs-hero-grid">
              <div className="cs-hero-fig">
                <b className="t">Retail segmentation and discount exploration</b>
                <p className="n">
                  Early USF coursework dashboard built on an educational retail dataset using
                  Python and Tableau Public.
                </p>
              </div>
              <div className="cs-hero-copy">
                <small style={{ fontSize: 15, color: "#3f524c", display: "block" }}>
                  USF coursework (archived)
                </small>
                <h1>Retail Performance Analytics</h1>
                <p>
                  Explored sales volume, segment behavior, and product categories in an educational
                  retail transaction dataset, then published an interactive Tableau dashboard.
                </p>
                <p
                  style={{
                    marginTop: 18,
                    paddingTop: 12,
                    borderTop: "1px solid #14231f33",
                    fontWeight: 600,
                  }}
                >
                  Tableau, Python, Excel
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="cs-body-band">
        <div className="in">
          <div className="cs-prose">
            <h2>The Problem</h2>
            <p>
              Retail teams often trade away margin through heavy discounting without seeing which
              segments or product categories stay profitable. This coursework assignment focused on
              segmenting buyers and visualizing regional and category trends.
            </p>

            <h2>What I Did</h2>
            <ul>
              <li>Cleaned missing values and standardized date and category types in Python.</li>
              <li>Segmented customers across Regular, New, and Premium tiers.</li>
              <li>Published an interactive Tableau Public workbook for category and region filters.</li>
            </ul>

            <h2>Interactive Tableau Dashboard</h2>
          </div>

          <div
            style={{
              marginTop: 20,
              border: "2px solid #14231f",
              background: "#ffffff",
            }}
          >
            <TableauEmbed
              vizUrl="BusinessAnalyticsFinalTableu_Peerzada/SalesandProfitDashboard"
              staticImage="https://public.tableau.com/static/images/Bu/BusinessAnalyticsFinalTableu_Peerzada/SalesandProfitDashboard/1.png"
              height={850}
            />
          </div>

          <div className="cs-prose" style={{ marginTop: 40 }}>
            <h2>Tools and Limits</h2>
            <p>
              Built with Python and Tableau Public on an educational dataset. This is an early
              coursework project kept online for reference.
            </p>
          </div>
        </div>
      </section>

      <nav className="cs-pager" aria-label="More case studies">
        <div className="in cs-pager-grid">
          <Link href="/projects/sunrise-hospital">
            <small>Case study</small>
            <b>Hospital database and dashboard</b>
          </Link>
          <Link href="/#work">
            <small>Portfolio</small>
            <b>Selected work</b>
          </Link>
        </div>
      </nav>

      <SiteFooter />
    </main>
  );
}
