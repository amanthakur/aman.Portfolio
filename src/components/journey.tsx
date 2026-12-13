/* =========================================================
   My work journey: a full-screen story told in chapters.
   Scrolling down carries the chapters sideways, a ruler tracks the year,
   and one set of dots re-forms into each chapter's year.
   ========================================================= */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { useThemeKey } from "../lib/theme";
import { JOURNEY, PROJECTS } from "../data/content";
import { palette } from "../lib/field";
import { Icon } from "../lib/icons";
import { calm } from "../lib/motion";
import { dotMorph, type MorphApi } from "../lib/morph";
import { useApp } from "../state";

const COUNT = JOURNEY.length + 2; // the opening, every chapter, the close
const labelAt = (i: number) => (i <= 0 ? "" : i >= COUNT - 1 ? "next" : JOURNEY[i - 1][0]);

/* The way in: a live preview of the journey.
   Move along the timeline to preview a chapter; press a stop to open the journey there.
   The first time the card comes into view it runs once from 2013 to today, then waits. */
const YEARS = [...new Set(JOURNEY.map(j => j[0]))];
const LAST = JOURNEY.length - 1;

export function JourneyCard() {
  const themeKey = useThemeKey();
  const { openJourney } = useApp();
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const stops = useRef<(HTMLButtonElement | null)[]>([]);
  const morph = useRef<MorphApi | null>(null);
  const touched = useRef(false);
  const [i, setI] = useState(calm() ? LAST : 0);
  const [year, chapter, role, org, , dates] = JOURNEY[i];

  /* The dots: they form the year of the chapter in view. */
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    let gone = false;
    const start = () => {
      if (gone) return;
      morph.current = dotMorph(c, YEARS, palette("inverse", c), calm(), 24);
      morph.current.show(JOURNEY[iRef.current][0]);
    };
    if (document.fonts) document.fonts.load('800 100px "Geist Mono"').then(start, start);
    else start();
    return () => { gone = true; morph.current?.stop(); morph.current = null; };
  }, [themeKey]);
  const iRef = useRef(i);
  iRef.current = i;
  useEffect(() => { morph.current?.show(year); }, [year]);

  /* One run-through, 2013 to today, the first time the card is on screen. Any touch stops it. */
  useEffect(() => {
    const el = box.current;
    if (!el || calm()) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let k = 0;
      const step = () => {
        if (touched.current || k >= LAST) return;
        k += 1; setI(k);
        timer = window.setTimeout(step, 460);
      };
      timer = window.setTimeout(step, 700);
    }, { threshold: .6 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  const pick = (k: number, focus = false) => {
    touched.current = true;
    const n = Math.max(0, Math.min(LAST, k));
    setI(n);
    if (focus) stops.current[n]?.focus();
  };
  /* Dragging across the timeline previews each chapter under the pointer. */
  const scrub = (e: PointerEvent<HTMLOListElement>) => {
    if (e.pointerType === "touch" && e.buttons === 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    pick(Math.round((e.clientX - r.left) / r.width * LAST));
  };
  const onKey = (e: KeyboardEvent<HTMLOListElement>) => {
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (d) { e.preventDefault(); pick(i + d, true); }
    else if (e.key === "Home") { e.preventDefault(); pick(0, true); }
    else if (e.key === "End") { e.preventDefault(); pick(LAST, true); }
  };

  return (
    <div className="j-card" ref={box} style={{ "--at": i / LAST } as CSSProperties} onPointerEnter={() => { touched.current = true; }}>
      <div className="j-card-head">
        <div>
          <h3>My work journey</h3>
          <p>{JOURNEY.length} roles, 2013 to today. Pick a year to start there.</p>
        </div>
        <button type="button" className="btn primary" data-journey onClick={e => openJourney(e.currentTarget)}><Icon name="play" />Play the journey</button>
      </div>

      <div className="j-card-stage" aria-hidden="true">
        <canvas ref={canvas} className="j-card-dots" />
        <div className="j-card-now" key={i}>
          <span className="j-card-count">{String(i + 1).padStart(2, "0")} / {String(JOURNEY.length).padStart(2, "0")}</span>
          <strong>{chapter}</strong>
          <span>{role}</span>
          <span className="j-card-org">{org}, {dates}</span>
        </div>
      </div>

      <ol className="j-card-line" aria-label="Chapters" onPointerMove={scrub} onPointerDown={scrub} onKeyDown={onKey}>
        {JOURNEY.map((j, k) => {
          const first = k === 0 || JOURNEY[k - 1][0] !== j[0];
          return (
            <li key={k} style={{ "--k": k / LAST } as CSSProperties}>
              <button type="button" ref={el => { stops.current[k] = el; }} tabIndex={k === i ? 0 : -1}
                aria-current={k === i ? "step" : undefined} className={k <= i ? "past" : undefined}
                aria-label={`${j[0]}, ${j[1]}: ${j[2]} at ${j[3]}. Open the journey here.`}
                onFocus={() => pick(k)} onClick={e => openJourney(e.currentTarget, false, k + 1)}>
                <i />{first && <span>{j[0]}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* The timeline is a wave through every stop: the opening, each chapter, then what comes next.
   Stops alternate high and low; the curve is a smooth spline through them. */
const WAVE_H = 56;
const WAVE_PTS: [number, number][] = Array.from({ length: COUNT }, (_, i) => [8 + (i / (COUNT - 1)) * 984, i % 2 ? 40 : 16]);
const WAVE_D = WAVE_PTS.reduce((d, [x, y], i, p) => {
  if (!i) return `M${x} ${y}`;
  const [x0, y0] = p[i - 1], [xm, ym] = p[i - 2] ?? p[i - 1], [x2, y2] = p[i + 1] ?? [x, y];
  const c1 = [x0 + (x - xm) / 6, y0 + (y - ym) / 6], c2 = [x - (x2 - x0) / 6, y - (y2 - y0) / 6];
  return `${d} C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${x} ${y}`;
}, "");
/* Points along the wave, so the rider can sit on it at any scroll position. */
function waveLut(path: SVGPathElement | null): [number, number][] {
  if (!path) return [];
  const n = 240, len = path.getTotalLength(), out: [number, number][] = [];
  for (let i = 0; i <= n; i++) { const p = path.getPointAtLength(len * i / n); out.push([p.x, p.y]); }
  return out;
}
function riderAt(lut: [number, number][], f: number): [number, number] {
  const x = 8 + f * 984;
  let lo = 0, hi = lut.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (lut[m][0] < x) lo = m; else hi = m; }
  const [a, b] = [lut[lo], lut[hi]], t = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]);
  return [x, a[1] + (b[1] - a[1]) * t];
}

/* at: the slide to open on. 0 is the opening; chapter n is slide n + 1. */
export function JourneyOverlay({ open, at = 0 }: { open: boolean; at?: number }) {
  const themeKey = useThemeKey();
  const { closeJourney, openCase, contact, announce } = useApp();
  const box = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null), fill = useRef<SVGPathElement>(null);
  const wave = useRef<SVGPathElement>(null), rider = useRef<HTMLSpanElement>(null);
  const morph = useRef<MorphApi | null>(null);
  const [active, setActive] = useState(0);
  const shown = useRef(0);

  /* The dots: one canvas for the whole journey. */
  useEffect(() => {
    const c = canvas.current;
    if (!open || !c) return;
    let gone = false;
    const start = () => {
      if (gone) return;
      morph.current = dotMorph(c, [...new Set(JOURNEY.map(j => j[0])), "next"], palette("brand", c), calm());
      morph.current.show(labelAt(shown.current));
    };
    if (document.fonts) document.fonts.load('800 100px "Geist Mono"').then(start, start);
    else start();
    return () => { gone = true; morph.current?.stop(); morph.current = null; };
  }, [open, themeKey]);

  /* The page scroll is the only clock. The browser snaps it to one chapter per screen, so wheel,
     trackpad, touch and keys all land cleanly; the track follows it one to one, with no easing lag. */
  useLayoutEffect(() => {
    const el = box.current, t = track.current;
    if (!open || !el || !t) return;
    el.scrollTop = 0;
    el.querySelector<HTMLElement>("#jTitle")?.focus({ preventScroll: true });
    const slides = [...t.children] as HTMLElement[];
    const lut = waveLut(wave.current);
    let target = 0, raf = 0, last = -1;
    const place = () => {
      raf = 0;
      const pos = target;
      t.style.transform = `translate3d(${-pos * 100}%,0,0)`;
      /* Each chapter knows how far it is from the centre: its words drift and fade at their own pace. */
      slides.forEach((sl, i) => {
        const d = i - pos;
        if (Math.abs(d) > 1.2) return;
        sl.style.setProperty("--d", d.toFixed(3));
        sl.style.setProperty("--o", Math.max(0, 1 - Math.abs(d) * 2.2).toFixed(3));
      });
      const f = pos / (COUNT - 1);
      if (fill.current) fill.current.style.strokeDashoffset = String(1 - f);
      if (rider.current && lut.length) {
        const [x, y] = riderAt(lut, f);
        rider.current.style.left = `${x / 10}%`; rider.current.style.top = `${(y / WAVE_H) * 100}%`;
      }
      const now = Math.round(pos);
      if (now !== last) { last = now; shown.current = now; setActive(now); morph.current?.show(labelAt(now)); }
    };
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      target = max > 0 ? el.scrollTop / max * (COUNT - 1) : 0;
      if (!raf) raf = requestAnimationFrame(place);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    /* Opening on a chapter: jump straight there, no ride through the chapters before it. */
    if (at > 0) el.scrollTop = at / (COUNT - 1) * (el.scrollHeight - el.clientHeight);
    onScroll();
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [open, at]);

  useEffect(() => {
    if (!open) return;
    if (active === 0) announce("My work journey");
    else if (active === COUNT - 1) announce("The next chapter");
    else announce(`${JOURNEY[active - 1][0]}: ${JOURNEY[active - 1][2]}`);
  }, [active, open, announce]);

  /* Jump to a chapter by moving the scroll, so the scroll stays the single source of truth. */
  const go = (i: number) => {
    const el = box.current;
    if (!el) return;
    const n = Math.max(0, Math.min(COUNT - 1, i));
    el.scrollTo({ top: n / (COUNT - 1) * (el.scrollHeight - el.clientHeight), behavior: calm() ? "auto" : "smooth" });
  };
  /* Keys work wherever focus is while the journey is open. */
  const activeRef = useRef(0);
  activeRef.current = active;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      const step = ({ ArrowRight: 1, ArrowDown: 1, PageDown: 1, " ": 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 } as Record<string, number>)[e.key];
      if (step && !t.closest("button,a,input,textarea")) { e.preventDefault(); go(activeRef.current + step); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(COUNT - 1); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  /* One wheel notch or one trackpad swipe moves exactly one chapter. The trackpad's momentum
     keeps the lock alive, so a single flick never skips ahead. A chapter whose own words overflow
     still scrolls inside itself first. Touch uses the browser's own snapping. */
  useEffect(() => {
    const el = box.current;
    if (!open || !el) return;
    let acc = 0, lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const inner = (e.target as HTMLElement).closest?.(".j-slide") as HTMLElement | null;
      if (inner && inner.scrollHeight > inner.clientHeight + 1) {
        const room = e.deltaY > 0 ? inner.scrollHeight - inner.clientHeight - inner.scrollTop : inner.scrollTop;
        if (room > 1) return;
      }
      e.preventDefault();
      const now = performance.now();
      if (now < lockedUntil) { lockedUntil = Math.max(lockedUntil, now + 140); return; }
      acc += e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
      if (Math.abs(acc) >= 24) {
        go(activeRef.current + Math.sign(acc));
        acc = 0;
        lockedUntil = now + 650;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [open]);

  /* A chapter that scrolls away goes inert; keep focus inside the journey instead of losing it to the page. */
  useEffect(() => {
    const el = box.current, f = document.activeElement;
    if (open && el && (f === document.body || (f instanceof HTMLElement && f.closest("[inert]")))) el.focus({ preventScroll: true });
  }, [active, open]);

  return (
    <div ref={box} className="journey" id="journey" role="dialog" aria-modal="true" aria-labelledby="jTitle" hidden={!open}
      tabIndex={-1} style={{ "--count": COUNT } as CSSProperties}>
      {open && (
        <div className="j-space">
          {Array.from({ length: COUNT }, (_, i) => <span key={i} className="j-snap" style={{ top: `${i * 100}dvh` }} aria-hidden="true" />)}
          <div className="j-frame">
            <div className="j-bar">
              <button type="button" className="btn back" data-journey-close aria-label="Back to portfolio" onClick={() => closeJourney(true)}><Icon name="left" /><span>Back to portfolio</span></button>
              <span className="j-count" aria-hidden="true">{active === 0 ? "Start" : active === COUNT - 1 ? "Next" : `${String(active).padStart(2, "0")} / ${String(JOURNEY.length).padStart(2, "0")}`}</span>
            </div>
            <canvas ref={canvas} className="j-dots" aria-hidden="true" />
            <div className="j-track" ref={track}>
              <section className="j-slide j-intro" inert={active !== 0}>
                <div className="j-copy">
                  <h1 id="jTitle" tabIndex={-1}>My work journey</h1>
                  <p className="j-lede">From my first design job in 2013 to designing AI products in 2026, one role at a time.</p>
                  <p className="j-hint"><span className="j-mouse" aria-hidden="true"><i /></span>Scroll, or use the arrow keys</p>
                </div>
              </section>
              {JOURNEY.map(([year, chapter, role, org, place, dates, text, tags, link], n) => {
                const project = link ? PROJECTS.find(p => p.id === link) : undefined;
                return (
                  <section className="j-slide" key={year + chapter} aria-label={`${year}: ${chapter}`} inert={active !== n + 1}>
                    <div className="j-copy">
                      <p className="j-year">{year}</p>
                      <p className="j-chapter">{chapter}</p>
                      <h2>{role}</h2>
                      <p className="j-org"><b>{org}</b>{place && <span>{place}</span>}<span>{dates}</span></p>
                      <p className="j-text">{text}</p>
                      <ul className="j-tags">{tags.map(t => <li key={t}>{t}</li>)}</ul>
                      {project && (
                        <button type="button" className="btn" onClick={() => { closeJourney(false, true); openCase(project.id); }}>
                          <Icon name="out" />Read the {project.name} case study
                        </button>
                      )}
                    </div>
                  </section>
                );
              })}
              <section className="j-slide j-outro" aria-label="The next chapter" inert={active !== COUNT - 1}>
                <div className="j-copy">
                  <p className="j-chapter">What comes next</p>
                  <h2>The next chapter</h2>
                  <p className="j-text">If you’re building AI products that people need to trust, I’d like to hear about it.</p>
                  <div className="row">
                    <button type="button" className="btn primary" onClick={() => contact("Hello from your portfolio")}><Icon name="mail" />Write to me</button>
                  </div>
                </div>
              </section>
            </div>
            <nav className="j-ruler" aria-label="Chapters">
              <svg className="j-wave" viewBox={`0 0 1000 ${WAVE_H}`} preserveAspectRatio="none" aria-hidden="true">
                <path ref={wave} className="j-wave-base" d={WAVE_D} />
                <path ref={fill} className="j-wave-fill" d={WAVE_D} pathLength={1} />
              </svg>
              <span className="j-rider" ref={rider} aria-hidden="true" />
              {JOURNEY.map(([year, chapter], n) => {
                const [x, y] = WAVE_PTS[n + 1];
                return (
                  <button key={year + chapter} type="button" className={n && JOURNEY[n - 1][0] === year ? "again" : undefined}
                    aria-current={active === n + 1 ? "step" : undefined} aria-label={`${year}: ${chapter}`}
                    style={{ left: `${x / 10}%`, top: `${(y / WAVE_H) * 100}%` }} onClick={() => go(n + 1)}>
                    <i aria-hidden="true" /><span aria-hidden="true">{year}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
