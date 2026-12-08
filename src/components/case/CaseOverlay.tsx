/* The case study page: a full-screen dialog over the app, with chapters, a reading progress bar,
   sections that settle in as they arrive and a little depth in the hero. */
import { forwardRef, useEffect, useRef, useState } from "react";
import { PROJECTS } from "../../data/content";
import { Icon } from "../../lib/icons";
import { calm, smooth } from "../../lib/motion";
import { useApp } from "../../state";
import { CASES } from "./cases";

export const CaseOverlay = forwardRef<HTMLDivElement, { id: string | null; arrive: boolean }>(function CaseOverlay({ id, arrive }, ref) {
  const { closeCase, contact } = useApp();
  const [current, setCurrent] = useState("overview");
  const bar = useRef<HTMLDivElement>(null), progress = useRef<HTMLDivElement>(null), nav = useRef<HTMLElement>(null);
  const box = () => (typeof ref === "function" ? null : ref?.current) ?? null;
  const data = id ? CASES[id] : null;

  useEffect(() => {
    const el = box();
    if (!el || !data) return;
    el.scrollTop = 0;
    setCurrent(data.chapters[0][0]);
    el.querySelector<HTMLElement>("#caseTitle")?.focus({ preventScroll: true });

    /* Draw-in diagrams and sections that settle into place as they scroll in. */
    const draw = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); draw.unobserve(e.target); } }), { root: el, threshold: .3 });
    el.querySelectorAll(".js-draw").forEach(x => draw.observe(x));
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); } }), { root: el, rootMargin: "0px 0px -8% 0px", threshold: 0 });
    el.querySelectorAll(".csec").forEach(x => seen.observe(x));

    const onScroll = () => {
      const top = el.scrollTop, max = el.scrollHeight - el.clientHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? top / max : 0})`;
      const line = (bar.current?.offsetHeight ?? 0) + 160;
      const secs = [...el.querySelectorAll<HTMLElement>(".csec")];
      const cur = max - top < 4 ? secs.at(-1) : secs.filter(s => s.getBoundingClientRect().top <= line).at(-1) || secs[0];
      if (cur) setCurrent(cur.id.slice(2));
      if (!calm() && top < 1400) el.querySelectorAll<HTMLElement>("[data-depth]").forEach(x => x.style.setProperty("--py", top * Number(x.dataset.depth) + "px"));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { draw.disconnect(); seen.disconnect(); el.removeEventListener("scroll", onScroll); };
    // The box ref is stable; the case id is what changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  /* Keep the current chapter visible in the chapter bar. */
  useEffect(() => {
    const n = nav.current, b = n?.querySelector<HTMLElement>(`[data-chapter="${current}"]`);
    if (n && b) n.scrollTo({ left: b.offsetLeft - n.offsetLeft - n.clientWidth / 2 + b.offsetWidth / 2 });
  }, [current]);

  const jump = (c: string) => {
    const target = box()?.querySelector<HTMLElement>(`#c-${c}`);
    target?.scrollIntoView({ behavior: smooth() });
    target?.focus({ preventScroll: true });
  };

  const name = PROJECTS.find(p => p.id === id)?.name ?? "";
  return (
    <div ref={ref} className={`case${data ? " reveal" : ""}${arrive ? " arrive" : ""}`} id="case" role="dialog" aria-modal="true" aria-labelledby="caseTitle" hidden={!data}>
      {data && <>
        <div className="case-bar" ref={bar}>
          <button type="button" className="btn back" data-close onClick={() => closeCase(true)}><Icon name="left" /><span>All work</span></button>
          <nav className="chapters" aria-label="Sections" ref={nav}>
            {data.chapters.map(([c, t]) => <button key={c} type="button" data-chapter={c} aria-current={current === c} onClick={() => jump(c)}>{t}</button>)}
          </nav>
          <button type="button" className="btn primary" data-case-contact={name} onClick={() => contact("About " + name)}><Icon name="mail" /><span>Contact</span></button>
          <div className="progress" aria-hidden="true" ref={progress} />
        </div>
        <main key={id}>{data.render()}</main>
      </>}
    </div>
  );
});
