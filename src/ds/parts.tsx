/* Building blocks for the documentation pages: a stage for live demos that measures what it shows,
   colour swatches with contrast, easing curves you can play, and the layout for one component. */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { bezier, ratio, toHex } from "./tokens";
import { Icon } from "../lib/icons";

/* ---------- Live measurement ---------- */
export type Probe = { label: string; sel: string; show?: (keyof typeof READ)[] };

const READ = {
  font: (s: CSSStyleDeclaration) => s.fontFamily.split(",")[0].replace(/"/g, ""),
  size: (s: CSSStyleDeclaration) => s.fontSize,
  weight: (s: CSSStyleDeclaration) => s.fontWeight,
  leading: (s: CSSStyleDeclaration) => s.lineHeight,
  tracking: (s: CSSStyleDeclaration) => (s.letterSpacing === "normal" ? "0" : s.letterSpacing),
  color: (s: CSSStyleDeclaration) => toHex(s.color),
  background: (s: CSSStyleDeclaration) => (s.backgroundColor === "rgba(0, 0, 0, 0)" ? "none" : toHex(s.backgroundColor)),
  padding: (s: CSSStyleDeclaration) => [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].join(" ").replace(/^(\S+) \1 \1 \1$/, "$1").replace(/^(\S+) (\S+) \1 \2$/, "$1 $2"),
  radius: (s: CSSStyleDeclaration) => (parseFloat(s.borderTopLeftRadius) > 500 ? "999px (pill)" : s.borderTopLeftRadius),
  height: (_s: CSSStyleDeclaration, el: Element) => `${Math.round(el.getBoundingClientRect().height)}px`,
  width: (_s: CSSStyleDeclaration, el: Element) => `${Math.round(el.getBoundingClientRect().width)}px`,
  gap: (s: CSSStyleDeclaration) => (s.gap === "normal" ? "0" : s.gap)
} as const;
const LABEL: Record<keyof typeof READ, string> = {
  font: "Font", size: "Size", weight: "Weight", leading: "Line height", tracking: "Tracking", color: "Text", background: "Fill",
  padding: "Padding", radius: "Radius", height: "Height", width: "Width", gap: "Gap"
};

function useLive<T>(read: () => T, deps: unknown[]) {
  const [v, setV] = useState<T | null>(null);
  useLayoutEffect(() => {
    const run = () => setV(read());
    run();
    const t = setTimeout(run, 400);
    const mq = matchMedia("(prefers-color-scheme:dark)");
    mq.addEventListener("change", run);
    addEventListener("resize", run);
    document.fonts?.ready.then(run);
    return () => { clearTimeout(t); mq.removeEventListener("change", run); removeEventListener("resize", run); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return v;
}

/* A stage for a live demo. Under it, the measured values of the parts named in `probes`, read from the
   browser after layout, so they are the real pixels and not a copy. */
export function Demo({ children, probes = [], tone = "surface", pad = true, note }: {
  children: ReactNode; probes?: Probe[]; tone?: "surface" | "bg" | "dark"; pad?: boolean; note?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rows = useLive(() => probes.map(p => {
    const el = ref.current?.querySelector(p.sel);
    if (!el) return { label: p.label, vals: [] as [string, string][] };
    const s = getComputedStyle(el);
    const keys = p.show ?? ["font", "size", "weight", "leading", "padding", "radius", "height"];
    return { label: p.label, vals: keys.map(k => [LABEL[k], READ[k](s, el)] as [string, string]) };
  }), [probes.length]);
  return (
    <figure className="ds-figure">
      <div className={`ds-demo ds-demo-${tone}${pad ? "" : " ds-demo-flush"}`} ref={ref}>{children}</div>
      {(rows?.length || note) ? (
        <figcaption className="ds-measure">
          {note && <p className="ds-measure-note">{note}</p>}
          {rows?.map(r => (
            <div className="ds-measure-row" key={r.label}>
              <b>{r.label}</b>
              <dl>{r.vals.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          ))}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ---------- Colour ---------- */
export function Swatch({ name, light, dark, role, on }: { name: string; light: string; dark?: string; role: string; on?: [string, string] }) {
  return (
    <div className="ds-swatch">
      <div className="ds-chips">
        <span style={{ background: light }} title={`Light: ${light}`}><i>Light</i></span>
        {dark && <span className="ds-chip-dark" style={{ background: dark }} title={`Dark: ${dark}`}><i>Dark</i></span>}
      </div>
      <div className="ds-swatch-txt">
        <code>{name}</code>
        <p>{role}</p>
        <dl>
          <div><dt>Light</dt><dd>{light}</dd></div>
          {dark && <div><dt>Dark</dt><dd>{dark}</dd></div>}
          {on && <div><dt>Contrast</dt><dd>{ratio(light, on[0])} / {dark ? ratio(dark, on[1]) : "–"}</dd></div>}
        </dl>
      </div>
    </div>
  );
}

/* ---------- Motion: an easing curve and a dot that runs on it ---------- */
export function Curve({ name, value, use, ms }: { name: string; value: string; use: string; ms: number }) {
  const b = bezier(value);
  const [go, setGo] = useState(false);
  if (!b) return null;
  const [x1, y1, x2, y2] = b;
  /* The plot leaves room above and below for curves that overshoot. */
  const W = 120, H = 120, top = 30, X = (x: number) => 10 + x * (W - 20), Y = (y: number) => top + (1 - y) * (H - 2 * top + 20) - 10;
  const d = `M${X(0)} ${Y(0)} C${X(x1)} ${Y(y1)} ${X(x2)} ${Y(y2)} ${X(1)} ${Y(1)}`;
  return (
    <div className="ds-curve">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(0)} className="ds-axis" />
        <line x1={X(0)} y1={Y(1)} x2={X(1)} y2={Y(1)} className="ds-axis" />
        <line x1={X(0)} y1={Y(0)} x2={X(x1)} y2={Y(y1)} className="ds-handle" />
        <line x1={X(1)} y1={Y(1)} x2={X(x2)} y2={Y(y2)} className="ds-handle" />
        <circle cx={X(x1)} cy={Y(y1)} r="2.5" className="ds-knob" />
        <circle cx={X(x2)} cy={Y(y2)} r="2.5" className="ds-knob" />
        <path d={d} className="ds-bez" />
      </svg>
      <div className="ds-curve-txt">
        <code>{name}</code>
        <span className="ds-mono">{value}</span>
        <p>{use}</p>
        <button type="button" className="ds-run" onClick={() => { setGo(false); requestAnimationFrame(() => requestAnimationFrame(() => setGo(true))); }}
          aria-label={`Play ${name}`}>
          <span className="ds-track"><i style={{ transition: go ? `left ${ms}ms ${value}` : "none", left: go ? "calc(100% - 14px)" : "0" }} /></span>
          <span>Play, {ms} ms</span>
        </button>
      </div>
    </div>
  );
}

/* ---------- One component's documentation ---------- */
export type Doc = {
  id: string; name: string; what: string;
  demo: ReactNode;
  anatomy?: string[]; specs?: [string, string][]; states?: [string, string][];
  behaviour?: string[]; a11y?: string[]; use?: string[]; avoid?: string[]; code?: string;
};

export function ComponentDoc({ d }: { d: Doc }) {
  return (
    <article className="ds-comp" id={d.id} aria-labelledby={`${d.id}-h`}>
      <header className="ds-comp-head">
        <h3 id={`${d.id}-h`}>{d.name}</h3>
        <p>{d.what}</p>
      </header>
      {d.demo}
      <div className="ds-cols">
        {d.anatomy && <section><h4>Anatomy</h4><ol className="ds-anatomy">{d.anatomy.map(a => <li key={a}>{a}</li>)}</ol></section>}
        {d.specs && <section><h4>Specs</h4><Table rows={d.specs} /></section>}
        {d.states && <section><h4>States</h4><Table rows={d.states} /></section>}
        {d.behaviour && <section><h4>Behaviour</h4><ul>{d.behaviour.map(a => <li key={a}>{a}</li>)}</ul></section>}
        {d.a11y && <section><h4>Accessibility</h4><ul>{d.a11y.map(a => <li key={a}>{a}</li>)}</ul></section>}
        {(d.use || d.avoid) && (
          <section className="ds-dodont">
            {d.use && <div className="ds-do"><h4>Use it for</h4><ul>{d.use.map(a => <li key={a}><Icon name="check" />{a}</li>)}</ul></div>}
            {d.avoid && <div className="ds-dont"><h4>Avoid</h4><ul>{d.avoid.map(a => <li key={a}><Icon name="close" />{a}</li>)}</ul></div>}
          </section>
        )}
      </div>
      {d.code && <details className="ds-code"><summary><span>Markup</span></summary><pre><code>{d.code}</code></pre></details>}
    </article>
  );
}

export function Table({ rows, head }: { rows: readonly (readonly string[])[]; head?: readonly string[] }) {
  return (
    <table className="ds-table">
      {head && <thead><tr>{head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>}
      <tbody>{rows.map(([k, ...v]) => <tr key={k}><th scope="row">{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
    </table>
  );
}

/* Watches the section in view so the side index can mark it. */
export function useSpy(ids: string[]) {
  const [on, setOn] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(es => {
      const vis = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setOn(vis[0].target.id);
    }, { rootMargin: "-20% 0px -70% 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return on;
}
