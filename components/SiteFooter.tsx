import { BASE } from "@/lib/base";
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
        <dl className="quick">
          <div>
            <dt>Looking for</dt>
            <dd>Data, business and operations analyst roles</dd>
          </div>
          <div>
            <dt>Can start</dt>
            <dd>June 2027</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>Tampa, open to moving anywhere in the US</dd>
          </div>
          <div>
            <dt>Degree</dt>
            <dd>B.S. in AI and Business Analytics (STEM), USF, May 2027</dd>
          </div>
        </dl>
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
            <a href={`${BASE}/resume.pdf`}>Resume</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
