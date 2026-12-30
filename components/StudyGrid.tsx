import Link from "next/link";
import type { Study } from "@/lib/studies";

export function StudyGrid({ studies, two = false }: { studies: Study[]; two?: boolean }) {
  return (
    <div className={two ? "study-grid two-up" : "study-grid"}>
      {studies.map((s) => {
        const style = { "--c": s.color } as React.CSSProperties;
        const body = (
          <>
            <span className="study-meta">{s.meta}</span>
            <h3>{s.title}</h3>
            <div className="study-stat">{s.stat}</div>
            <p>{s.summary}</p>
            <div className="study-foot">
              <span>{s.tools}</span>
              {s.href ? <span>{s.cta ?? "Read case study"} &rarr;</span> : null}
            </div>
          </>
        );
        return s.href ? (
          <Link key={s.title} href={s.href} className="study-card" style={style}>
            {body}
          </Link>
        ) : (
          <div key={s.title} className="study-card" style={style}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
