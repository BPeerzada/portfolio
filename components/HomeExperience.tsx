"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HOME, RIDGE, SCENES, TAMPA, buildShoreMarkup } from "@/lib/artwork";
import { SiteFooter } from "@/components/SiteFooter";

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
    meta: "USF Database & BI Project (Synthetic Data)",
    title: "Sunrise General Hospital Analytics",
    stat: "7-table PostgreSQL ERD + 20,000 generated rows + live Tableau",
    summary:
      "Modeled 7 normalized tables with strict SQL check constraints, wrote a Python data generator, and published an interactive Tableau dashboard across 6 hospital departments.",
    tools: "PostgreSQL, Python, Tableau",
  },
  {
    slug: "intel-sustainability-sql",
    color: "#25424f",
    meta: "Global Career Accelerator SQL Project (Simulated Data)",
    title: "Intel Device Reuse Sustainability",
    stat: "601,740 simulated records | >6-yr devices save ~2.5x energy",
    summary:
      "Joined inventory and impact tables via CTEs and regional window functions, quantifying 15.49M kWh/yr and 6,768.42 t CO2/yr in illustrative savings with Asia ~2.4x Europe.",
    tools: "SQL, PostgreSQL",
  },
  {
    slug: "capital-bikeshare-analytics",
    color: "#1f4833",
    meta: "Global Career Accelerator Python Milestone",
    title: "Capital Bikeshare Fleet Operations",
    stat: "862,444 rides across 771 stations | 10.0 min median vs 18.28 mean",
    summary:
      "Preserved 15% dockless e-bike null IDs, mapped 5 PM (93,224) and 8 AM (53,780) commute surges, and flagged the bottom 20 stations (0.0118% volume) for rebalancing.",
    tools: "Python, Pandas, Plotly",
  },
  {
    slug: "recording-academy-split",
    color: "#7d3f2c",
    meta: "Global Career Accelerator Python Case Study",
    title: "Recording Academy Website Split",
    stat: "1,857 daily rows (2017-2023) | 1.39M Show Night peak (43x avg)",
    summary:
      "Evaluated the Feb 2022 domain split (recordingacademy.com bounce 41.58% to 33.67%) and caught an AI memo draft leaving out grammy.com's visit-time drop (102.85s to 82.99s).",
    tools: "Python, Pandas, Plotly",
  },
  {
    slug: "claims-fraud-credit-risk",
    color: "#7d3f2c",
    meta: "USF Machine Learning & GCA SQL",
    title: "Claims Fraud, Credit Risk & Venture SQL",
    stat: "506/699 fraud cases caught | 29 -> 8 loan defaults | 27,000+ startups",
    summary:
      "Tuned XGBoost on 10,000 P&C claims (84.6% test accuracy, F1 0.767), shifted loan cutoff to p=0.29 under 5:1 costs, and screened 27,000+ Crunchbase records (7.01% vs 7.9%).",
    tools: "Python, XGBoost, PostgreSQL",
  },
  {
    slug: "operations-lp-forecasting",
    color: "#3d6470",
    meta: "USF Quantitative Operations & Forecasting",
    title: "Staffing LP & Seasonal Forecasting",
    stat: "-13.4% modeled daily wages ($813/day) | RMSE cut 75.5%",
    summary:
      "Built 24/7 shift staffing, 6-week production ($1.11M min cost), and product-mix ($136,880 profit) linear programs in Excel Solver alongside R seasonal decomposition (R² 0.486 to 0.943).",
    tools: "Excel Solver, R",
  },
];

const JOBS: [string, string, string][] = [
  [
    "Jan 2026 to now",
    "Student Success Intern (Co-Op), Compass Group USA",
    "Promoted twice in 9 months (Student Associate to Student Lead to Co-Op) within the USF campus dining division, Chartwells. Build internal software prototypes (SignatureLove USF), retention and referral business cases, multilingual HR/payroll AI rollout guides (English, Spanish, Haitian Creole, Brazilian Portuguese), Form I-9 compliance reviews, and vendor ROI comparisons. Selected for the national LAUNCH 2026 student leadership panel.",
  ],
  [
    "Apr to Sep 2026",
    "Student Housing Services Clerk, USF Housing & Residential Education",
    "Managed daily front-desk operations, key control, and package workflows across 1,000+ resident records in StarRez, KeyTrak, and Qualtrics under FERPA privacy rules.",
  ],
  [
    "Sep 2025 to May 2026",
    "Peer Tutor (Analytics, Statistics & Accounting), Knack at USF Muma",
    "Coached roughly 20 undergraduates per semester in Excel, Tableau, Python, R, Business Statistics, and Financial & Managerial Accounting.",
  ],
  [
    "Summer 2024",
    "IT Support Assistant, Acme Solutions (Remote)",
    "Resolved 200+ school CRM and technical support tickets, built Excel tracking dashboards, and wrote troubleshooting guides.",
  ],
  [
    "Dec 2022 to Jan 2023",
    "Event Coordinator, Genius Career Consultancy",
    "Coordinated a 24-day inter-school tournament with 200+ participants across 17 schools, managing participant eligibility checks and scheduling.",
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
              I find where operations lose time and money, audit the data, and build the model or
              tool that helps. Data, business, and applied AI analyst working in SQL, Python, R,
              and Tableau.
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
              Join messy tables, catch data defects before modeling, and explain the tradeoff in
              plain English.
            </p>
            <b>SQL (PostgreSQL), Excel (Solver LP/IP, Scenario Modeling), Tableau (Certified), Power BI (basic)</b>
          </div>
          <div>
            <h2>Predict</h2>
            <p>
              Build leak-free classification and forecasting models, then tune thresholds by what
              each mistake actually costs.
            </p>
            <b>Python (Pandas, Scikit-learn, XGBoost, Plotly), R (RStudio, Diagnostics, Time Series)</b>
          </div>
          <div>
            <h2>Build</h2>
            <p>
              Turn analytical rules into reliable internal tools with strict validation, role
              boundaries, and automated checks.
            </p>
            <b>TypeScript, React 19, Next.js 15, PostgreSQL, Drizzle ORM, REST APIs, Zod, Docker, Git</b>
          </div>
        </div>
      </section>

      {/* 3. Selected Work (6 Flagship Projects) */}
      <section id="work" className="band">
        <div className="in">
          <h2>Selected work</h2>
          <p className="lead">
            Six flagship projects spanning internal operations software, cost-sensitive machine
            learning, fairness auditing, and statistical verification, followed by six deeper SQL,
            BI, risk, and optimization case studies.
          </p>
          <div className="idx">
            <a href="#p1">
              <b>1</b>Recognition and feedback app
            </a>
            <a href="#p2">
              <b>2</b>Turnover business case
            </a>
            <a href="#p3">
              <b>3</b>Missed appointments (0.8099 AUC)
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
                      <b>Locked.</b> {responses} of 5 responses in. Nobody can see scores yet, so
                      nobody can guess who said what.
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
                Interactive privacy-lock demo built for this page with sample scores only.
              </p>
            </div>
            <div>
              <small>Compass Group, 2026. Working prototype designed and built by me</small>
              <h3>SignatureLove USF: internal recognition, feedback and shift operations</h3>
              <p>
                Gathered requirements from HR, employees, and students, designed the privacy and
                access rules, and built a working full-stack prototype using AI-assisted coding
                workflows paired with manual schema and logic review.
              </p>
              <ul>
                <li>50 relational tables, 53 REST APIs, 44 App Router pages, and 34 automated QA checks</li>
                <li>Separates non-spendable tier standing from spendable wallet points; locks upward ratings until 5 responses arrive</li>
                <li>Role-based access with immutable audit logging; delivered with a 13-slide leadership briefing and 2-minute demo</li>
              </ul>
              <p className="tools">Next.js 15, React 19, TypeScript, PostgreSQL 17, Drizzle ORM, Zod</p>
              <Link className="go2" href="/projects/signaturelove-usf">
                Read the full architecture case study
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
                  <span>Where and why are hourly staff leaving across shifts and roles?</span>
                </li>
                <li>
                  <b>Price</b>
                  <span>What does it really cost to recruit, onboard, and train a replacement?</span>
                </li>
                <li>
                  <b>Propose</b>
                  <span>What targeted retention and referral pilots can lower replacement volume?</span>
                </li>
                <li>
                  <b>Compare</b>
                  <span>Does conservative scenario savings justify the pilot budget?</span>
                </li>
              </ol>
            </div>
            <div>
              <small>Compass Group, 2026. Operations strategy business case</small>
              <h3>Put a structured price on hourly turnover, then pitched a pilot to lower it</h3>
              <p>
                Turnover is easy to feel on the floor and hard to price in a leadership deck. I
                built the replacement-cost framework, designed retention and referral pilot options
                around it, and presented the business case to campus leadership.
              </p>
              <ul>
                <li>Separated direct hiring costs from full hiring plus first-week training costs</li>
                <li>Presented low and high sensitivity scenarios so the pitch never leaned on a single point estimate</li>
                <li>Internal company figures and budgets are kept strictly private</li>
              </ul>
              <p className="tools">Cost modeling, scenario analysis, pilot design, executive pitch</p>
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
                USF class case with 22-clinic dataset under 7:1 asymmetric costs ($15 call vs. $105 miss).
              </p>
            </div>
            <div>
              <small>USF, 2026. Team of four</small>
              <h3>Cut the modeled cost of missed appointments by 54%</h3>
              <p>
                Clinics can only make 300 reminder calls a day. We fixed five upstream data defects,
                removed 28 duplicate training rows (3,030 to 3,002), benchmarked nine models, and
                ranked patients by expected no-show cost.
              </p>
              <ul>
                <li>Caught <b>60%</b> of no-shows inside the 300-call daily limit</li>
                <li><b>0.8099</b> held-out test ROC AUC, best of nine models tested</li>
                <li>Protected-attribute ablation left out age and insurance with <b>~99%</b> call-list overlap</li>
              </ul>
              <p className="tools">Python, Scikit-learn, XGBoost, cost-sensitive thresholding</p>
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
                  Our tuned Random Forest: <b>49</b> (72.1% recall)
                </p>
                <div className="dots" aria-hidden="true">
                  {Array.from({ length: 68 }, (_, i) => (
                    <i key={i} className={i < 49 ? "on" : undefined} />
                  ))}
                </div>
              </div>
              <div>
                <p>
                  Logistic Regression baseline: <b>21</b> (30.9% recall)
                </p>
                <div className="dots" aria-hidden="true">
                  {Array.from({ length: 68 }, (_, i) => (
                    <i key={i} className={i < 21 ? "on" : undefined} />
                  ))}
                </div>
              </div>
              <p className="n">
                1,197 factory team-days. Tradeoff: 65 false alarms against 11 for the baseline.
              </p>
            </div>
            <div>
              <small>USF, 2026. Team of three</small>
              <h3>Caught more than twice as many missed production targets</h3>
              <p>
                Trained strictly on past days (943 train) and tested on future chronological days
                (254 test, 26.9% miss rate) comparing Logistic Regression, Random Forest, and KNN
                with zero time leakage.
              </p>
              <ul>
                <li>Lifted recall <b>+41.2 pp</b> (31% to 72%, F1 0.5385) with 5,000 paired bootstrap CI (-0.0288 to +0.2776)</li>
                <li>Owned the fairness audit exposing Finishing (<b>84.9%</b>) vs. Sewing (<b>26.7%</b>) recall disparity</li>
                <li>Scoped a four-week shadow-mode pilot with supervisor overrides before operational rollout</li>
              </ul>
              <p className="tools">Python, Scikit-learn, expanding-window validation, fairness auditing</p>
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
            I led a five-person USF team across 2,200 historical machining runs (4.9% defect rate,
            108 defects) and tuned an interpretable logistic router in Python to catch 91% of bad
            parts, up from 68%. Now it is your call on the 440-part test set (22 bad):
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
                Flag a part when its risk is over{" "}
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
              <b>2.35x & 1.93x odds ratios</b>
              Machine age (2.35x) and prior shift failures (1.93x) drove defect risk in our balanced
              logistic regression.
            </div>
            <div>
              <b>3-tier human inspection routing</b>
              Scoped high (&gt;=0.30), medium (0.10 to 0.30), and low (&lt;0.10) lanes so human
              inspectors stay in control.
            </div>
            <div>
              <b>Class case assumptions</b>
              Fictional manufacturer; priced a missed defect at $250,000 and a false alarm at $55.
              Which dots light up is illustrative.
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
              An AI wrote a confident sales report on bad data across 700 raw records (685 working).
              I rebuilt the regression in R using VIF, Breusch-Pagan, and Cook&apos;s distance,
              audited 15 claims, and proved 11 were wrong. Two of these rows broke the model. Tap
              them.
            </p>
            <p className="lead">
              <b>R, RStudio, regression diagnostics. Solo project, USF 2026.</b>
            </p>
            <p id="fit" aria-live="polite">
              {auditMsg.done ? (
                <>
                  {auditMsg.text} With both fixed, the model went from explaining about 1% of the
                  differences in sales to <b>64%</b> (R&sup2; 0.009 to 0.6415; residual SE dropped
                  from $25,210k to $75.05k).
                </>
              ) : (
                auditMsg.text
              )}
            </p>
            <Link className="go2" href="/projects/ai-regression-audit-r">
              Read the full statistical audit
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
              The two errors (70-year tenure and $660M unit typo) are real from the assignment
              dataset. The other rows are samples made for this interactive check.
            </p>
          </div>
        </div>
      </section>

      {/* 6. More Deep Case Studies (Rich Full-Width Cut-Paper Grid) */}
      <section id="more-work" className="band" style={{ background: "#fbf4e6" }}>
        <div className="in">
          <h2>More analytics, SQL and risk case studies</h2>
          <p className="lead">
            Six additional verified USF coursework and Global Career Accelerator projects covering
            PostgreSQL databases, Tableau BI, fleet operations, digital analytics, fraud triage, and
            linear programming.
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
              <h2>Experience &amp; Credentials</h2>
              <p>
                I&apos;m from Kashmir, based in Tampa, and open to relocating anywhere in the US.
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
                  <h3>Education &amp; Honors</h3>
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
                  <h3>Certifications, Campus &amp; Languages</h3>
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
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
