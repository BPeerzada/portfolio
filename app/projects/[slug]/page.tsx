import { BASE } from "@/lib/base";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectData } from "@/lib/projects";
import { getAdjacentCaseStudies, getCaseStudyMeta } from "@/lib/case-studies";
import { MAIN_STUDIES } from "@/lib/studies";
import { CaseStudyFigure } from "@/components/CaseStudyFigure";
import { SiteFooter } from "@/components/SiteFooter";

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectData(slug);
  if (!project) return { title: "Case Study | Burhan U Din Peerzada" };
  return {
    title: `${project.title} | Burhan U Din Peerzada`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectData(slug);

  if (!project) {
    return notFound();
  }

  const meta = getCaseStudyMeta(slug);
  const isMain = MAIN_STUDIES.some((s) => s.href === `/projects/${slug}`);
  const { prev, next } = getAdjacentCaseStudies(slug);

  return (
    <main>
      <section className="cs-hero">
        <div className="in">
          <Link href={isMain ? "/#work" : "/all-projects"} className="cs-back">
            {isMain ? "Back to selected work" : "Back to all projects"}
          </Link>

          <article
            className="cs-card"
            style={{ "--c": meta.color } as React.CSSProperties}
          >
            <header className="cs-header">
              <span className="cs-tab">{meta.tab}</span>
              <span className="cs-label">{meta.label}</span>
            </header>

            <div className="cs-hero-grid">
              <div className="cs-hero-fig">
                <CaseStudyFigure slug={slug} />
              </div>
              <div className="cs-hero-copy">
                <small style={{ fontSize: 15, color: "#3f524c", display: "block" }}>
                  {meta.context}
                </small>
                <h1>{project.title}</h1>
                <p>{project.description}</p>
                <p
                  style={{
                    marginTop: 18,
                    paddingTop: 12,
                    borderTop: "1px solid #14231f33",
                    fontWeight: 600,
                  }}
                >
                  {meta.tools}
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="cs-body-band">
        <div className="in cs-layout">
          <div
            className="cs-prose"
            dangerouslySetInnerHTML={{ __html: project.content }}
          />
          <aside
            className="cs-sidebar"
            style={{ "--c": meta.color } as React.CSSProperties}
            aria-label="Project summary facts"
          >
            <h2>At a glance</h2>
            <ul className="cs-kv">
              {meta.facts.map(([label, val]) => (
                <li key={label}>
                  <b>{label}</b>
                  <span>{val}</span>
                </li>
              ))}
              <li>
                <b>Tools Used</b>
                <span>{meta.tools}</span>
              </li>
            </ul>
            <div style={{ marginTop: 18 }}>
              <a className="btn go" href={`${BASE}/resume.pdf`}>
                View Resume
              </a>
            </div>
          </aside>
        </div>
      </section>

      <nav className="cs-pager" aria-label="More case studies">
        <div className="in cs-pager-grid">
          <Link href={`/projects/${prev.slug}`}>
            <small>Previous project</small>
            <b>{prev.label}</b>
          </Link>
          <Link href={`/projects/${next.slug}`}>
            <small>Next project</small>
            <b>{next.label}</b>
          </Link>
        </div>
      </nav>

      <SiteFooter />
    </main>
  );
}
