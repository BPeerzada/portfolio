"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HOME, RIDGE, SCENES, TAMPA, buildShoreMarkup } from "@/lib/artwork";
import { SiteFooter } from "@/components/SiteFooter";
import { CredentialBadges } from "@/components/CredentialBadges";

// Keep this object outside the component. If it is created during render, React replaces the
// artwork on every state change (any demo click), the scroll engine is left holding deleted
// nodes, and the background freezes while the line keeps moving.
const STAGE_ART = { __html: SCENES.stageInner };

const CUTOFFS: [number, number, number][] = [
  [10, 2, 344],
  [15, 2, 307],
  [20, 2, 272],
  [25, 3, 239],
  [30, 6, 218],
  [50, 7, 115],
];

const AUDIT_ROWS: [string, string, string, boolean][] = [
  ["Rep 118", "6", "$655K", false],
  ["Rep 204", "11", "$702K", false],
  ["Rep 231", "70", "$688K", true],
  ["Rep 307", "3", "$598K", false],
  ["Rep 342", "9", "$660M", true],
  ["Rep 415", "14", "$731K", false],
];

const MORE_STUDIES = [
  {
    slug: "sunrise-hospital",
    color: "#3d6470",
    meta: "USF database project (made-up data)",
    title: "Sunrise General Hospital Analytics",
    stat: "7 tables, about 20,000 made-up appointments, one dashboard",
    summary: "I designed a PostgreSQL database for a fictional hospital, filled it using a Python script from class, and built a Tableau dashboard covering 6 departments.",
    tools: "PostgreSQL, Python, Tableau",
  },
  {
    slug: "intel-sustainability-sql",
    color: "#25424f",
    meta: "Global Career Accelerator SQL project (simulated data)",
    title: "Intel Device Reuse",
    stat: "Older devices saved about 2.5 times the energy",
    summary: "I joined device and impact tables covering 601,740 records and compared savings by age and region. Carbon savings per device were about 2.4 times higher in Asia than in Europe.",
    tools: "SQL, PostgreSQL",
  },
  {
    slug: "capital-bikeshare-analytics",
    color: "#1f4833",
    meta: "Global Career Accelerator Python project",
    title: "Capital Bikeshare Rides",
    stat: "862,444 rides, 771 stations. The median ride was 10 minutes",
    summary: "I found the commute peaks (5 PM and 8 AM) and the 20 least used stations. About 15% of rides had no station ID. Those were dockless e-bikes, so I kept them in the totals.",
    tools: "Python, Pandas, Plotly",
  },
  {
    slug: "recording-academy-split",
    color: "#7d3f2c",
    meta: "Global Career Accelerator Python case study",
    title: "Recording Academy Website Split",
    stat: "The AI memo left out half the story",
    summary: "The Recording Academy split its website in two in February 2022. Visits to recordingacademy.com got longer, but visits to grammy.com averaged 83 seconds, down from 103 on the old combined site. An AI-written memo skipped the second part, and I caught it.",
    tools: "Python, Pandas, Plotly",
  },
  {
    slug: "claims-fraud-credit-risk",
    color: "#7d3f2c",
    meta: "USF machine learning and Global Career Accelerator SQL",
    title: "Claims Fraud, Credit Risk & Startups",
    stat: "Caught 506 of 699 fraud cases in the test data",
    summary: "Three smaller projects: an XGBoost model for insurance fraud, a cost-based cutoff for approving loans, and a SQL search of 27,000+ startups to compare how often they close.",
    tools: "Python, XGBoost, PostgreSQL",
  },
  {
    slug: "operations-lp-forecasting",
    color: "#3d6470",
    meta: "USF statistical programming class",
    title: "Staffing Plan & Seasonal Forecast",
    stat: "A shift plan with 13.4% lower modeled wages",
    summary: "I used Excel Solver to staff a 24-hour restaurant, and adding part-timers saved $813 a day. In R, I added the seasonal pattern to a visitor forecast, and the error dropped by 76%.",
    tools: "Excel Solver, R",
  },
  {
    slug: "cpg-pricing-pnl-model",
    color: "#1f4833",
    meta: "USF Excel data modeling class, solo project",
    title: "Snack Company Pricing",
    stat: "Better prices raised modeled profit by 3.1%",
    summary: "I built a profit model for a snack company in Excel, then used Solver to find the best price for each of its 10 products. I also worked out how long a new product would take to pay back $1.6M in R&D.",
    tools: "Excel, Solver",
  },
];

const JOBS: [string, string, string][] = [
  [
    "Jan 2026 to now",
    "Student Success Intern (Co-Op), Compass Group USA",
    "I started as a Student Associate in USF's dining division (Chartwells) and was promoted twice in nine months, to Student Lead and then to the Co-Op in October 2026. I built a prototype app called SignatureLove USF and made the business case for retention and referral pilots. I also reviewed Form I-9 records, compared training vendors on cost and return, and made rollout guides for an HR and payroll AI assistant in English, Spanish, Haitian Creole and Brazilian Portuguese. I was picked for the national LAUNCH 2026 student leadership panel.",
  ],
  [
    "Apr to Sep 2026",
    "Student Housing Services Clerk, USF Housing & Residential Education",
    "I ran the front desk, checked keys in and out, and handled packages for 1,000+ residents. I used StarRez, KeyTrak and Qualtrics and followed FERPA privacy rules.",
  ],
  [
    "Sep 2025 to May 2026",
    "Peer Tutor (Analytics, Statistics & Accounting), Knack at USF Muma",
    "I tutored about 20 students a semester in Excel, Tableau, Python, R, business statistics, and financial and managerial accounting.",
  ],
  [
    "Summer 2024",
    "IT Support Assistant, Acme Solutions (Remote)",
    "I resolved 200+ CRM and tech support tickets for schools, built Excel dashboards to track them, and wrote troubleshooting guides.",
  ],
  [
    "Dec 2022 to Jan 2023",
    "Event Coordinator, Genius Career Consultancy",
    "I coordinated a 24-day tournament for 17 schools and 200+ participants. I checked who was eligible and set the schedule.",
  ],
];

function buildPartOrder() {
  let sd = 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const arr = Array.from({ length: 440 }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return { bad: arr.slice(0, 22), good: arr.slice(22) };
}

export function HomeExperience() {
  const tripRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<SVGSVGElement>(null);
  const lnRef = useRef<SVGPathElement>(null);
  const casRef = useRef<SVGPathElement>(null);
  const ptsRef = useRef<SVGGElement>(null);
  const orbRef = useRef<SVGGElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const say0Ref = useRef<HTMLDivElement>(null);
  const say1Ref = useRef<HTMLDivElement>(null);
  const say2Ref = useRef<HTMLDivElement>(null);

  const [responses, setResponses] = useState(3);
  const [cutIdx, setCutIdx] = useState(5);
  const { bad, good } = useMemo(() => buildPartOrder(), []);
  const [clickedRows, setClickedRows] = useState<Record<number, "hit" | "no">>({});
  const [auditMsg, setAuditMsg] = useState<{ text: string; done: boolean }>({
    text: "Rows found: 0 of 2",
    done: false,
  });

  useEffect(() => {
    const trip = tripRef.current;
    const st = stageRef.current;
    const art = artRef.current;
    const ln = lnRef.current;
    const cas = casRef.current;
    const pts = ptsRef.current;
    const orb = orbRef.current;
    const shade = shadeRef.current;
    const says = [say0Ref.current, say1Ref.current, say2Ref.current];

    if (!trip || !st || !art || !ln || !cas || !pts || !orb || !shade || says.some((s) => !s)) {
      return;
    }

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const N = RIDGE.length;
    const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const ez = (u: number) => u * u * (3 - 2 * u);
    const ph = (p: number, a: number, b: number) => ez(cl((p - a) / (b - a)));

    const lys = Array.from(art.querySelectorAll<SVGGElement>(".ly"));
    const tws = Array.from(art.querySelectorAll<SVGGElement>(".tw"));
    const winsGroup = art.querySelector<SVGGElement>("#wins");
    const wins = winsGroup ? (Array.from(winsGroup.children) as SVGElement[]) : [];
    const gR = art.querySelector<SVGGElement>("#gR");
    const gT = art.querySelector<SVGGElement>("#gT");
    const city = art.querySelector<SVGGElement>("#city");
    const tsky = art.querySelector<SVGGElement>("#tsky");
    const shore = art.querySelector<SVGGElement>("#shore");

    orb.innerHTML = CUTOFFS.map(() => "<rect/>").join("");
    const orbs = Array.from(orb.children) as SVGRectElement[];

    let A: [number, number][] = [];
    let B: [number, number][] = [];
    let K: [number, number][] = [];
    let O: [number, number, number, number][] = [];
    let G = { W: 1280, H: 720, s: 1, t: 1 };
    let q = 0;
    let mx = 0;

    function draw() {
      q = 0;
      if (!trip || !ln || !cas || !pts || !shade || !gR || !gT || !tsky || !shore) return;
      const r = trip.getBoundingClientRect();
      const { H, s, t } = G;
      let p = cl(-r.top / Math.max(1, r.height - H));
      if (calm.matches) p = p < 0.3 ? 0 : p < 0.68 ? 0.5 : 1;

      const u = ph(p, 0.08, 0.4);
      const v = ph(p, 0.6, 0.88);
      const d = A.map((a, i) => {
        const b = B[i];
        const k = K[i];
        const x = a[0] + (b[0] - a[0]) * u;
        const y = a[1] + (b[1] - a[1]) * u;
        return (
          (i ? "L" : "M") +
          (x + (k[0] - x) * v).toFixed(1) +
          " " +
          (y + (k[1] - y) * v).toFixed(1)
        );
      }).join("");

      ln.setAttribute("d", d);
      cas.setAttribute("d", d);
      gR.style.display = u >= 1 ? "none" : "";
      gT.style.display = v <= 0 ? "none" : "";

      lys.forEach((g) => {
        const k = g.dataset.k;
        const kn = Number(k);
        const ty =
          k === "up"
            ? -1.15 * H * ph(p, 0.12, 0.4)
            : 1.05 * H * ph(p, 0.22 - kn * 0.03, 0.42 - kn * 0.02);
        const tx = k === "up" ? 0 : mx * (kn - 1) * 5 * (1 - u);
        g.setAttribute("transform", `translate(${tx},${ty / s})`);
      });

      tsky.setAttribute("transform", `translate(0,${-1.25 * H * (1 - ph(p, 0.6, 0.82))})`);
      shore.setAttribute("transform", `translate(0,${H * 0.7 * (1 - ph(p, 0.62, 0.84))})`);
      tws.forEach((g, i) =>
        g.setAttribute(
          "transform",
          `translate(0,${((1.2 * H) / t) * (1 - ph(p, 0.6 + i * 0.015, 0.83 + i * 0.015))})`
        )
      );
      wins.forEach((g, i) => {
        g.style.opacity = String(ph(p, 0.86 + i * 0.03, 0.89 + i * 0.03));
      });

      const o1 = ph(p, 0.36, 0.43);
      const big = 6.5;
      const ww = Math.max(6, 13 * t);
      const wh = Math.max(7, 11 * t);
      orbs.forEach((e, i) => {
        const o = O[i];
        const a = ph(p, 0.62 + i * 0.012, 0.83 + i * 0.012);
        const X = o[0] + (o[2] - o[0]) * a;
        const Y = o[1] + (o[3] - o[1]) * a - Math.sin(a * Math.PI) * H * 0.08;
        const w = 2 * big + (ww - 2 * big) * a;
        const h = 2 * big + (wh - 2 * big) * a;
        e.setAttribute("x", String(X - w / 2));
        e.setAttribute("y", String(Y - h / 2));
        e.setAttribute("width", String(w));
        e.setAttribute("height", String(h));
        e.setAttribute("rx", String(big * (1 - a)));
        e.style.opacity = String(o1);
      });

      pts.style.opacity = String(o1 * (1 - ph(p, 0.57, 0.63)));
      shade.style.opacity = String(1 - ph(p, 0.12, 0.3));

      const ops = [
        1 - ph(p, 0.08, 0.18),
        ph(p, 0.36, 0.44) * (1 - ph(p, 0.56, 0.62)),
        ph(p, 0.8, 0.9),
      ];
      ops.forEach((o, i) => {
        const el = says[i];
        if (!el) return;
        el.style.opacity = String(o);
        el.style.pointerEvents = o < 0.02 ? "none" : "auto";
      });

      if (p > 0.02) {
        ln.classList.remove("draw");
        cas.classList.remove("draw");
      }
    }

    function lay() {
      if (!st || !gR || !city || !tsky || !shore || !pts) return;
      const W = st.clientWidth;
      const H = st.clientHeight;
      const s = Math.max(W / 1600, (1.34 * H) / 1200);
      let x = (W - 1600 * s) * 0.35;
      let y = 0.37 * H - 0.53 * 1200 * s;
      gR.setAttribute("transform", `translate(${x},${y}) scale(${s})`);
      A = RIDGE.map((v, i) => [x + (1600 * s * i) / (N - 1), y + 1200 * s * v]);

      const wide = W > H * 1.1;
      const w = wide ? W * 0.56 : Math.max(W, H * 0.6);
      const h = (w * 4) / 3;
      x = wide ? W - w - W * 0.03 : (W - w) / 2;
      y = (wide ? 0.2 : 0.15) * H - 0.2 * h;
      const g = y + (h * 1062) / 1600;
      const tScale = w / 1200;
      G = { W, H, s, t: tScale };

      city.setAttribute("transform", `translate(${x},${y}) scale(${tScale})`);
      const shoreSvg = buildShoreMarkup(W, H, g, wide);
      tsky.innerHTML = shoreSvg.tsky;
      shore.innerHTML = shoreSvg.shore;

      const pt = (i: number): [number, number] => {
        const j = i * (N - 1);
        const f = Math.floor(j);
        const e = Math.min(N - 1, f + 1);
        return [x + w * i, y + h * (TAMPA[f] + (TAMPA[e] - TAMPA[f]) * (j - f))];
      };
      const n = wide ? 60 : 0;
      const m = wide ? 10 : 0;
      const c = N - n - m;
      K = A.map((_, i) =>
        i < n
          ? [(x * i) / n, g]
          : i >= N - m
            ? [x + w + ((W - x - w) * (i - N + m + 1)) / m, g]
            : pt((i - n) / (c - 1))
      );

      if (say2Ref.current) {
        say2Ref.current.style.bottom = wide ? H - g + 26 + "px" : "";
        say2Ref.current.style.maxWidth = wide ? W * 0.34 + "px" : "";
        say2Ref.current.classList.toggle("dk", wide);
      }

      const L = Math.max(28, W * 0.09);
      const R = Math.min(W - 28, W * 0.91);
      const topY = H * 0.2;
      const botY = H * 0.46;
      const X = (cv: number) => L + ((R - L) * (cv - 10)) / 40;
      const Y = (fv: number) => topY + ((botY - topY) * (344 - fv)) / (344 - 115);

      B = A.map((_, i) => {
        const cv = 10 + (40 * i) / (N - 1);
        let k = 1;
        while (k < 5 && cv > CUTOFFS[k][0]) k++;
        const a = CUTOFFS[k - 1];
        const z = CUTOFFS[k];
        return [X(cv), Y(a[2] + ((z[2] - a[2]) * (cv - a[0])) / (z[0] - a[0]))];
      });

      O = CUTOFFS.map((cv, i) => [
        X(cv[0]),
        Y(cv[2]),
        x + HOME[i][0] * tScale,
        y + HOME[i][1] * tScale,
      ]);

      pts.innerHTML =
        CUTOFFS.map((cv, i) =>
          W < 560 && (i === 1 || i === 3)
            ? ""
            : `<text class="v" x="${X(cv[0])}" y="${Y(cv[2]) - 18}">${cv[2]}</text><text x="${X(cv[0])}" y="${botY + 34}">${cv[0]}%</text>`
        ).join("") +
        `<text x="${Math.max(20, L - 12)}" y="${botY + 58}" style="text-anchor:start">cutoff</text>` +
        `<text x="${Math.min(W - 20, R + 12)}" y="${topY - 34}" style="text-anchor:end">good parts stopped by mistake</text>`;

      draw();
    }

    const onScroll = () => {
      if (!q) q = requestAnimationFrame(draw);
    };
    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / st.clientWidth) * 2 - 1;
      if (!q) q = requestAnimationFrame(draw);
    };

    const finePointer = window.matchMedia("(pointer: fine)").matches && !calm.matches;
    if (finePointer) {
      st.addEventListener("pointermove", onPointerMove);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(lay);
    ro.observe(st);
    lay();

    return () => {
      if (q) cancelAnimationFrame(q);
      if (finePointer) st.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  const [cutoffPct, missedBad, stoppedGood] = CUTOFFS[cutIdx];
  const mistakeCost = missedBad * 250000 + stoppedGood * 55;
  const formattedCost =
    mistakeCost >= 1_000_000
      ? `$${(mistakeCost / 1_000_000).toFixed(2)}M`
      : `$${Math.round(mistakeCost / 1000)}K`;
  const verdict =
    cutoffPct === 50
      ? "This is the usual default, and it lets 7 bad parts fly. Try sliding left."
      : cutoffPct === 20
        ? "This is the cheapest of the six settings. Stopping 272 good parts sounds terrible until you price the ones you miss."
        : cutoffPct < 20
          ? "Safe, but you are stopping extra good parts without catching any more bad ones."
          : "Fewer good parts stopped, but each extra miss costs about as much as 4,500 false alarms.";

  const partDots = useMemo(() => {
    const colors = new Array<string>(440).fill("#ffffff40");
    const radii = new Array<number>(440).fill(6);
    bad.forEach((d, j) => {
      colors[d] = j < missedBad ? "#ff5a4f" : "#a8f02e";
      radii[d] = 8.5;
    });
    good.forEach((d, j) => {
      colors[d] = j < stoppedGood ? "#ecc08a" : "#ffffff40";
      radii[d] = 6;
    });
    return { colors, radii };
  }, [bad, good, missedBad, stoppedGood]);

  function handleAuditClick(index: number) {
    if (clickedRows[index] === "hit") return;
    const isError = AUDIT_ROWS[index][3];
    const currentFound = Object.values(clickedRows).filter((v) => v === "hit").length;
    if (!isError) {
      setClickedRows((prev) => ({ ...prev, [index]: "no" }));
      setAuditMsg({
        text: `That row is fine. Rows found: ${currentFound} of 2`,
        done: false,
      });
      return;
    }
    const nextFound = currentFound + 1;
    setClickedRows((prev) => ({ ...prev, [index]: "hit" }));
    const why =
      index === 2
        ? "Nobody has worked there for 70 years."
        : "Someone typed $660 million for $660 thousand.";
    if (nextFound < 2) {
      setAuditMsg({ text: `${why} One more to find.`, done: false });
    } else {
      setAuditMsg({ text: why, done: true });
    }
  }

  return (
    <main>
      {/* 1. Opening scroll stage: Kashmir -> Chart -> Tampa */}
      <section id="trip" ref={tripRef} aria-label="From Kashmir to Tampa">
        <div id="top" />
        <div id="stage" ref={stageRef}>
          <svg
            id="art"
            ref={artRef}
            width="100%"
            height="100%"
            role="img"
            aria-label="Paper-cut scene: a green line runs along mountains above rice fields, turns into a chart, then outlines city towers at sunset"
            dangerouslySetInnerHTML={STAGE_ART}
          />
          <div id="shade" ref={shadeRef} />
          <svg width="100%" height="100%" aria-hidden="true">
            <path id="cas" ref={casRef} className="draw" pathLength={1} />
            <path id="ln" ref={lnRef} className="draw" pathLength={1} />
            <g id="pts" ref={ptsRef} />
            <g id="orb" ref={orbRef} />
          </svg>

          <div className="say" ref={say0Ref}>
            <h1>
              Burhan U&nbsp;Din <br />
              Peerzada
            </h1>
            <p>
              I&apos;m a USF senior looking for data, business and operations analyst roles. I like finding out why something isn&apos;t working, then making it better. I work mostly in SQL, Python, R and Tableau.
            </p>
            <ul className="facts">
              <li>B.S. in AI and Business Analytics (STEM), USF Muma, May 2027</li>
              <li>3.97 GPA (6x Dean&apos;s List)</li>
              <li>Available June 2027</li>
            </ul>
            <div className="acts">
              <a
                className="btn go"
                href="/portfolio/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
              <a
                className="btn"
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  window.history.replaceState(null, "", "#work");
                }}
              >
                See the work
              </a>
              <Link className="btn" href="/about">
                Full background
              </Link>
            </div>
          </div>

          <div className="say" ref={say1Ref} style={{ opacity: 0, pointerEvents: "none" }}>
            <h2>The ridge at home became a line on a chart.</h2>
            <p>
              These are real results from a class project: false alarms on 440 test parts as my
              five-person team raised the cutoff for flagging a defect. You can move that cutoff
              yourself further down.
            </p>
          </div>

          <div className="say" ref={say2Ref} style={{ opacity: 0, pointerEvents: "none" }}>
            <h2>Now it runs along the towers in Tampa.</h2>
            <p>
              I study AI and business analytics at USF Muma and work in operations at Compass
              Group, with two promotions in my first year.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Analyze, Predict, Build */}
      <section id="fitin" className="band" aria-label="Core capabilities and tools">
        <div className="in tri">
          <div>
            <h2>Analyze</h2>
            <p>
              I join messy tables and look for bad data before I build anything on it. Then I explain what I found in plain English.
            </p>
            <b>SQL (PostgreSQL), Excel (Solver LP/IP, Scenario Modeling), Tableau (USF Citizen Data Science certificate), Power BI (basic)</b>
          </div>
          <div>
            <h2>Predict</h2>
            <p>
              I build models that forecast a number or flag a risk, and I set the cutoff by what each kind of mistake costs.
            </p>
            <b>Python (Pandas, Scikit-learn, XGBoost, Plotly), R (RStudio, Diagnostics, Time Series)</b>
          </div>
          <div>
            <h2>Build</h2>
            <p>
              I turn a set of rules into a working internal tool, and I write automated checks for it.
            </p>
            <b>TypeScript, React 19, Next.js 15, PostgreSQL, Drizzle ORM, REST APIs, Zod, Docker, Git</b>
          </div>
        </div>
      </section>

      {/* 3. Selected Work (6 main projects) */}
      <section id="work" className="band">
        <div className="in">
          <h2>Selected work</h2>
          <p className="lead">
            Six main projects first. Below them are more in SQL, Tableau, Excel and risk.
          </p>
          <div className="idx">
            <a href="#p1">
              <b>1</b>Recognition and feedback app
            </a>
            <a href="#p2">
              <b>2</b>Turnover business case
            </a>
            <a href="#p3">
              <b>3</b>Missed appointments
            </a>
            <a href="#p4">
              <b>4</b>Production early warning
            </a>
            <a href="#inspect">
              <b>5</b>Aircraft part inspection
            </a>
            <a href="#catch">
              <b>6</b>AI report audit in R
            </a>
          </div>

          {/* Project 1 of 6 */}
          <article className="case" id="p1" style={{ "--c": "#3d6470" } as React.CSSProperties}>
            <header>
              <span>Project 1 of 6</span>
              <em>Recognition and feedback app</em>
            </header>
            <div className="fig">
              <div className="app">
                <b className="t">Rate your leader, anonymously</b>
                <div className="ppl" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <i key={i} className={i < responses ? "on" : undefined} />
                  ))}
                </div>
                <div className="res" aria-live="polite">
                  {responses < 5 ? (
                    <span>
                      <b>Locked.</b> {responses} of 5 responses in. Nobody can see scores yet, which makes it hard to guess who said what.
                    </span>
                  ) : (
                    [
                      ["Clear direction", 84],
                      ["Fair schedule", 62],
                      ["Listens to staff", 76],
                    ].map(([label, pct]) => (
                      <p key={String(label)}>
                        <span>{label}</span>
                        <i style={{ width: `${pct}%` }} />
                      </p>
                    ))
                  )}
                </div>
                <button
                  className="btn"
                  type="button"
                  onClick={() => setResponses((prev) => (prev < 5 ? prev + 1 : 3))}
                >
                  {responses < 5 ? "Add a response" : "Start again"}
                </button>
              </div>
              <p className="n">
                A small demo I made for this page. The scores are made up.
              </p>
            </div>
            <div>
              <small>Compass Group, 2026. Working prototype designed and built by me</small>
              <h3>SignatureLove USF: an app for recognition, feedback and shift operations</h3>
              <p>
                I asked HR, employees and students what they needed, then wrote the rules for who can see what. I built the prototype with AI coding tools and reviewed the database design and logic myself.
              </p>
              <ul>
                <li>It has 50 database tables and 44 pages, and 34 automated checks test the rules</li>
                <li>Spending your points never lowers your tier, and ratings of a leader stay hidden until 5 people have answered</li>
                <li>Each role sees only what it needs. I presented it to leadership with 13 slides and a 2-minute demo</li>
              </ul>
              <p className="tools">Next.js 15, React 19, TypeScript, PostgreSQL 17, Drizzle ORM, Zod</p>
              <Link className="go2" href="/projects/signaturelove-usf">
                Read the full case study
              </Link>
            </div>
          </article>

          {/* Project 2 of 6 */}
          <article className="case" id="p2" style={{ "--c": "#7d3f2c" } as React.CSSProperties}>
            <header>
              <span>Project 2 of 6</span>
              <em>Turnover business case</em>
            </header>
            <div className="fig">
              <ol className="steps">
                <li>
                  <b>Ask</b>
                  <span>Which shifts and roles are people leaving, and why?</span>
                </li>
                <li>
                  <b>Price</b>
                  <span>What does it cost to hire and train a replacement?</span>
                </li>
                <li>
                  <b>Propose</b>
                  <span>What could we try so fewer people leave?</span>
                </li>
                <li>
                  <b>Compare</b>
                  <span>Even in the low estimate, do the savings cover the pilot?</span>
                </li>
              </ol>
            </div>
            <div>
              <small>Compass Group, 2026. Business case for leadership</small>
              <h3>Worked out what hourly turnover costs, then pitched a pilot to lower it</h3>
              <p>
                When an hourly worker leaves, someone has to hire and train the next one. I worked out what that costs, designed retention and referral pilots around it, and presented the case to campus leadership.
              </p>
              <ul>
                <li>I priced it two ways: hiring costs alone, and hiring plus the first week of training</li>
                <li>I showed a low and a high estimate so leadership could see the range</li>
                <li>The figures belong to the company, so they aren&apos;t shown here</li>
              </ul>
              <p className="tools">Cost modeling, scenario analysis, pilot design, presenting to campus leadership</p>
            </div>
          </article>

          {/* Project 3 of 6 */}
          <article className="case" id="p3" style={{ "--c": "#25424f" } as React.CSSProperties}>
            <header>
              <span>Project 3 of 6</span>
              <em>Missed appointments</em>
            </header>
            <div className="fig">
              <b className="t">Modeled cost per 1,000 appointments</b>
              <div className="bar">
                <span>
                  No reminder calls <b>$28,381</b>
                </span>
                <i style={{ width: "100%" }} />
              </div>
              <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
                <span>
                  Calls guided by the model <b>$12,995</b>
                </span>
                <i style={{ width: "45.8%" }} />
              </div>
              <p className="n">
                USF class case with 22 dental offices. An unneeded call costs $15 and a missed appointment costs $105.
              </p>
            </div>
            <div>
              <small>USF, 2026. Team of four</small>
              <h3>Cut the modeled cost of missed appointments by 54%</h3>
              <p>
                The front desks can make about 300 reminder calls a day, so the question is who to call. We cleaned the data, tried nine models, and used the best one to pick the patients most likely to miss.
              </p>
              <ul>
                <li>It caught <b>60%</b> of no-shows and stayed inside the 300-call limit</li>
                <li>Logistic regression won, with a test ROC AUC of <b>0.81</b></li>
                <li>We reran it without age and insurance. The call list stayed about <b>99%</b> the same</li>
              </ul>
              <p className="tools">Python, Scikit-learn, XGBoost, cost-based cutoffs</p>
              <Link className="go2" href="/projects/healthcare-noshow-ml">
                Read the full case study
              </Link>
            </div>
          </article>

          {/* Project 4 of 6 */}
          <article className="case" id="p4" style={{ "--c": "#1f4833" } as React.CSSProperties}>
            <header>
              <span>Project 4 of 6</span>
              <em>Production early warning</em>
            </header>
            <div className="fig">
              <b className="t">Missed targets caught early, out of 68</b>
              <div>
                <p>
                  Our random forest: <b>49</b> (72.1% recall)
                </p>
                <div className="dots" aria-hidden="true">
                  {Array.from({ length: 68 }, (_, i) => (
                    <i key={i} className={i < 49 ? "on" : undefined} />
                  ))}
                </div>
              </div>
              <div>
                <p>
                  Logistic regression baseline: <b>21</b> (30.9% recall)
                </p>
                <div className="dots" aria-hidden="true">
                  {Array.from({ length: 68 }, (_, i) => (
                    <i key={i} className={i < 21 ? "on" : undefined} />
                  ))}
                </div>
              </div>
              <p className="n">
                Public factory data. The tradeoff: 65 false alarms, against 11 for the baseline.
              </p>
            </div>
            <div>
              <small>USF, 2026. Team of three</small>
              <h3>Caught more than twice as many missed production targets</h3>
              <p>
                We trained on earlier days and tested on later ones, the way a real factory would use it. We compared logistic regression, random forest and KNN.
              </p>
              <ul>
                <li>It caught <b>72%</b> of missed targets. The baseline caught <b>31%</b></li>
                <li>I led the fairness review. It caught <b>84.9%</b> of misses in Finishing but only <b>26.7%</b> in Sewing</li>
                <li>So I recommended a four-week trial where it runs in the background and supervisors decide</li>
              </ul>
              <p className="tools">Python, Scikit-learn, time-based testing, fairness review</p>
              <Link className="go2" href="/projects/garment-production-ml">
                Read the full case study
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Project 5: Aircraft part inspection */}
      <section id="inspect" className="band">
        <div className="in">
          <p className="tab" style={{ "--c": "#7d3f2c" } as React.CSSProperties}>
            <span>Project 5 of 6</span>
            Aircraft part inspection
          </p>
          <h2>You be the inspector</h2>
          <p className="lead">
            I led a five-person class team. We built a balanced logistic regression in Python that caught 68% of bad parts at the usual 50% cutoff. Lowering the cutoff to 20% caught 91%. The catch is that it stopped 272 good parts, up from 115. Now you pick the cutoff. There are 440 test parts, and 22 are bad:
          </p>
          <div className="insp">
            <div>
              <svg
                id="parts"
                viewBox="0 0 640 320"
                role="img"
                aria-label={`440 parts: ${22 - missedBad} bad parts caught, ${missedBad} missed, ${stoppedGood} good parts stopped`}
              >
                {Array.from({ length: 440 }, (_, i) => (
                  <circle
                    key={i}
                    cx={(i % 28) * 22.8 + 12}
                    cy={Math.floor(i / 28) * 19.8 + 11}
                    r={partDots.radii[i]}
                    fill={partDots.colors[i]}
                  />
                ))}
              </svg>
              <div className="key">
                <span>
                  <i style={{ background: "var(--polo)" }} />
                  Bad part, caught
                </span>
                <span>
                  <i style={{ background: "#ff5a4f" }} />
                  Bad part, missed
                </span>
                <span>
                  <i style={{ background: "var(--sky)" }} />
                  Good part, stopped
                </span>
                <span>
                  <i style={{ background: "#ffffff40" }} />
                  Good part, passed
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="cut">
                Flag a part when its score is over{" "}
                <output htmlFor="cut">{cutoffPct}%</output>
              </label>
              <input
                id="cut"
                type="range"
                min={0}
                max={5}
                step={1}
                value={cutIdx}
                aria-valuetext={`${cutoffPct}%`}
                onChange={(e) => setCutIdx(Number(e.target.value))}
              />
              <dl className="nums">
                <div>
                  <dt>bad parts missed</dt>
                  <dd>{missedBad}</dd>
                </div>
                <div>
                  <dt>good parts stopped</dt>
                  <dd>{stoppedGood}</dd>
                </div>
                <div>
                  <dt>cost of the mistakes</dt>
                  <dd>{formattedCost}</dd>
                </div>
              </dl>
              <p id="verdict" aria-live="polite">
                {verdict}
              </p>
            </div>
          </div>

          <div className="insp-facts">
            <div>
              <b>What went with defects</b>
              Machine age came first. Each extra 6 years or so (one standard deviation) multiplied the
              odds of a defect by 2.35. Earlier failures on the same shift came next, at 1.93 per
              standard deviation.
            </div>
            <div>
              <b>Who gets inspected</b>
              We split parts by score: high (0.30 and up), medium (0.10 to 0.30) and low (under 0.10). Every part still gets inspected. The score decides how closely.
            </div>
            <div>
              <b>The data</b>
              2,200 machining records, 108 of them defects (4.9%). The manufacturer is fictional. The case prices a missed defect at $250,000 and a false
              alarm at $55. The counts are real, but which dot is which part is not.
            </div>
          </div>
        </div>
      </section>

      {/* 5. Project 6: AI report audit */}
      <section id="catch" className="band">
        <div className="in two">
          <div>
            <p className="tab" style={{ "--c": "#25424f" } as React.CSSProperties}>
              <span>Project 6 of 6</span>
              AI report audit
            </p>
            <h2>Catch what the AI missed</h2>
            <p className="lead">
              An AI tool wrote a sales report from a file with bad data in it. I redid the regression in R and checked all 15 of its claims. 11 were wrong. Two of these rows broke the model. Tap them.
            </p>
            <p className="lead">
              <b>R, RStudio, regression diagnostics. Solo project, USF 2026.</b>
            </p>
            <p className="lead">
              My program encourages us to use AI, so a lot of the work is judging what it gives you.
              The hard part is making sure the numbers are right, so I check them by hand.
            </p>
            <p id="fit" aria-live="polite">
              {auditMsg.done ? (
                <>
                  {auditMsg.text} With both fixed, the model went from explaining about 1% of the
                  differences in sales to <b>64%</b>. Its typical error fell from about $25.2 million to about $75,000.
                </>
              ) : (
                auditMsg.text
              )}
            </p>
            <Link className="go2" href="/projects/ai-regression-audit-r">
              Read the full case study
            </Link>
          </div>
          <div>
            <div className="row h">
              <span>Sales rep</span>
              <span>Years here</span>
              <span>Sales</span>
              <span>Status</span>
            </div>
            <div id="rows">
              {AUDIT_ROWS.map((r, i) => {
                const state = clickedRows[i];
                const cls = state ? `row ${state}` : "row";
                return (
                  <button
                    key={r[0]}
                    type="button"
                    className={cls}
                    aria-pressed={Boolean(state)}
                    onClick={() => handleAuditClick(i)}
                  >
                    <span>{r[0]}</span>
                    <span>{r[1]}</span>
                    <span>{r[2]}</span>
                    <span className="row-tag">
                      {state === "hit" ? "Error found" : state === "no" ? "OK" : ""}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="fine">
              The 70 years and the $660M are real errors from the assignment data. I made up the other rows for this demo.
            </p>
          </div>
        </div>
      </section>

      {/* 6. More Deep Case Studies (Rich Full-Width Cut-Paper Grid) */}
      <section id="more-work" className="band" style={{ background: "#fbf4e6" }}>
        <div className="in">
          <h2>More projects in SQL, Tableau and risk</h2>
          <p className="lead">
            More work from USF classes and the Global Career Accelerator program.
          </p>
          <div className="study-grid">
            {MORE_STUDIES.map((s) => (
              <Link
                key={s.slug}
                href={`/projects/${s.slug}`}
                className="study-card"
                style={{ "--c": s.color } as React.CSSProperties}
              >
                <span className="study-meta">{s.meta}</span>
                <h3>{s.title}</h3>
                <div className="study-stat">{s.stat}</div>
                <p>{s.summary}</p>
                <div className="study-foot">
                  <span>{s.tools}</span>
                  <span>Read case study &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Experience, Education, Honors, Certifications & Languages */}
      <section id="about" className="band">
        <div className="in">
          <div className="me">
            <svg
              id="river"
              viewBox="0 0 600 720"
              role="img"
              aria-label="Paper-cut drawing of a mountain river with pines, stones and a small bridge"
              dangerouslySetInnerHTML={{ __html: SCENES.riverInner }}
            />
            <div>
              <h2>Experience and education</h2>
              <p>
                I&apos;m from Kashmir, I live in Tampa, and I can move anywhere in the US.
              </p>
              <ul className="job">
                {JOBS.map(([dates, role, summary]) => (
                  <li key={role}>
                    <span>{dates}</span>
                    <span>
                      <b>{role}</b>
                      {summary}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="cred-grid">
                <div className="cred-box">
                  <h3>Education and honors</h3>
                  <p>
                    <b>University of South Florida, Muma College of Business</b>
                  </p>
                  <p>B.S. in Artificial Intelligence &amp; Business Analytics (STEM), May 2027</p>
                  <p>
                    <b>3.97 / 4.00 GPA</b> | 6x Dean&apos;s List (5 Consecutive 4.00 Semesters) |
                    Green &amp; Gold Directors Award
                  </p>
                </div>
                <div className="cred-box">
                  <h3>Certifications, clubs and languages</h3>
                  <p>
                    <b>Certifications:</b> USF Citizen Data Science (Tableau), Global Career
                    Accelerator (Querying Data SQL, Python &amp; Data, AI Professional Skills)
                  </p>
                  <p>
                    <b>Organizations:</b> Association of Information Systems (AIS), Gamma Iota Sigma
                  </p>
                  <p>
                    <b>Languages:</b> English, Hindi, Urdu, Kashmiri
                  </p>
                </div>
              </div>

              <CredentialBadges />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
