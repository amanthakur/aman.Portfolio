/* The building blocks shared by chat answers and the full page. */
import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent, type ReactNode } from "react";
import {
  AI_RULES, AI_TOOLS, CONFIG, EDUCATION, HOBBIES, HOW_I_WORK, INDUSTRIES, ORGS, PROJECTS, ROLES, SKILLS, TOOLS, WHAT_I_DO, WORKSHOP_GAINS
} from "../data/content";
import { Icon, type IconName } from "../lib/icons";
import { brain, brainSpot, type BrainApi } from "../lib/brain";
import { palette } from "../lib/field";
import { calm } from "../lib/motion";
import { useApp } from "../state";
import { ContactBtn, Decode, DotField, Pic } from "./ui";

/* ---------- Hero ---------- */
export function Hero({ level = 1 }: { level?: 1 | 2 }) {
  const { ready, go, contact } = useApp();
  const H = level === 1 ? "h1" : "h2";
  return (
    <div className="hero">
      <div>
        <p className="hi"><Pic k="avatar" /><span><b>Namaste, I’m Aman</b><span>Principal UX engineer at OneCounsel</span></span></p>
        <H className="headline">
          <span className="sr-only">I design AI products that show their work.</span>
          <Decode text="I design AI products|that show their work." run={ready} />
        </H>
        <p className="lede">For more than 11 years I’ve turned dense security, health care and enterprise workflows into products people can learn and trust. Now I do the same for AI.</p>
        <div className="row">
          <button type="button" className="btn primary" data-ask="work" onClick={() => go("work")}><Icon name="work" />See my work</button>
          <button type="button" className="btn ghost" onClick={() => contact("Hello from your portfolio")}><Icon name="mail" />Write to me</button>
        </div>
      </div>
      <div className="field-wrap">
        <DotField shape="letter" tone="brand" run={ready} label="Scattered dots gather into a lowercase letter a." />
        <span className="note field-note" aria-hidden="true">noise → signal</span>
      </div>
    </div>
  );
}

/* ---------- Work tiles ---------- */
function TileArt({ id }: { id: string }) {
  if (id === "qclear") return <div className="art art-qc">{["qc_start", "qc_home", "qc_verify"].map(k => <div className="phone" key={k}><Pic k={k} /></div>)}</div>;
  return <div className="art"><div className="win"><Pic k={id === "watchout" ? "wo_dash" : "tm_dash"} /></div></div>;
}

export function Tiles({ level = 3, only }: { level?: 2 | 3; only?: string }) {
  const { openCase } = useApp();
  const H = level === 2 ? "h2" : "h3";
  const list = only ? PROJECTS.filter(p => p.id === only) : PROJECTS;
  return (
    <div className="tiles">
      {list.map((p, i) => (
        <article className={`tile ${p.theme}${i === 0 || only ? " wide" : ""}`} key={p.id}>
          <div className="txt">
            <div className="kind"><Icon name={p.kind[0]} />{p.kind[1]}</div>
            <H>{p.name}</H>
            <p>{p.blurb}</p>
            <button type="button" className="tile-open" data-case={p.id} onClick={e => openCase(p.id, e.currentTarget)}>
              Open case study<span className="sr-only">: {p.name}</span><span aria-hidden="true"><Icon name="out" /></span>
            </button>
          </div>
          <TileArt id={p.id} />
        </article>
      ))}
    </div>
  );
}

export const Industries = () => (
  <ul className="industries">{INDUSTRIES.map(([i, t]) => <li key={t}><Icon name={i} />{t}</li>)}</ul>
);

export const WhatIDo = () => (
  <div className="trio">{WHAT_I_DO.map(([c, ic, t, d]) => <div className={c} key={t}><span className="badge"><Icon name={ic} /></span><h3>{t}</h3><p className="small">{d}</p></div>)}</div>
);

/* ---------- About ---------- */
/* How I design with AI: one panel per rule. Each panel shows the rule as a small piece of interface.
   The drawings are decorative; the heading and sentence in each panel carry the words. */
const MOCKS: Record<string, ReactNode> = {
  source: (
    <div className="ai-win">
      <div className="ai-win-bar"><span className="ai-win-mark"><Icon name="spark" /></span><b>Contract assistant</b><span className="ai-win-meta">Northwind MSA</span></div>
      <p className="ai-win-ans">It renews on <b>12&nbsp;March</b><sup>1</sup>. Send notice by <b>11&nbsp;January</b><sup>2</sup>.</p>
      <div className="ai-cite">
        <div className="ai-cite-head"><Icon name="doc" /><b>Clause 9.2, Renewal</b><span className="ai-win-meta">Page 14</span></div>
        <p>“This agreement <mark>renews automatically on 12 March</mark> each year unless either party…”</p>
      </div>
      <div className="ai-win-foot"><span className="ai-chip-sm">2 sources</span><span className="ai-link-sm">Open document</span></div>
    </div>
  ),
  confidence: (
    <div className="ai-win">
      <div className="ai-win-bar"><span className="ai-win-mark"><Icon name="check" /></span><b>Answer check</b><span className="ai-pill-amber">Medium confidence</span></div>
      <div className="ai-meter"><i className="on" /><i className="on" /><i /></div>
      <p className="ai-win-meta ai-meter-note">2 of 3 checks passed</p>
      <div className="ai-warn"><Icon name="alert" /><span>Clause 14.1 can be read two ways. Worth a look before you act.</span></div>
      <div className="ai-mseg"><span>Use the answer</span><span className="on">Check it myself</span></div>
    </div>
  ),
  approve: (
    <div className="ai-win">
      <div className="ai-win-bar"><span className="ai-win-mark"><Icon name="pen" /></span><b>Termination notice</b><span className="ai-win-meta">Draft</span></div>
      <div className="ai-togs">
        <div className="ai-tog-row"><span>Ask me before sending</span><i className="ai-tog on" /></div>
        <div className="ai-tog-row"><span>Keep a version to undo</span><i className="ai-tog on" /></div>
        <div className="ai-tog-row"><span>Send without review</span><i className="ai-tog" /></div>
      </div>
      <div className="ai-win-foot"><span className="ai-win-meta">Undo for 30 days</span><span className="ai-wbtns"><span className="ai-wbtn">Not now</span><span className="ai-wbtn on">Review draft</span></span></div>
    </div>
  ),
  prompts: (
    <ul className="ai-glass">
      <li><span className="ai-gl-ic"><Icon name="doc" /></span>Summarise this contract<Icon name="right" /></li>
      <li><span className="ai-gl-ic"><Icon name="clock" /></span>What else renews this quarter?<Icon name="right" /></li>
      <li><span className="ai-gl-ic"><Icon name="layers" /></span>Compare with last year’s terms<Icon name="right" /></li>
      <li className="ai-limit"><span className="ai-gl-ic"><Icon name="lock" /></span>Can’t give legal advice</li>
    </ul>
  )
};

function AiShowcase() {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: .2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ul className={seen ? "ai-show in" : "ai-show"} ref={ref}>
      {AI_RULES.map(([, t, d, part], n) => (
        <li key={t} className={`ai-stage ai-s-${part}`} style={{ "--n": n } as CSSProperties}>
          <div className="ai-stage-copy"><h4>{t}</h4><p>{d}</p></div>
          <div className="ai-stage-art" aria-hidden="true">{MOCKS[part]}</div>
        </li>
      ))}
    </ul>
  );
}

/* From question to shipped, drawn as the double diamond. Ideas flow left to right, leaving trails:
   they spread while I explore, narrow to a direction, spread into solutions, then narrow to what ships.
   Pink sparks among them are where AI helps. A comet walks the steps once on first view. */
const DD = { w: 1000, h: 300, mid: 150, half: 118, x0: 20, x1: 980 };
const QUARTERS: [number, number][] = [[20, 260], [260, 500], [500, 740], [740, 980]];
const VERBS = ["Explore wide", "Narrow down", "Explore options", "Ship what works"];
const spread = (x: number) => Math.max(0, 1 - Math.abs(x - (x < 500 ? 260 : 740)) / 240) * DD.half;
const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return `rgb(${[0, 1, 2].map(i => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t)).join(",")})`;
};

function ProcessLanes() {
  const ref = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const [at, setAt] = useState(0);
  const atRef = useRef(0);
  const touched = useRef(false);
  const redraw = useRef<() => void>(() => {});
  const choose = (k: number) => { touched.current = true; setAt(k); };
  useEffect(() => {
    const el = ref.current, c = cv.current;
    if (!el || !c) return;
    const ctx = c.getContext("2d")!;
    const still = calm();
    const dark = matchMedia("(prefers-color-scheme:dark)").matches;
    const A = dark ? "#b6abff" : "#6a52e0", B = dark ? "#f3a6cc" : "#d9609e";
    let seed = 3;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    type P = { x: number; o: number; v: number; ph: number; ai: boolean };
    const ps: P[] = [];
    for (let i = 0; i < 150; i++) ps.push({ x: DD.x0 + rnd() * (DD.x1 - DD.x0), o: rnd() * 2 - 1, v: 50 + rnd() * 50, ph: rnd() * 6.28, ai: false });
    for (let i = 0; i < 16; i++) ps.push({ x: DD.x0 + rnd() * (DD.x1 - DD.x0), o: rnd() * 1.6 - .8, v: 120 + rnd() * 40, ph: rnd() * 6.28, ai: true });
    let comet = DD.x0, raf = 0, last = 0, on = false, toured = false;
    const size = () => {
      const r = c.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr * r.width / DD.w, 0, 0, dpr * r.height / DD.h, 0, 0);
    };
    const star = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .38 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      ctx.closePath(); ctx.fill();
    };
    const draw = (t: number, fresh: boolean) => {
      /* Fade what was drawn before, so moving dots leave short trails. */
      if (fresh) ctx.clearRect(0, 0, DD.w, DD.h);
      else { ctx.globalCompositeOperation = "destination-out"; ctx.globalAlpha = .28; ctx.fillRect(0, 0, DD.w, DD.h); ctx.globalCompositeOperation = "source-over"; }
      const [qa, qb] = QUARTERS[atRef.current];
      for (const p of ps) {
        const y = DD.mid + p.o * spread(p.x) * .9 + Math.sin(t / 650 + p.ph) * 2.5;
        const hot = p.x >= qa && p.x < qb;
        const fade = Math.max(0, Math.min(1, (p.x - DD.x0) / 30, (DD.x1 - p.x) / 30));
        const col = mixHex(A, B, (p.x - DD.x0) / (DD.x1 - DD.x0));
        if (p.ai) { ctx.globalAlpha = fade; ctx.fillStyle = B; star(p.x, y, hot ? 7 : 5.5); }
        else { ctx.globalAlpha = fade * (hot ? .95 : .45); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, y, hot ? 3.4 : 2.4, 0, 6.283); ctx.fill(); }
      }
      /* The comet runs the centre line. */
      if (!still) {
        ctx.globalAlpha = .18; ctx.fillStyle = A; ctx.beginPath(); ctx.arc(comet, DD.mid, 16, 0, 6.283); ctx.fill();
        ctx.globalAlpha = 1; ctx.fillStyle = dark ? "#fff" : "#2a1f6e"; ctx.beginPath(); ctx.arc(comet, DD.mid, 5, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const frame = (now: number) => {
      const dt = last ? Math.min(64, now - last) / 1000 : 0;
      last = now;
      for (const p of ps) { p.x += p.v * dt; if (p.x > DD.x1) { p.x = DD.x0; p.o = p.ai ? Math.random() * 1.6 - .8 : Math.random() * 2 - 1; } }
      comet += 95 * dt;
      if (comet > DD.x1) { comet = DD.x0; toured = true; }
      /* On the first pass the comet opens each step as it reaches it. */
      if (!toured && !touched.current) {
        const k = QUARTERS.findIndex(([a, b]) => comet >= a && comet < b);
        if (k >= 0 && k !== atRef.current) setAt(k);
      }
      draw(now, false);
      if (on) raf = requestAnimationFrame(frame);
    };
    size(); draw(0, true);
    redraw.current = () => { if (still) draw(0, true); };
    const ro = new ResizeObserver(() => { size(); draw(performance.now(), true); });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add("in");
      if (still) return;
      if (e.isIntersecting && !on) { on = true; last = 0; raf = requestAnimationFrame(frame); }
      else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
    }, { threshold: .25 });
    io.observe(el);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { atRef.current = at; redraw.current(); }, [at]);
  const [icon, , me, ai] = HOW_I_WORK[at];
  const gid = useId().replace(/:/g, "");
  return (
    <div className="dd" ref={ref} style={{ "--at": at } as CSSProperties}>
      <div className="dd-head">
        <h3>From question to shipped</h3>
        <p>The double diamond, the way I run it. Ideas widen while I explore, narrow to one direction, widen into solutions, then narrow to what ships.</p>
      </div>
      <div className="dd-steps" role="tablist" aria-label="Steps">
        {HOW_I_WORK.map(([, t], k) => (
          <button key={t} type="button" role="tab" aria-selected={k === at} tabIndex={k === at ? 0 : -1} onClick={() => choose(k)}
            onKeyDown={e => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); const n = (k + d + 4) % 4; choose(n); (e.currentTarget.parentElement?.children[n] as HTMLElement)?.focus(); } }}>
            <span className="dd-n">0{k + 1}</span><span className="dd-t">{t}</span><span className="dd-v">{VERBS[k]}</span>
          </button>
        ))}
      </div>
      <div className="dd-art">
        <svg viewBox={`0 0 ${DD.w} ${DD.h + 30}`} aria-hidden="true">
          <defs>
            <linearGradient id={`${gid}s`} x1="0" x2="1"><stop offset="0" className="g-a" /><stop offset="1" className="g-b" /></linearGradient>
            <linearGradient id={`${gid}f1`} x1="0" x2="1"><stop offset="0" className="g-a" stopOpacity=".16" /><stop offset="1" className="g-a" stopOpacity=".04" /></linearGradient>
            <linearGradient id={`${gid}f2`} x1="0" x2="1"><stop offset="0" className="g-b" stopOpacity=".05" /><stop offset="1" className="g-b" stopOpacity=".16" /></linearGradient>
          </defs>
          <path d={`M20 150 L260 ${150 - DD.half} L500 150 L260 ${150 + DD.half}Z`} fill={`url(#${gid}f1)`} />
          <path d={`M500 150 L740 ${150 - DD.half} L980 150 L740 ${150 + DD.half}Z`} fill={`url(#${gid}f2)`} />
          {QUARTERS.map(([a, b], k) => {
            const tip = k % 2 === 0 ? a : b, wide = k % 2 === 0 ? b : a;
            return <polygon key={k} className={k === at ? "q on" : "q"} points={`${tip},150 ${wide},${150 - DD.half} ${wide},${150 + DD.half}`} onClick={() => choose(k)} />;
          })}
          <line className="dd-axis" x1="260" y1={150 - DD.half} x2="260" y2={150 + DD.half} />
          <line className="dd-axis" x1="740" y1={150 - DD.half} x2="740" y2={150 + DD.half} />
          <line className="dd-axis" x1="20" y1="150" x2="980" y2="150" />
          <path className="dd-line" stroke={`url(#${gid}s)`} d={`M20 150 L260 ${150 - DD.half} L500 150 L740 ${150 - DD.half} L980 150 L740 ${150 + DD.half} L500 150 L260 ${150 + DD.half}Z`} />
          <text className="dd-cap" x="260" y={DD.h + 22} textAnchor="middle">The problem</text>
          <text className="dd-cap" x="740" y={DD.h + 22} textAnchor="middle">The solution</text>
        </svg>
        <canvas ref={cv} aria-hidden="true" />
        <span className="dd-end dd-start" aria-hidden="true">Question</span>
        <span className="dd-end dd-finish" aria-hidden="true">Shipped</span>
      </div>
      <div className="dd-legend" aria-hidden="true"><span><i className="dot" />Ideas</span><span><i className="spark" />Where AI helps</span></div>
      <div className="dd-detail" role="tabpanel" key={at} aria-label={HOW_I_WORK[at][1]}>
        <div className="dd-me"><h4><Icon name={icon} />What I do</h4><p>{me}</p></div>
        <div className="dd-ai"><h4><Icon name="spark" />Where AI helps</h4><p>{ai}</p></div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <>
      <div className="about">
        <figure className="portrait"><Pic k="portrait" alt="Aman standing outdoors with a backpack and sunglasses." />
          <figcaption className="now-card"><span className="dot" aria-hidden="true" /><span><b>Now</b>Principal UX engineer at OneCounsel</span></figcaption>
        </figure>
        <div className="stack">
          <p className="opener">I design the part of AI that people actually touch.</p>
          <p>I’m a principal UX engineer at OneCounsel, where I design AI products and build the design system and components they run on. I work between design and code, so what we decide in Figma is what ships.</p>
          <p>For more than 11 years before this, I designed for places where a confusing screen has a cost: security teams chasing threats, doctors registering transplant patients, businesses running payments and supply chains. AI raises those stakes. A model can sound sure and still be wrong, so the interface has to show what it did, why it did it, and how to undo it.</p>
          <p>I’ve led design teams of five and seven, taught, run my own business, and worked alongside sales, marketing, HR and finance. I care about what the business needs as much as what the screen needs.</p>
        </div>
      </div>
      <div className="sub-head"><h3 className="sub">How I design with AI</h3><p className="muted small">Four rules I hold every AI feature to, and what each one looks like on screen.</p></div>
      <AiShowcase />
      <ProcessLanes />
      <div className="sub-head"><h3 className="sub">Outside work</h3><p className="muted small">What I do when I’m away from the screen.</p></div>
      <Hobbies />
    </>
  );
}

/* ---------- Outside work: the brain ----------
   Point at a hub, or pick from the list, to light it up. The first time it is seen it runs
   through each interest once, then waits. */
export function Hobbies() {
  const canvas = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null);
  const api = useRef<BrainApi | null>(null);
  const touched = useRef(false);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const c = canvas.current, el = box.current;
    if (!c || !el) return;
    api.current = brain(c, HOBBIES.map(h => [h[3], h[4]] as const), palette("brand"), calm());
    let timer = 0, k = 0, played = false;
    const tour = () => {
      if (touched.current || k >= HOBBIES.length - 1) return;
      k += 1; setAt(k);
      timer = window.setTimeout(tour, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      api.current?.run(e.isIntersecting);
      if (e.isIntersecting && !played && !calm()) { played = true; timer = window.setTimeout(tour, 2600); }
    }, { threshold: .25 });
    io.observe(el);
    const vis = () => { if (document.hidden) api.current?.run(false); };
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); clearTimeout(timer); document.removeEventListener("visibilitychange", vis); api.current?.stop(); api.current = null; };
  }, []);
  useEffect(() => { api.current?.select(at); }, [at]);
  const pick = (k: number) => { touched.current = true; setAt(k); };
  /* Pointing near a hub picks it. */
  const near = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    let best = -1, bd = Infinity;
    HOBBIES.forEach((h, k) => {
      const s = brainSpot(h[3], h[4]);
      const dx = e.clientX - r.left - parseFloat(s.left) / 100 * r.width, dy = e.clientY - r.top - parseFloat(s.top) / 100 * r.height;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = k; }
    });
    if (best >= 0 && bd < (r.width * .09) ** 2 && best !== at) pick(best);
  };
  const [icon, name, line] = HOBBIES[at];
  return (
    <div className="hb" ref={box}>
      <div className="hb-stage" onPointerMove={near} onPointerDown={near}>
        <canvas ref={canvas} aria-hidden="true" />
        {HOBBIES.map(([, n, , u, v], k) => (
          <span key={n} className={k === at ? "hb-tag on" : "hb-tag"} style={brainSpot(u, v)} aria-hidden="true">{n}</span>
        ))}
      </div>
      <div className="hb-side">
        <div className="hb-now" key={at}>
          <span className="hb-icon"><Icon name={icon} /></span>
          <h4>{name}</h4>
          <p>{line}</p>
        </div>
        <div className="hb-list" role="group" aria-label="Interests">
          {HOBBIES.map(([ic, n], k) => (
            <button key={n} type="button" aria-pressed={k === at} onClick={() => pick(k)} onMouseEnter={() => pick(k)} onFocus={() => pick(k)}>
              <Icon name={ic} />{n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export const Shaped = () => (
  <div className="duo">
    <div className="card stack"><span className="badge"><Icon name="layers" /></span><h3>Work where mistakes are costly</h3><p className="small muted">UX strategy for cybersecurity platforms and SaaS, and data-heavy enterprise tools for manufacturing and health care.</p></div>
    <div className="card stack"><span className="badge"><Icon name="building" /></span><h3>Beyond the screen</h3><p className="small muted">Teaching, running my own design business, and volunteering with children and families in need taught me patience and to plan for the long term.</p></div>
  </div>
);

/* ---------- Experience ---------- */
/* ---------- Career ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const nowMonth = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };

/* "Jul 2022 – Mar 2024", "May 2026 – present" or a bare "2013" (a point, months unknown). */
function span(when: string): [number, number] | null {
  const m = when.match(/^(\w{3}) (\d{4}) – (?:(\w{3}) (\d{4})|present)$/);
  if (m) return [+m[2] * 12 + MONTHS.indexOf(m[1]), m[3] ? +m[4] * 12 + MONTHS.indexOf(m[3]) + 1 : nowMonth() + 1];
  const y = when.match(/^(\d{4})$/);
  return y ? [+y[1] * 12, +y[1] * 12] : null;
}
function tenure(when: string) {
  const r = span(when);
  if (!r || r[0] === r[1]) return "";
  const n = r[1] - r[0], y = Math.floor(n / 12), mo = n % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", mo ? `${mo} mo${mo > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ");
}
/* ---------- Career: an index of roles on the left, the chosen role on the right ---------- */
const shortOrg = (org: string) => org.replace(/ \(freelance\)$/, "").replace(/^The /, "").replace(/ (Inc|Pvt Ltd|Ltd|Technology)$/, "");

export function Timeline() {
  const { openCase } = useApp();
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const pick = (k: number, focus = false) => {
    const n = (k + ROLES.length) % ROLES.length;
    setDir(n >= at ? 1 : -1);
    setAt(n);
    if (focus) { tabs.current[n]?.focus(); tabs.current[n]?.scrollIntoView({ block: "nearest", inline: "nearest" }); }
  };
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const d = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
    if (d) { e.preventDefault(); pick(at + d, true); }
    else if (e.key === "Home") { e.preventDefault(); pick(0, true); }
    else if (e.key === "End") { e.preventDefault(); pick(ROLES.length - 1, true); }
  };
  const [role, org, when, where, text] = ROLES[at];
  const o = ORGS.find(x => x[0] === org);
  const caseId = o?.[3] ?? "";
  const t = tenure(when);
  const free = org.includes("freelance");
  return (
    <div className="career" style={{ "--at": at } as CSSProperties}>
      <div className="cr-index" role="tablist" aria-label="Roles, newest first" aria-orientation="vertical" onKeyDown={onKey}>
        <span className="cr-pill" aria-hidden="true" />
        {ROLES.map(([, o2, w2], k) => (
          <button key={o2 + w2} type="button" role="tab" id={`${base}t${k}`} aria-controls={`${base}p`} aria-selected={k === at}
            tabIndex={k === at ? 0 : -1} ref={el => { tabs.current[k] = el; }} onClick={() => pick(k)}>
            <span className="cr-year">{(span(w2)?.[0] ?? 0) ? Math.floor(span(w2)![0] / 12) : ""}</span>
            <span className="cr-name">{shortOrg(o2)}</span>
            {k === 0 && <span className="cr-live" aria-label="current role" />}
          </button>
        ))}
      </div>
      <div className="cr-panel" role="tabpanel" id={`${base}p`} aria-labelledby={`${base}t${at}`} tabIndex={0}>
        <div className="cr-in" key={at} style={{ "--dir": dir } as CSSProperties}>
          {at === 0 && <span className="r-now">Now</span>}
          <h3>{role}</h3>
          <p className="cr-org">{org.replace(" (freelance)", "")}</p>
          <dl className="cr-meta">
            <div><dt>When</dt><dd>{when}</dd></div>
            {t && <div><dt>Time in role</dt><dd>{t}</dd></div>}
            {(where || free) && <div><dt>Where</dt><dd>{free ? "Freelance" : where}</dd></div>}
          </dl>
          <p className="cr-text">{text}</p>
          {(o?.[2].length || caseId) ? (
            <div className="r-extra">
              {o && o[2].length > 0 && <ul className="tags">{o[2].map(x => <li key={x}>{x}</li>)}</ul>}
              {caseId && <button type="button" className="r-case" onClick={e => openCase(caseId, e.currentTarget)}>
                <Icon name="work" />Read the {PROJECTS.find(p => p.id === caseId)?.name} case study</button>}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export const Education = () => (
  <div className="edu">{EDUCATION.map(([t, o]) => <div className="card stack" key={t}><Icon name="cap" /><strong>{t}</strong><span className="small muted">{o}</span></div>)}</div>
);

/* ---------- AI tools in my workflow: an orbit ----------
   Four tools circle me on two rings. Point at one, here or in the list, to bring it forward.
   The rings pause on hover, with the button, and for anyone who prefers less motion. */
export function AiTools() {
  const [hot, setHot] = useState(-1);
  const [paused, setPaused] = useState(false);
  return (
    <div className={`orb${paused ? " paused" : ""}${hot >= 0 ? " has-hot" : ""}`}>
      <div className="orb-head">
        <div><h3>AI tools in my workflow</h3><p>The tools I use every day, and the job each one does.</p></div>
        <button type="button" className="orb-pause" data-motion aria-pressed={paused} onClick={() => setPaused(p => !p)}>
          <Icon name={paused ? "play" : "pause"} /><span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
      <div className="orb-body">
        <div className="orb-stage" aria-hidden="true">
          <span className="orb-ring r1" /><span className="orb-ring r2" />
          <span className="orb-core"><Pic k="portrait" alt="" /></span>
          {AI_TOOLS.map(([ic, name], k) => (
            <span key={name} className={`orb-arm a${k}${hot === k ? " hot" : ""}`}>
              <span className="orb-chip" onMouseEnter={() => setHot(k)} onMouseLeave={() => setHot(-1)}><Icon name={ic} />{name}</span>
            </span>
          ))}
        </div>
        <ul className="orb-list">
          {AI_TOOLS.map(([ic, name, by, use], k) => (
            <li key={name} className={hot === k ? "hot" : undefined} onMouseEnter={() => setHot(k)} onMouseLeave={() => setHot(-1)}
              tabIndex={0} onFocus={() => setHot(k)} onBlur={() => setHot(-1)}>
              <span className="orb-ic"><Icon name={ic} /></span>
              <span><strong>{name}</strong><span className="orb-by">{by}</span><span className="orb-use">{use}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Skills and tools: a finder ----------
   Type to filter, or pick a group. Matching letters are marked. Something I don't list gets an honest answer. */
type Skill = { name: string; icon: IconName; group: string };
const SKILL_GROUPS: { key: string; label: string; icon: IconName; items: Skill[] }[] = (() => {
  const listed = new Set<string>(SKILLS.flatMap(([, , items]) => items.map(x => x.toLowerCase())));
  const groups: { key: string; label: string; icon: IconName; items: Skill[] }[] = SKILLS.map(([icon, label, items]) => ({
    key: label, label: label === "Research and structure" ? "Research" : label === "Working together" ? "Teamwork" : label, icon: icon as IconName,
    items: items.map(name => ({ name, icon: icon as IconName, group: label }))
  }));
  groups.push({ key: "Tools", label: "Tools", icon: "sliders", items: TOOLS.filter(([, t]) => !listed.has(t.toLowerCase())).map(([icon, name]) => ({ name, icon: icon as IconName, group: "Tools" })) });
  return groups;
})();
const SKILL_COUNT = SKILL_GROUPS.reduce((n, g) => n + g.items.length, 0);

function Marked({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>;
}

export function Skills() {
  const [q, setQ] = useState("");
  const [only, setOnly] = useState("all");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const term = q.trim();
  const shown = SKILL_GROUPS
    .filter(g => only === "all" || g.key === only)
    .map(g => ({ ...g, items: g.items.filter(x => !term || x.name.toLowerCase().includes(term.toLowerCase())) }))
    .filter(g => g.items.length);
  const total = shown.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="finder">
      <div className="fd-search">
        <Icon name="search" />
        <label htmlFor={`${id}q`} className="sr-only">Search skills and tools</label>
        <input id={`${id}q`} ref={input} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${SKILL_COUNT} skills and tools`}
          autoComplete="off" spellCheck={false} onKeyDown={e => { if (e.key === "Escape" && q) { e.preventDefault(); setQ(""); } }} />
        {q && <button type="button" className="fd-clear" onClick={() => { setQ(""); input.current?.focus(); }} aria-label="Clear search"><Icon name="close" /></button>}
      </div>
      <div className="fd-filters" role="group" aria-label="Show">
        {[{ key: "all", label: "All", n: SKILL_COUNT }, ...SKILL_GROUPS.map(g => ({ key: g.key, label: g.label, n: g.items.length }))].map(f => (
          <button key={f.key} type="button" aria-pressed={only === f.key} onClick={() => setOnly(f.key)}>{f.label}<span>{f.n}</span></button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{term ? `${total} result${total === 1 ? "" : "s"}` : ""}</p>
      <div className="fd-results">
        {shown.map(g => (
          <section key={g.key} className="fd-group">
            <h3><Icon name={g.icon} />{g.key}<span>{g.items.length}</span></h3>
            <ul>{g.items.map(x => (
              <li key={x.name}>{g.key === "Tools" && <Icon name={x.icon} />}<span><Marked text={x.name} q={term} /></span></li>
            ))}</ul>
          </section>
        ))}
        {!total && (
          <div className="fd-empty">
            <p><strong>“{term}” isn’t on my list.</strong> I may still have used it, so ask me.</p>
            <ContactBtn subject={`A question about ${term}`} text="Ask me about it" message={`Do you have experience with ${term}?`} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Workshop ---------- */
/* A clearly fictional data set that shows what the workshop teaches. */
const WEEK: [string, number, string][] = [["Mon", 40, "#7b6cf0"], ["Tue", 46, "#17a98a"], ["Wed", 52, "#f0a63a"], ["Thu", 49, "#e8618a"], ["Fri", 82, "#2f83e8"], ["Sat", 61, "#8bb63d"], ["Sun", 38, "#c0693b"]];

function StoryDemo() {
  const [told, setTold] = useState(false);
  return (
    <div className="story" data-story>
      <div className="story-top">
        <span className="small muted">Try it: a made-up coffee shop’s week</span>
        <div className="toggle" role="group" aria-label="Chart style">
          <button type="button" data-tell="0" aria-pressed={!told} onClick={() => setTold(false)}>Data dump</button>
          <button type="button" data-tell="1" aria-pressed={told} onClick={() => setTold(true)}>Story</button>
        </div>
      </div>
      <h4 data-headline aria-live="polite">{told ? "Friday sells twice as many cups as Monday" : "Cups sold per day, all products, week 14"}</h4>
      <div className={told ? "chart told" : "chart"} role="img" aria-label="Cups sold: Monday 40, Tuesday 46, Wednesday 52, Thursday 49, Friday 82, Saturday 61, Sunday 38.">
        {WEEK.map(([d, v, c]) => (
          <div key={d} className={`col-bar${d === "Fri" ? " hero-bar" : d === "Mon" ? " base" : ""}`} style={{ "--v": `${v * 1.7}px`, "--c": c } as CSSProperties}><b>{v}</b><i />{d}</div>
        ))}
      </div>
    </div>
  );
}

export const Workshop = () => (
  <>
    <p className="muted" style={{ maxWidth: "40rem" }}>A hands-on workshop for students and professionals whose number-heavy decks lose the room. You learn to build every chart around the decision it should lead to.</p>
    <StoryDemo />
    <h3>What you’ll gain</h3>
    <ul className="gains">{WORKSHOP_GAINS.map(([i, t, d]) => <li key={t}><Icon name={i} /><h4>{t}</h4><p className="small muted">{d}</p></li>)}</ul>
    <div className="row"><ContactBtn subject="Data storytelling workshop" text="Ask about the workshop" primary /></div>
  </>
);

/* ---------- Contact ---------- */
type Field = "name" | "email" | "message";
const RULES: Record<Field, (v: string) => string> = {
  name: v => (v ? "" : "Enter your name."),
  email: v => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter an email address like name@company.com."),
  message: v => (v ? "" : "Write a short message.")
};

/* Opens a draft in the visitor's email app. Nothing is sent from this page. */
export function ContactForm({ subject = "Hello from your portfolio", message = "" }: { subject?: string; message?: string }) {
  const { copy } = useApp();
  const uid = useId();
  const [errors, setErrors] = useState<Record<Field, string>>({ name: "", email: "", message: "" });
  const [draft, setDraft] = useState<string | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = {} as Record<Field, string>, next = {} as Record<Field, string>;
    let first: HTMLElement | null = null;
    (Object.keys(RULES) as Field[]).forEach(key => {
      const input = form.elements.namedItem(key) as HTMLInputElement;
      values[key] = input.value.trim();
      next[key] = RULES[key](values[key]);
      if (next[key] && !first) first = input;
    });
    setErrors(next);
    if (first) return (first as HTMLElement).focus();
    const body = `${values.message}\n\n${values.name}\n${values.email}`;
    const link = document.createElement("a");
    link.href = `mailto:${CONFIG.emails.join(",")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    link.click();
    setDraft(`To: ${CONFIG.emails.join(", ")}\nSubject: ${subject}\n\n${body}`);
  };
  const clear = (key: Field) => () => errors[key] && setErrors(e => ({ ...e, [key]: "" }));

  const field = (key: Field, label: string, type: string, auto: string, full?: boolean) => {
    const id = `${key}${uid}`, err = `${id}e`;
    return (
      <div className={full ? "field full" : "field"}>
        <label htmlFor={id}>{label}</label>
        {type === "area"
          ? <textarea id={id} name={key} defaultValue={message} aria-describedby={err} aria-invalid={errors[key] ? true : undefined} onInput={clear(key)} />
          : <input id={id} name={key} type={type} autoComplete={auto} aria-describedby={err} aria-invalid={errors[key] ? true : undefined} onInput={clear(key)} />}
        <span className="error" id={err}>{errors[key]}</span>
      </div>
    );
  };

  return (
    <div className="reach">
      <div className="side-a">
        <div className="stack">
          <span className="badge"><Icon name="mail" /></span>
          <p>Hiring, a project or a workshop? Write to me.</p>
          <ul className="emails">{CONFIG.emails.map(e => (
            <li key={e}>
              <a className="email" href={`mailto:${e}`}>{e.split("@")[0]}@<wbr />{e.split("@")[1]}</a>
              <button type="button" className="icon-btn" onClick={() => copy(e)} aria-label={`Copy ${e}`} title="Copy"><Icon name="copy" /></button>
            </li>))}
          </ul>
        </div>
      </div>
      <form className="form" data-mail data-subject={subject} noValidate onSubmit={submit}>
        {field("name", "Your name", "text", "name")}
        {field("email", "Your email", "email", "email")}
        {field("message", "Message", "area", "", true)}
        <div className="field full">
          <div className="row"><button type="submit" className="btn primary"><Icon name="send" />Open email draft</button></div>
          <p className="small muted" data-result>
            {draft === null
              ? "This opens your email app. Nothing is sent until you press send there."
              : <>Check your email app and press send there. Nothing opened? <button type="button" className="btn" onClick={() => copy(draft)}>Copy message</button></>}
          </p>
        </div>
      </form>
    </div>
  );
}

