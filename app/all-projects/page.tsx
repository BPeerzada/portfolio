import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { StudyGrid } from "@/components/StudyGrid";
import { HOME_STUDIES, MAIN_STUDIES, OTHER_STUDIES } from "@/lib/studies";

export const metadata = {
  title: "All projects | Burhan U Din Peerzada",
  description:
    "All of Burhan Peerzada's projects in SQL, Python, R, Excel and Tableau from work, USF classes and the Global Career Accelerator.",
};

export default function AllProjectsPage() {
  return (
    <main>
      <section className="cs-hero">
        <div className="in">
          <Link href="/" className="cs-back">
            Back to home
          </Link>
          <h1 style={{ fontSize: "clamp(36px, 4.8vw, 56px)" }}>All projects</h1>
          <p className="lead">
            Projects from my job, my USF classes and the Global Career Accelerator program.
          </p>

          <h2 style={{ marginTop: 40 }}>Main projects</h2>
          <StudyGrid studies={MAIN_STUDIES} two />

          <h2 style={{ marginTop: 56 }}>More projects</h2>
          <StudyGrid studies={[...HOME_STUDIES, ...OTHER_STUDIES]} />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
