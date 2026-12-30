import Link from "next/link";
import { TableauEmbed } from "@/components/TableauEmbed";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Retail Performance Analytics | Burhan U Din Peerzada",
  description:
    "An early class project on retail sales by customer group and category, in Tableau and Python.",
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
                <b className="t">Sales by customer group and category</b>
                <p className="n">
                  An early USF class project on a practice dataset.
                </p>
              </div>
              <div className="cs-hero-copy">
                <small style={{ fontSize: 15, color: "#3f524c", display: "block" }}>
                  USF coursework (archived)
                </small>
                <h1>Retail Performance Analytics</h1>
                <p>
                  I looked at sales by customer group and product category, then built a Tableau dashboard.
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
            <h2>The assignment</h2>
            <p>
              The task was to group customers and show sales by region and category.
            </p>

            <h2>What I did</h2>
            <ul>
              <li>I cleaned up missing values, dates and categories in Python.</li>
              <li>I grouped customers as Regular, New or Premium.</li>
              <li>I published a Tableau dashboard you can filter by category and region.</li>
            </ul>

            <h2>The dashboard</h2>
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
              Built with Python and Tableau Public. I keep it online as an example of my early work.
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
