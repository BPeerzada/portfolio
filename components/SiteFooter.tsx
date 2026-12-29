import { SCENES } from "@/lib/artwork";

export function SiteFooter() {
  return (
    <footer id="hi" className="band">
      <svg
        id="vale"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: SCENES.valeInner }}
      />
      <div className="in">
        <h2>Need an analyst in 2027? Say hello.</h2>
        <p className="lead">
          I&apos;m looking for data, business and operations analyst roles. I can start in June 2027
          and I&apos;m open to moving.
        </p>
        <ul>
          <li>
            <a href="mailto:peerzadabshah@gmail.com">peerzadabshah@gmail.com</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/budpeer" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/BPeerzada" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href="/portfolio/resume.pdf">Resume</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
