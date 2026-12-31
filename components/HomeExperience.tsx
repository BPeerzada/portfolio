"use client";

import { BASE } from "@/lib/base";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HOME, RIDGE, SCENES, TAMPA, buildShoreMarkup } from "@/lib/artwork";
import { SiteFooter } from "@/components/SiteFooter";
import { CredentialBadges } from "@/components/CredentialBadges";
import { StudyGrid } from "@/components/StudyGrid";
import { HOME_STUDIES } from "@/lib/studies";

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

// A list of strings shows as bullets. Older jobs are on the About page.
const JOBS: [string, string, string | string[]][] = [
  [
    "Jan 2026 to now",
    "Student Success Intern (Co-Op), Compass Group USA",
    [
      "Promoted twice in nine months, from Student Associate to Student Lead and then to the Co-Op.",
      "Estimated what it costs to replace an hourly worker, designed retention and referral pilots around that number, and presented the case to campus leadership.",
      "Designed and built the SignatureLove USF prototype, and made rollout guides for an HR and payroll AI assistant in four languages.",
    ],
  ],
  [
    "Apr to Sep 2026",
    "Student Housing Services Clerk, USF Housing & Residential Education",
    "Ran the front desk, keys and packages for 1,000+ residents in StarRez, KeyTrak and Qualtrics, following FERPA privacy rules.",
  ],
  [
    "Sep 2025 to May 2026",
    "Peer Tutor (Analytics, Statistics & Accounting), Knack at USF Muma",
    "Tutored about 20 students a semester in Excel, Tableau, Python, R, business statistics, and financial and managerial accounting.",
  ],
  [
    "Summer 2024",
    "IT Support Assistant, Acme Solutions (Remote)",
    "Resolved 200+ CRM and tech support tickets for schools, built Excel dashboards to track them, and wrote troubleshooting guides.",
  ],
];

// Real results from the class case. Calls are per 1,000 appointments.
const CALL_PLANS = [
  { name: "Call nobody", calls: "0 calls", cost: 28381, note: "This is what the missed appointments cost when nobody gets a reminder." },
  { name: "Call 300 at random", calls: "300 calls", cost: 23150, note: "It helps a little, but many of the calls go to people who were coming anyway." },
  { name: "Call who the model picks", calls: "281 calls", cost: 12995, note: "This is the plan we chose. It catches 60% of the no-shows and stays under the 300-call limit." },
  { name: "Call everyone", calls: "1,000 calls", cost: 10946, note: "It looks cheapest on paper, but the front desks can only make about 300 calls a day." },
];

// Every tool here links to a project that used it.
const TOOLS: [string, [string, string][]][] = [
  ["SQL (PostgreSQL)", [["Joined 601,740 simulated device records", "/projects/intel-sustainability-sql"], ["Designed a seven-table hospital database", "/projects/sunrise-hospital"]]],
  ["Python", [["Compared nine models for missed appointments", "/projects/healthcare-noshow-ml"], ["Found the busiest hours in 862,444 bike rides", "/projects/capital-bikeshare-analytics"]]],
  ["R", [["Checked 15 claims in an AI-written report", "/projects/ai-regression-audit-r"], ["Cut a seasonal forecast's error by 76%", "/projects/operations-lp-forecasting"]]],
  ["Excel and Solver", [["Priced 10 snack products for 3.1% more modeled profit", "/projects/cpg-pricing-pnl-model"], ["Planned shifts with 13.4% lower modeled wages", "/projects/operations-lp-forecasting"]]],
  ["Tableau", [["Built a dashboard for six hospital departments", "/projects/sunrise-hospital"]]],
  ["TypeScript", [["Built a staff app with 34 automated checks", "/projects/signaturelove-usf"]]],
];

const RESULTS: [string, string, string][] = [
  ["54%", "lower modeled cost of missed appointments", "p1"],
  ["91%", "of bad aircraft parts caught, up from 68%", "inspect"],
  ["11 of 15", "claims in an AI report found wrong", "catch"],
  ["34", "automated checks on a staff app, built solo", "p4"],
];

function goTo(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

// Every project opens the same way: the question, then the answer.
function Question({ n, label, ask, children }: { n: number; label: string; ask: string; children: React.ReactNode }) {
  return (
    <header className="q">
      <p className="q-n">
        <b>{n} of 4</b> {label}
      </p>
      <h2>{ask}</h2>
      <p className="q-a">{children}</p>
    </header>
  );
}

// Then the same four rows, so projects are easy to compare.
function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="q-rows">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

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
  const [plan, setPlan] = useState(2);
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
        ? "This is the cheapest of the six settings. It stops 272 good parts, but that still costs far less than missing more bad ones."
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
              Burhan U&nbsp;Din Peerzada
            </h1>
            <p>
              AI and business analytics senior at USF with a 3.97 GPA, looking for data, business and operations
              analyst roles from June 2027.<span className="wide-only"> Works in SQL, Python, R, Excel and Tableau.</span>
            </p>
            <div className="acts">
              <a className="btn go" href={`${BASE}/resume.pdf`} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
              <a className="btn" href="#work" onClick={(e) => goTo(e, "work")}>
                See the work
              </a>
              <a className="btn wide-only" href="mailto:peerzadabshah@gmail.com">
                Email
              </a>
            </div>
            <ul className="res4" aria-label="Results from four projects">
              {RESULTS.map(([num, text, id]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => goTo(e, id)}>
                    <b>{num}</b>
                    <span>{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="say" ref={say1Ref} style={{ opacity: 0, pointerEvents: "none" }}>
            <h2>The ridge at home became a line on a chart.</h2>
            <p>
              These are real results from a class project: the false alarms on 440 aircraft parts as the
              cutoff for flagging a defect goes up. You can move that cutoff yourself further down.
            </p>
          </div>

          <div className="say" ref={say2Ref} style={{ opacity: 0, pointerEvents: "none" }}>
            <h2>Now it runs along the towers in Tampa.</h2>
            <p>
              Home is Kashmir. Now it&apos;s analytics at USF Muma, and operations work at Compass Group with
              two promotions in the first year.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Four main projects. Each one: question, answer, something to try, four rows. */}
      <section id="work" className="band">
        <div className="in">
          <h2 className="work-h">Four questions, answered</h2>
          <article id="p1" className="q-first">
            <Question n={1} label="USF class case, 2026. Team of four" ask="Which patients should get a reminder call?">
              The ones most likely to miss. Calling them cuts the modeled cost of missed appointments by <b>54%</b>.
            </Question>
            <div className="q-grid">
              <div className="plans">
                <p className="try">Pick a plan to see what 1,000 appointments would cost.</p>
                {CALL_PLANS.map((c, i) => (
                  <button key={c.name} type="button" aria-pressed={plan === i} onClick={() => setPlan(i)}>
                    <span>
                      {c.name} <small>{c.calls}</small>
                    </span>
                    <b>${c.cost.toLocaleString("en-US")}</b>
                    <i className={i === 3 ? "over" : undefined} style={{ width: `${(c.cost / 28381) * 100}%` }} />
                  </button>
                ))}
                <p className="plan-note" aria-live="polite">
                  {CALL_PLANS[plan].note}
                </p>
              </div>
              <div>
                <Rows
                  rows={[
                    ["Problem", "A missed appointment costs $105 and an unneeded call costs $15, but the front desks can only make about 300 calls a day."],
                    ["Method", "Cleaned data from 22 dental offices and compared nine models. Logistic regression did best, with a test ROC AUC of 0.81."],
                    ["Check", "Ran it again without age and insurance. The call list stayed about 99% the same."],
                    ["Recommendation", "Call the patients the model ranks highest, about 281 for every 1,000 appointments."],
                  ]}
                />
                <p className="q-tools">Python, Scikit-learn, XGBoost</p>
                <Link className="go2" href="/projects/healthcare-noshow-ml">
                  Read the missed appointments case study
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="inspect" className="band">
        <div className="in">
          <Question n={2} label="USF class case, 2026. Led a team of five" ask="How cautious should an aircraft part inspection be?">
            More cautious than the usual setting. Dropping the cutoff from 50% to 20% caught <b>91%</b> of bad parts, up from 68%.
          </Question>
          <p className="try">Move the slider and find the cheapest setting. 22 of these 440 parts are bad.</p>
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

          <Rows
            rows={[
              ["Problem", "The case prices a missed defect at $250,000 and a false alarm at $55, so the two mistakes can't count the same."],
              ["Method", "Trained a balanced logistic regression on machining records from a fictional manufacturer. Of 2,200 parts, 108 were defects."],
              ["Check", "Tested on 440 parts the model had never seen. Machine age was the strongest sign of a defect."],
              ["Recommendation", "Inspect every part, and let the score decide how closely. The riskiest parts get the closest look."],
            ]}
          />
          <p className="q-tools">Python, Scikit-learn. The counts are real, but which dot is which part is not.</p>
        </div>
      </section>

      <section id="catch" className="band">
        <div className="in">
          <Question n={3} label="USF solo project, 2026" ask="Can you trust a sales report written by AI?">
            Not this one. <b>11 of its 15</b> claims were wrong, and two bad rows had broken its model.
          </Question>
          <div className="q-grid">
            <div>
              <p className="try">Two of these rows broke the model. Tap the ones that look wrong.</p>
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
              <p id="fit" aria-live="polite">
                {auditMsg.done ? (
                  <>
                    {auditMsg.text} With both fixed, the model went from explaining about 1% of the
                    differences in sales to <b>64%</b>.
                  </>
                ) : (
                  auditMsg.text
                )}
              </p>
              <p className="fine">
                The 70 years and the $660M are real errors from the assignment data. The other rows are made up for this demo.
              </p>
            </div>
            <div>
              <Rows
                rows={[
                  ["Problem", "The report read well, but it was written from a file with bad data in it, and nothing in it said so."],
                  ["Method", "Redid the regression in R on 685 sales rep records and checked every claim by hand."],
                  ["Check", "Ran the same tests after the fix, to make sure no single row was still controlling the result."],
                  ["Recommendation", "Fix the two rows and rerun the model before anyone uses the report. Only four claims held up."],
                ]}
              />
              <p className="q-tools">R, RStudio, Cook&apos;s distance, VIF, Breusch-Pagan</p>
              <Link className="go2" href="/projects/ai-regression-audit-r">
                Read the AI report case study
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="p4" className="band">
        <div className="in">
          <Question n={4} label="Compass Group, 2026. Working prototype, built solo" ask="How do you get honest feedback about a manager?">
            Keep every score hidden until <b>five people</b> have answered, so it&apos;s hard to tell who said what.
          </Question>
          <div className="q-grid">
            <div>
              <p className="try">Add responses until the scores unlock.</p>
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
              <p className="fine">A small demo made for this page, with made-up scores.</p>
            </div>
            <div>
              <Rows
                rows={[
                  ["Problem", "Recognition, feedback and shift issues can get lost when they live on paper forms and in scattered messages."],
                  ["Method", "Talked with HR, employees and students, wrote the privacy rules, then built SignatureLove USF with AI coding tools."],
                  ["Check", "34 automated checks test the rules, the five-response lock, and what each role can see."],
                  ["Recommendation", "Start with a pilot. Presented to leadership with 13 slides and a two-minute demo on sample data."],
                ]}
              />
              <p className="q-tools">Next.js, TypeScript, PostgreSQL. 50 database tables, 44 pages</p>
              <Link className="go2" href="/projects/signaturelove-usf">
                Read the SignatureLove case study
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tools, each tied to real work */}
      <section id="tools" className="band">
        <div className="in">
          <h2>Tools, and where they were used</h2>
          <dl className="tool-list">
            {TOOLS.map(([tool, uses]) => (
              <div key={tool}>
                <dt>{tool}</dt>
                <dd>
                  {uses.map(([text, href]) => (
                    <Link key={text} href={href}>
                      {text}
                    </Link>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="fine">Also: Power BI (basic), Pandas, Plotly, Git, REST APIs and Qualtrics.</p>
        </div>
      </section>

      {/* 6. Experience, Education, Honors, Certifications & Languages */}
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
                From Kashmir, living in Tampa, and open to moving anywhere in the US.
              </p>
              <ul className="job">
                {JOBS.map(([dates, role, summary]) => (
                  <li key={role}>
                    <span>{dates}</span>
                    <span>
                      <b>{role}</b>
                      {Array.isArray(summary) ? (
                        <ul className="job-points">
                          {summary.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        summary
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <Link className="go2" href="/about">
                See full background
              </Link>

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
                    <b>Certifications:</b> USF Citizen Data Science (Tableau)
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

      {/* 7. More projects. Cards live in lib/studies.ts */}
      <section id="more-work" className="band" style={{ background: "#fbf4e6" }}>
        <div className="in">
          <h2>More projects</h2>
          <p className="lead">
            From USF classes and the Global Career Accelerator program.
          </p>
          <StudyGrid studies={HOME_STUDIES} />
          <p style={{ marginTop: 32 }}>
            <Link className="btn go" href="/all-projects">
              See all projects
            </Link>
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
