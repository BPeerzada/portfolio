"use client";

import { BASE } from "@/lib/base";
import { usePathname } from "next/navigation";
import React from "react";

export function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";

  function handleSectionClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (!isHome) return; // Allow normal navigation to /portfolio/#id from subpages
    e.preventDefault();
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    if (id === "top") {
      window.scrollTo({ top: 0, behavior });
      window.history.replaceState(null, "", "#top");
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  }

  const hrefFor = (id: string) => (isHome ? `#${id}` : `${BASE}/#${id}`);

  return (
    <nav className="site-nav" aria-label="Main">
      <a
        href={hrefFor("top")}
        className="brand"
        onClick={(e) => handleSectionClick(e, "top")}
      >
        <span className="brand-full">Burhan Peerzada</span>
        <span className="brand-short">Burhan</span>
      </a>
      <a href={hrefFor("work")} onClick={(e) => handleSectionClick(e, "work")}>
        Work
      </a>
      <a href={hrefFor("tools")} onClick={(e) => handleSectionClick(e, "tools")}>
        Tools
      </a>
      <a href={hrefFor("about")} onClick={(e) => handleSectionClick(e, "about")}>
        Experience
      </a>
      <a href={`${BASE}/resume.pdf`} target="_blank" rel="noopener noreferrer">
        Resume
      </a>
    </nav>
  );
}
