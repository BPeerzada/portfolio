import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import Link from "next/link";
import { ArrowRight, Star, Github, FileText } from "lucide-react";

const featuredProjects = [
    {
        slug: "signaturelove-usf",
        badge: "Chartwells Co-Op Pilot",
        title: "SignatureLove USF: Internal Operations Platform",
        description:
            "Working Next.js 15 and PostgreSQL 17 pilot platform (50 tables, 53 REST APIs, 44 pages, 34 QA checks) built across 5 campus dining units with anonymous upward feedback locks and role-gated HR escalations.",
        tags: ["TypeScript", "Next.js 15", "PostgreSQL", "Drizzle ORM"],
        cta: "Read Pilot Architecture",
        gradient: "from-blue-600 to-cyan-500",
    },
    {
        slug: "sunrise-hospital",
        badge: "Interactive Playground",
        title: "Sunrise General Hospital Analytics",
        description:
            "End-to-end relational analytics workflow featuring conceptual ERD design, PostgreSQL schema and queries, synthetic Python data generation, and live interactive dashboards.",
        tags: ["SQL", "PostgreSQL", "Python", "Tableau"],
        cta: "Launch Interactive Dashboard",
        gradient: "from-emerald-600 to-teal-500",
    },
];

export default function Home() {
    const allProjects = getAllProjects();
    const caseStudies = allProjects.filter((p) => p.slug !== "signaturelove-usf");

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-black selection:bg-blue-500/30">
            {/* Hero Section */}
            <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/50 px-3 py-1.5 rounded-full mb-6">
                        USF Muma | B.S. AI & Business Analytics (STEM) | May 2027 | 3.97 GPA
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white mb-6">
                        Burhan U Din{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                            Peerzada
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed max-w-2xl">
                        Applied AI, business analytics, and operations builder. I design SQL pipelines,
                        cost-sensitive machine learning models, statistical audits, and internal web tools
                        that turn messy operational data into clear decisions.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            href="/portfolio/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full font-semibold hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors"
                        >
                            <FileText className="w-4 h-4" />
                            View Resume
                        </a>
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-300 dark:border-neutral-700 rounded-full font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                            Experience & About
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                            href="https://github.com/BPeerzada"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-300 dark:border-neutral-700 rounded-full font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                            <Github className="w-4 h-4" />
                            GitHub
                        </a>
                    </div>
                </div>
            </section>

            {/* Featured Work */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16">
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    Featured Work
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {featuredProjects.map((project) => (
                        <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className={`group block rounded-2xl bg-gradient-to-br ${project.gradient} p-[1.5px] transition-all hover:shadow-xl hover:shadow-blue-500/15`}
                        >
                            <div className="bg-white dark:bg-neutral-900 rounded-[14.5px] p-7 h-full flex flex-col">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs font-medium uppercase tracking-wider bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="text-xs font-medium text-neutral-500">
                                        {project.badge}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-neutral-600 dark:text-neutral-400 mb-6 flex-grow">
                                    {project.description}
                                </p>
                                <div className="flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 mt-auto">
                                    {project.cta}
                                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Verified Case Studies Grid */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-28">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">
                            Analytics, Machine Learning & SQL Case Studies
                        </h2>
                        <p className="text-sm text-neutral-500 mt-1">
                            Verified USF Muma coursework and Global Career Accelerator portfolio projects.
                        </p>
                    </div>
                    <span className="text-neutral-500 text-sm shrink-0">
                        {caseStudies.length} Case Studies
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {caseStudies.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </div>
            </section>
        </main>
    );
}
