import Link from "next/link";

export function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Main">
      <Link href="/#top" className="brand">
        <span className="brand-full">Burhan Peerzada</span>
        <span className="brand-short">Burhan</span>
      </Link>
      <Link href="/#work">Work</Link>
      <Link href="/#inspect">Try it</Link>
      <Link href="/#about">Experience</Link>
      <a href="/portfolio/resume.pdf">Resume</a>
    </nav>
  );
}
