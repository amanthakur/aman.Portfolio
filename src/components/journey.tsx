/* =========================================================
   My work journey: a full-screen story told in chapters.
   Scrolling down carries the chapters sideways, a ruler tracks the year,
   and one set of dots re-forms into each chapter's year.
   ========================================================= */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { CONFIG, JOURNEY, PROJECTS } from "../data/content";
import { palette } from "../lib/field";
import { Icon } from "../lib/icons";
import { calm } from "../lib/motion";
import { dotMorph, type MorphApi } from "../lib/morph";
import { useApp } from "../state";

const COUNT = JOURNEY.length + 2; // the opening, every chapter, the close
const labelAt = (i: number) => (i <= 0 ? "" : i >= COUNT - 1 ? "next" : JOURNEY[i - 1][0]);

/* The way in: a card in the Experience answer and on the full page. */
export function JourneyCard() {
  const { openJourney } = useApp();
  const years = [...new Set(JOURNEY.map(j => j[0]))];
  return (
    <div className="j-card">
      <div className="j-card-txt">
        <h3>My work journey</h3>
        <p>From a degree in 2010 to designing AI products in 2026, one chapter at a time.</p>
        <button type="button" className="btn primary" data-journey onClick={e => openJourney(e.currentTarget)}><Icon name="play" />Play the journey</button>
      </div>
      <ol className="j-card-ruler" aria-hidden="true">{years.map(y => <li key={y}><i />{y}</li>)}</ol>
    </div>
  );
}

export function JourneyOverlay({ open }: { open: boolean }) {
  const { closeJourney, openCase, contact, announce } = useApp();
  const box = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null), fill = useRef<HTMLSpanElement>(null);
  const morph = useRef<MorphApi | null>(null);
  const [active, setActive] = useState(0);

  /* The dots: one canvas for the whole journey. */
  useEffect(() => {
    const c = canvas.current;
    if (!open || !c) return;
    let gone = false;
    const start = () => {
      if (gone) return;
      morph.current = dotMorph(c, [...new Set(JOURNEY.map(j => j[0])), "next"], palette("brand"), calm());
      morph.current.show(labelAt(0));
    };
    if (document.fonts) document.fonts.load('800 100px "Geist Mono"').then(start, start);
    else start();
    return () => { gone = true; morph.current?.stop(); morph.current = null; };
  }, [open]);

  /* Scroll drives the track. The position eases toward the scroll so the motion stays smooth. */
  useLayoutEffect(() => {
    const el = box.current, t = track.current;
    if (!open || !el || !t) return;
    el.scrollTop = 0;
    el.querySelector<HTMLElement>("#jTitle")?.focus({ preventScroll: true });
    let target = 0, pos = 0, raf = 0, last = -1;
    const place = () => {
      raf = 0;
      pos = calm() ? target : pos + (target - pos) * .14;
      if (Math.abs(target - pos) < .001) pos = target;
      t.style.transform = `translate3d(${-pos * 100}%,0,0)`;
      if (fill.current) fill.current.style.transform = `scaleX(${pos / (COUNT - 1)})`;
      const now = Math.round(pos);
      if (now !== last) { last = now; setActive(now); morph.current?.show(labelAt(now)); }
      if (pos !== target) raf = requestAnimationFrame(place);
    };
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      target = max > 0 ? el.scrollTop / max * (COUNT - 1) : 0;
      if (!raf) raf = requestAnimationFrame(place);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [open]);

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
                  <p className="j-lede">From a degree in information technology in 2010 to designing AI products in 2026, one chapter at a time.</p>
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
                    <a className="btn" href={CONFIG.resume} target="_blank" rel="noopener"><Icon name="download" />Download resume</a>
                  </div>
                </div>
              </section>
            </div>
            <nav className="j-ruler" aria-label="Chapters">
              <span className="j-line" aria-hidden="true"><span className="j-fill" ref={fill} /></span>
              {JOURNEY.map(([year, chapter], n) => (
                <button key={year + chapter} type="button" className={n && JOURNEY[n - 1][0] === year ? "again" : undefined}
                  aria-current={active === n + 1 ? "step" : undefined} aria-label={`${year}: ${chapter}`}
                  style={{ "--at": (n + 1) / (COUNT - 1) } as CSSProperties} onClick={() => go(n + 1)}>
                  <i aria-hidden="true" /><span aria-hidden="true">{year}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
