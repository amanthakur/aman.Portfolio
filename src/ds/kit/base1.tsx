/* Neev base components, A to F. Each one is a working React component built on the site's tokens. */
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Icon } from "../../lib/icons";
import { IMG } from "../../data/images";
import { PROJECTS } from "../../data/content";
import { ratio } from "../tokens";
import { K, roveKeys, useDismiss, type Item } from "./k";

/* ---------- Accordion ---------- */
function Accordion() {
  const qs: [string, string][] = [
    ["What does Neev cover?", "Colour, type, spacing, motion and every component the portfolio uses, in light and dark."],
    ["Can I use it in my own project?", "The tokens are plain CSS custom properties, so they work with any framework. The components are React."],
    ["How often does it change?", "When the site changes. Each change is written in the changelog at the bottom of this page."]
  ];
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="nv-acc">
      {qs.map(([q, a], i) => {
        const on = open === i;
        return (
          <div className="nv-acc-item" key={q}>
            <h4><button type="button" id={`${id}b${i}`} aria-expanded={on} aria-controls={`${id}p${i}`} onClick={() => setOpen(on ? null : i)}>{q}<K n="chevD" /></button></h4>
            <div className="nv-acc-panel" id={`${id}p${i}`} role="region" aria-labelledby={`${id}b${i}`} data-open={on} inert={!on}>
              <div><p>{a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Announcement ---------- */
function Announcement() {
  const [shown, setShown] = useState(true);
  return shown ? (
    <div className="nv-ann" role="region" aria-label="Announcement">
      <span className="nv-ann-dot" aria-hidden="true"><Icon name="spark" /></span>
      <p><b>Neev 2.0 preview.</b> The AI orb and a full component library are here to try.</p>
      <a href="#k-ai-chat" className="nv-link">See the AI chat</a>
      <button type="button" className="nv-x" aria-label="Dismiss announcement" onClick={() => setShown(false)}><Icon name="close" /></button>
    </div>
  ) : <button type="button" className="btn ghost" onClick={() => setShown(true)}>Show the announcement again</button>;
}

/* ---------- Avatar ---------- */
const PEOPLE: [string, string][] = [["Simran Kaur", "lav"], ["Rohit Malhotra", "pink"], ["Kristen Clarke", "mint"], ["Dr. Kavita Rao", "sun"], ["Anurag Mehta", "lav"]];
const initials = (n: string) => n.replace(/^Dr\. /, "").split(" ").map(w => w[0]).slice(0, 2).join("");
export function Av({ name, tone = "lav", size = 40, img, status }: { name: string; tone?: string; size?: number; img?: string; status?: "online" | "away" }) {
  return (
    <span className={`nv-av nv-av-${tone}`} style={{ "--s": `${size}px` } as CSSProperties} role="img" aria-label={status ? `${name}, ${status}` : name}>
      {img ? <img src={img} alt="" /> : <span aria-hidden="true">{initials(name)}</span>}
      {status && <i className={`nv-av-st nv-av-${status}`} aria-hidden="true" />}
    </span>
  );
}
function Avatar() {
  return (
    <div className="nv-stack-y">
      <div className="nv-row">
        {[24, 32, 40, 56].map(s => <Av key={s} name="Aman" img={IMG.avatar} size={s} />)}
        <Av name="Simran Kaur" tone="pink" size={56} status="online" />
        <Av name="Rohit Malhotra" tone="mint" size={56} status="away" />
      </div>
      <div className="nv-avs" role="group" aria-label="Project team, 7 people">
        {PEOPLE.slice(0, 4).map(([n, t]) => <Av key={n} name={n} tone={t} size={36} />)}
        <span className="nv-av nv-av-more" style={{ "--s": "36px" } as CSSProperties} aria-label="and 3 more">+3</span>
      </div>
    </div>
  );
}

/* ---------- Breadcrumb ---------- */
function Breadcrumb() {
  const [full, setFull] = useState(false);
  const path = ["Portfolio", "Work", "Case studies", "Watch Out", "Personas"];
  const shown = full ? path : [path[0], "…", ...path.slice(-2)];
  return (
    <nav aria-label="Breadcrumb" className="nv-crumbs">
      <ol>
        {shown.map((p, i) => (
          <li key={p}>
            {p === "…" ? <button type="button" className="nv-crumb-more" aria-label="Show the full path" onClick={() => setFull(true)}><K n="more" /></button>
              : i === shown.length - 1 ? <span aria-current="page">{p}</span>
              : <a href="#k-breadcrumb">{i === 0 && <K n="home" />}{p}</a>}
            {i < shown.length - 1 && <K n="chevR" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- Button group ---------- */
function ButtonGroup() {
  const [view, setView] = useState("Week");
  const [menu, setMenu] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(menu, [wrap], () => setMenu(false));
  return (
    <div className="nv-stack-y">
      <div className="nv-bgroup" role="group" aria-label="Calendar view">
        {["Day", "Week", "Month"].map(v => <button type="button" key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}
      </div>
      <div className="nv-split" ref={wrap}>
        <button type="button" className="btn primary"><Icon name="send" />Publish</button>
        <button type="button" className="btn primary" aria-label="More publish options" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(m => !m)}><K n="chevD" /></button>
        {menu && (
          <div className="nv-menu nv-pop" role="menu" aria-label="Publish options" onKeyDown={e => roveKeys(e, [...e.currentTarget.querySelectorAll<HTMLElement>("[role=menuitem]")])}>
            <button type="button" role="menuitem" autoFocus onClick={() => setMenu(false)}><K n="cal" />Schedule for later</button>
            <button type="button" role="menuitem" onClick={() => setMenu(false)}><Icon name="lock" />Publish privately</button>
          </div>
        )}
      </div>
      <div className="nv-bgroup nv-bgroup-icons" role="toolbar" aria-label="Text style" onKeyDown={e => roveKeys(e, [...e.currentTarget.querySelectorAll<HTMLElement>("button")], false)}>
        <button type="button" aria-label="Bold"><b>B</b></button>
        <button type="button" aria-label="Italic"><i>I</i></button>
        <button type="button" aria-label="Link"><Icon name="link" /></button>
        <button type="button" aria-label="Code"><Icon name="code" /></button>
      </div>
    </div>
  );
}

/* ---------- Carousel ---------- */
function Carousel() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (i: number) => {
    const t = track.current; if (!t) return;
    const n = Math.max(0, Math.min(PROJECTS.length - 1, i));
    t.scrollTo({ left: (t.children[n] as HTMLElement).offsetLeft - t.offsetLeft, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  };
  useEffect(() => {
    const t = track.current; if (!t) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setAt([...t.children].indexOf(e.target)); }), { root: t, threshold: .6 });
    [...t.children].forEach(c => io.observe(c));
    return () => io.disconnect();
  }, []);
  return (
    <section className="nv-car" aria-roledescription="carousel" aria-label="Case studies">
      <div className="nv-car-track" ref={track}>
        {PROJECTS.map((p, i) => (
          <article key={p.id} className={`nv-car-slide ${p.theme}`} aria-roledescription="slide" aria-label={`${i + 1} of ${PROJECTS.length}`}>
            <Icon name={p.kind[0]} />
            <h4>{p.name}</h4>
            <p>{p.blurb}</p>
          </article>
        ))}
      </div>
      <div className="nv-car-bar">
        <div className="nv-car-dots" aria-hidden="true">{PROJECTS.map((p, i) => <i key={p.id} data-on={i === at} />)}</div>
        <span className="sr-only" aria-live="polite">Slide {at + 1} of {PROJECTS.length}</span>
        <button type="button" className="nv-iconbtn" aria-label="Previous slide" disabled={at === 0} onClick={() => go(at - 1)}><K n="chevL" /></button>
        <button type="button" className="nv-iconbtn" aria-label="Next slide" disabled={at === PROJECTS.length - 1} onClick={() => go(at + 1)}><K n="chevR" /></button>
      </div>
    </section>
  );
}

/* ---------- Checkbox ---------- */
function Checkbox() {
  const items = ["Research", "Wireframes", "Prototype"];
  const [on, setOn] = useState([true, false, false]);
  const all = useRef<HTMLInputElement>(null);
  const n = on.filter(Boolean).length;
  useEffect(() => { if (all.current) all.current.indeterminate = n > 0 && n < items.length; }, [n, items.length]);
  return (
    <fieldset className="nv-checks">
      <legend>Hand-off includes</legend>
      <label className="nv-check"><input ref={all} type="checkbox" checked={n === items.length} onChange={e => setOn(items.map(() => e.target.checked))} /><span>Everything</span></label>
      <div className="nv-checks-sub">
        {items.map((t, i) => (
          <label className="nv-check" key={t}><input type="checkbox" checked={on[i]} onChange={() => setOn(o => o.map((v, j) => (j === i ? !v : v)))} /><span>{t}</span></label>
        ))}
        <label className="nv-check"><input type="checkbox" disabled /><span>Source files (not shared)</span></label>
      </div>
    </fieldset>
  );
}

/* ---------- Close button ---------- */
function CloseButton() {
  return (
    <div className="nv-row">
      <button type="button" className="nv-x nv-x-s" aria-label="Close, small"><Icon name="close" /></button>
      <button type="button" className="nv-x" aria-label="Close"><Icon name="close" /></button>
      <button type="button" className="nv-x nv-x-l" aria-label="Close, large"><Icon name="close" /></button>
      <span className="nv-x-on-dark"><button type="button" className="nv-x" aria-label="Close, on media"><Icon name="close" /></button></span>
    </div>
  );
}

/* ---------- Colour picker ---------- */
const SWATCHES: [string, string][] = [["Purple", "#7f38b2"], ["Lavender", "#b29df9"], ["Pink", "#e0447c"], ["Aqua", "#1f8a8a"], ["Ink", "#2e2e2e"], ["Coral", "#a8341d"]];
function ColourPicker() {
  const [c, setC] = useState("#7f38b2");
  const [txt, setTxt] = useState("#7f38b2");
  const valid = /^#[0-9a-f]{6}$/i.test(txt);
  const r = ratio(c, "#ffffff");
  return (
    <div className="nv-cp">
      <div className="nv-cp-prev" style={{ background: c }}><span>Aa</span></div>
      <div className="nv-stack-y">
        <div className="nv-cp-sw" role="radiogroup" aria-label="Brand colours">
          {SWATCHES.map(([n, v]) => (
            <button key={v} type="button" role="radio" aria-checked={c === v} aria-label={n} style={{ background: v }} onClick={() => { setC(v); setTxt(v); }} />
          ))}
          <label className="nv-cp-custom" aria-label="Pick any colour"><input type="color" value={c} onChange={e => { setC(e.target.value); setTxt(e.target.value); }} /><Icon name="plus" /></label>
        </div>
        <div className="nv-field nv-field-s">
          <label htmlFor="nv-hex">Hex</label>
          <input id="nv-hex" value={txt} spellCheck={false} aria-invalid={!valid} onChange={e => { setTxt(e.target.value); if (/^#[0-9a-f]{6}$/i.test(e.target.value)) setC(e.target.value); }} />
        </div>
        <p className="nv-small">White text on it: <b className="nv-num">{r}</b> {parseFloat(r) >= 4.5 ? "passes AA" : "too low for body text"}</p>
      </div>
    </div>
  );
}

/* ---------- Combobox ---------- */
const SKILLS = ["Design systems", "Interaction design", "Prototyping", "Usability testing", "User research", "Accessibility", "Information architecture", "Motion design", "Front-end (React)", "Workshop facilitation"];
function Combobox() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(0);
  const id = useId();
  const list = SKILLS.filter(s => s.toLowerCase().includes(q.toLowerCase()));
  const pick = (s: string) => { setQ(s); setOpen(false); };
  return (
    <div className="nv-field nv-combo">
      <label htmlFor={`${id}i`}>Skill</label>
      <div className="nv-input">
        <Icon name="search" />
        <input id={`${id}i`} role="combobox" aria-expanded={open} aria-controls={`${id}l`} aria-autocomplete="list" autoComplete="off"
          aria-activedescendant={open && list[act] ? `${id}o${act}` : undefined} value={q} placeholder="Type to filter"
          onChange={e => { setQ(e.target.value); setOpen(true); setAct(0); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={e => {
            if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setAct(a => Math.min(list.length - 1, a + 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setAct(a => Math.max(0, a - 1)); }
            else if (e.key === "Enter" && open && list[act]) { e.preventDefault(); pick(list[act]); }
            else if (e.key === "Escape") setOpen(false);
          }} />
      </div>
      {open && (
        <ul className="nv-list nv-pop" id={`${id}l`} role="listbox" aria-label="Skills">
          {list.length ? list.map((s, i) => (
            <li key={s} id={`${id}o${i}`} role="option" aria-selected={i === act} onMouseDown={e => { e.preventDefault(); pick(s); }} onMouseEnter={() => setAct(i)}>{s}{s === q && <Icon name="check" />}</li>
          )) : <li className="nv-empty" role="presentation">No skill matches “{q}”</li>}
        </ul>
      )}
    </div>
  );
}

/* ---------- Command palette ---------- */
const CMDS: [string, [string, string, string][]][] = [
  ["Go to", [["work", "Case studies", "G W"], ["path", "Career", "G C"], ["sliders", "Skills and tools", "G S"]]],
  ["Actions", [["copy", "Copy email address", "⌘ C"], ["download", "Download CV", "⌘ D"], ["moon", "Switch to dark theme", "⌘ ⇧ L"]]]
];
function CommandPalette() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [act, setAct] = useState(0);
  const [done, setDone] = useState("");
  const flat = CMDS.flatMap(([g, xs]) => xs.filter(([, t]) => t.toLowerCase().includes(q.toLowerCase())).map(x => [g, ...x] as const));
  const run = (t: string) => { setDone(t); dlg.current?.close(); };
  const open = () => { setQ(""); setAct(0); dlg.current?.showModal(); };
  return (
    <div className="nv-stack-y">
      <button type="button" className="nv-cmd-trigger" onClick={open}><Icon name="search" /><span>Search or jump to…</span><kbd>⌘K</kbd></button>
      {done && <p className="nv-small" role="status">Ran: {done}</p>}
      <dialog ref={dlg} className="nv-dialog nv-cmd" aria-label="Command palette" onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <div className="nv-cmd-in">
          <Icon name="search" />
          <input autoFocus value={q} placeholder="Type a command" aria-label="Command" role="combobox" aria-expanded="true" aria-controls="nv-cmd-list"
            aria-activedescendant={flat[act] ? `nv-cmd-${act}` : undefined}
            onChange={e => { setQ(e.target.value); setAct(0); }}
            onKeyDown={e => {
              if (e.key === "ArrowDown") { e.preventDefault(); setAct(a => (a + 1) % Math.max(1, flat.length)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setAct(a => (a - 1 + flat.length) % Math.max(1, flat.length)); }
              else if (e.key === "Enter" && flat[act]) { e.preventDefault(); run(flat[act][2]); }
            }} />
          <kbd>Esc</kbd>
        </div>
        <ul id="nv-cmd-list" role="listbox" aria-label="Commands" className="nv-cmd-list">
          {flat.length === 0 && <li className="nv-empty" role="presentation">Nothing called “{q}”. Try “case” or “theme”.</li>}
          {flat.map(([g, ic, t, k], i) => (
            <li key={t} role="option" id={`nv-cmd-${i}`} aria-selected={i === act} data-group={i === 0 || flat[i - 1][0] !== g ? g : undefined}
              onMouseEnter={() => setAct(i)} onClick={() => run(t)}>
              <Icon name={ic} /><span>{t}</span><kbd>{k}</kbd>
            </li>
          ))}
        </ul>
      </dialog>
    </div>
  );
}

/* ---------- Context menu ---------- */
function ContextMenu() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [last, setLast] = useState("");
  const area = useRef<HTMLDivElement>(null), menu = useRef<HTMLDivElement>(null);
  useDismiss(!!pos, [menu], () => setPos(null));
  useEffect(() => { if (pos) menu.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus(); }, [pos]);
  const at = (x: number, y: number) => { const r = area.current!.getBoundingClientRect(); setPos({ x: Math.min(x - r.left, r.width - 210), y: Math.min(y - r.top, r.height - 170) }); };
  const act = (t: string) => { setLast(t); setPos(null); area.current?.focus(); };
  return (
    <div ref={area} className="nv-ctx-area" tabIndex={0} aria-label="Image of the Q-Clear check-in screen. Open its menu with right click or Shift F10."
      onContextMenu={e => { e.preventDefault(); at(e.clientX, e.clientY); }}
      onKeyDown={e => { if ((e.shiftKey && e.key === "F10") || e.key === "ContextMenu") { e.preventDefault(); const r = area.current!.getBoundingClientRect(); at(r.left + 24, r.top + 24); } }}>
      <p><Icon name="pointer" />Right-click here, or focus and press Shift+F10</p>
      {last && <p className="nv-small" role="status">Chose: {last}</p>}
      {pos && (
        <div ref={menu} className="nv-menu nv-pop nv-ctx" role="menu" aria-label="Image actions" style={{ left: pos.x, top: pos.y }}
          onKeyDown={e => roveKeys(e, [...e.currentTarget.querySelectorAll<HTMLElement>("[role=menuitem]")])}>
          <button type="button" role="menuitem" onClick={() => act("Copy image")}><Icon name="copy" />Copy image<kbd>⌘C</kbd></button>
          <button type="button" role="menuitem" onClick={() => act("Copy link")}><Icon name="link" />Copy link</button>
          <button type="button" role="menuitem" onClick={() => act("Open in new tab")}><Icon name="out" />Open in new tab</button>
          <hr />
          <button type="button" role="menuitem" className="nv-danger" onClick={() => act("Remove")}><K n="trash" />Remove</button>
        </div>
      )}
    </div>
  );
}

/* ---------- Counter: digits roll to the new value ---------- */
function Roll({ value }: { value: number }) {
  const s = value.toLocaleString("en-IN");
  return (
    <span className="nv-roll" aria-hidden="true">
      {[...s].map((ch, i) => /\d/.test(ch)
        ? <span key={s.length - i} className="nv-roll-col"><span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>{"0123456789".split("").map(d => <i key={d}>{d}</i>)}</span></span>
        : <span key={`s${s.length - i}`}>{ch}</span>)}
    </span>
  );
}
function Counter() {
  const [n, setN] = useState(12480);
  return (
    <div className="nv-counter">
      <p className="nv-counter-num"><Roll value={n} /><span className="sr-only">{n}</span></p>
      <p className="nv-small">questions asked this year</p>
      <div className="nv-row">
        <button type="button" className="btn" onClick={() => setN(v => v + 7)}>Add 7</button>
        <button type="button" className="btn" onClick={() => setN(v => v + 1250)}>Add 1,250</button>
        <button type="button" className="btn ghost" onClick={() => setN(12480)}>Reset</button>
      </div>
    </div>
  );
}

/* ---------- Date calendar ---------- */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const same = (a: Date, b: Date) => a.toDateString() === b.toDateString();
export function Calendar({ value, onPick }: { value: Date; onPick: (d: Date) => void }) {
  const [view, setView] = useState(new Date(value.getFullYear(), value.getMonth(), 1));
  const [focus, setFocus] = useState(value);
  const grid = useRef<HTMLDivElement>(null);
  const today = new Date(2026, 11, 18);
  const start = new Date(view); start.setDate(1 - ((view.getDay() + 6) % 7));
  const days = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  const move = (n: number) => {
    const d = new Date(focus); d.setDate(d.getDate() + n); setFocus(d);
    if (d.getMonth() !== view.getMonth()) setView(new Date(d.getFullYear(), d.getMonth(), 1));
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus());
  };
  const shift = (m: number) => { const v = new Date(view.getFullYear(), view.getMonth() + m, 1); setView(v); setFocus(v); };
  return (
    <div className="nv-cal">
      <div className="nv-cal-head">
        <b aria-live="polite">{MONTHS[view.getMonth()]} {view.getFullYear()}</b>
        <button type="button" className="nv-iconbtn" aria-label="Previous month" onClick={() => shift(-1)}><K n="chevL" /></button>
        <button type="button" className="nv-iconbtn" aria-label="Next month" onClick={() => shift(1)}><K n="chevR" /></button>
      </div>
      <div role="grid" aria-label={`${MONTHS[view.getMonth()]} ${view.getFullYear()}`} ref={grid}
        onKeyDown={e => {
          const k: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
          if (k[e.key]) { e.preventDefault(); move(k[e.key]); }
          else if (e.key === "PageUp") { e.preventDefault(); shift(-1); }
          else if (e.key === "PageDown") { e.preventDefault(); shift(1); }
        }}>
        <div role="row" className="nv-cal-row nv-cal-dow">{["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(d => <span role="columnheader" key={d}>{d}</span>)}</div>
        {[0, 1, 2, 3, 4, 5].map(w => (
          <div role="row" className="nv-cal-row" key={w}>
            {days.slice(w * 7, w * 7 + 7).map(d => (
              <span role="gridcell" key={d.toISOString()} aria-selected={same(d, value)}>
                <button type="button" tabIndex={same(d, focus) ? 0 : -1} data-out={d.getMonth() !== view.getMonth()} data-today={same(d, today)}
                  aria-label={d.toDateString()} onClick={() => { setFocus(d); onPick(d); }}>{d.getDate()}</button>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
function DateCalendar() {
  const [d, setD] = useState(new Date(2026, 11, 22));
  return <div className="nv-stack-y"><Calendar value={d} onPick={setD} /><p className="nv-small" role="status">Chosen: {d.toDateString()}</p></div>;
}

/* ---------- Date picker ---------- */
function DatePicker() {
  const [d, setD] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(open, [wrap], () => setOpen(false));
  return (
    <div className="nv-field nv-dp" ref={wrap}>
      <span className="nv-label" id="nv-dp-l">Interview date</span>
      <button type="button" className="nv-input nv-input-btn" aria-labelledby="nv-dp-l nv-dp-v" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <K n="cal" /><span id="nv-dp-v" data-empty={!d}>{d ? d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "Pick a date"}</span>
      </button>
      {open && <div className="nv-pop nv-dp-pop" role="dialog" aria-label="Choose a date"><Calendar value={d ?? new Date(2026, 11, 18)} onPick={x => { setD(x); setOpen(false); }} /></div>}
      <p className="nv-hint">Weekdays only, 10 am to 6 pm IST</p>
    </div>
  );
}

/* ---------- Divider ---------- */
function Divider() {
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <p className="nv-small">Plain, between two groups</p>
      <hr className="nv-hr" />
      <div className="nv-hr-label" role="separator" aria-label="or"><span>or</span></div>
      <div className="nv-row nv-row-tight"><span>Figma</span><span className="nv-vr" role="separator" aria-orientation="vertical" /><span>React</span><span className="nv-vr" role="separator" aria-orientation="vertical" /><span>CSS</span></div>
    </div>
  );
}

/* ---------- Drawer ---------- */
function Drawer() {
  const dlg = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn" onClick={() => dlg.current?.showModal()}><Icon name="sliders" />Open filters</button>
      <dialog ref={dlg} className="nv-dialog nv-drawer" aria-labelledby="nv-drawer-t" onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <header><h4 id="nv-drawer-t">Filters</h4><button type="button" className="nv-x" aria-label="Close filters" onClick={() => dlg.current?.close()}><Icon name="close" /></button></header>
        <div className="nv-drawer-body">
          <fieldset className="nv-checks"><legend>Industry</legend>
            {["Health care", "Security", "Entertainment", "Government"].map(t => <label key={t} className="nv-check"><input type="checkbox" defaultChecked={t === "Health care"} /><span>{t}</span></label>)}
          </fieldset>
        </div>
        <footer><button type="button" className="btn ghost" onClick={() => dlg.current?.close()}>Clear</button><button type="button" className="btn primary" onClick={() => dlg.current?.close()}>Show 3 projects</button></footer>
      </dialog>
    </>
  );
}

/* ---------- Dropdown ---------- */
function Dropdown() {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState("Newest first");
  const [compact, setCompact] = useState(false);
  const wrap = useRef<HTMLDivElement>(null), btn = useRef<HTMLButtonElement>(null);
  useDismiss(open, [wrap], () => { setOpen(false); btn.current?.focus(); });
  const close = () => { setOpen(false); btn.current?.focus(); };
  return (
    <div className="nv-dd" ref={wrap}>
      <button ref={btn} type="button" className="btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>View<K n="chevD" /></button>
      {open && (
        <div className="nv-menu nv-pop" role="menu" aria-label="View" onKeyDown={e => roveKeys(e, [...e.currentTarget.querySelectorAll<HTMLElement>("[role^=menuitem]")])}>
          <p className="nv-menu-h" role="presentation">Sort</p>
          {["Newest first", "Oldest first", "A to Z"].map((s, i) => (
            <button key={s} type="button" role="menuitemradio" aria-checked={sort === s} autoFocus={i === 0} onClick={() => { setSort(s); close(); }}>{sort === s ? <Icon name="check" /> : <i className="nv-gap" />}{s}</button>
          ))}
          <hr />
          <button type="button" role="menuitemcheckbox" aria-checked={compact} onClick={() => setCompact(c => !c)}>{compact ? <Icon name="check" /> : <i className="nv-gap" />}Compact rows</button>
          <hr />
          <button type="button" role="menuitem" className="nv-danger" onClick={close}><K n="trash" />Clear history</button>
        </div>
      )}
      <span className="nv-small">{sort}{compact ? ", compact" : ""}</span>
    </div>
  );
}

/* ---------- File upload ---------- */
type F = { name: string; size: number; p: number };
function FileUpload() {
  const [files, setFiles] = useState<F[]>([{ name: "watch-out-research.pdf", size: 2_400_000, p: 100 }]);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const add = (list: FileList | null) => {
    if (!list) return;
    const fresh = [...list].map(f => ({ name: f.name, size: f.size, p: 0 }));
    setFiles(fs => [...fs, ...fresh]);
    fresh.forEach(f => {
      const tick = () => setFiles(fs => fs.map(x => {
        if (x !== f && x.name !== f.name) return x;
        const p = Math.min(100, x.p + 9 + Math.random() * 14);
        if (p < 100) setTimeout(tick, 140);
        return { ...x, p };
      }));
      setTimeout(tick, 140);
    });
  };
  const mb = (n: number) => (n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <label className="nv-drop" data-over={over} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={e => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
        <input ref={input} type="file" multiple className="sr-only" onChange={e => { add(e.target.files); e.target.value = ""; }} />
        <span className="nv-drop-ic"><K n="upload" /></span>
        <b>Drop files here, or <u>browse</u></b>
        <span className="nv-small">PDF, PNG or Figma, up to 25 MB each</span>
      </label>
      <ul className="nv-files" aria-label="Files">
        {files.map((f, i) => (
          <li key={f.name + i}>
            <K n="file" />
            <div><b>{f.name}</b><span className="nv-small nv-num">{f.p < 100 ? `${Math.round(f.p)}% of ${mb(f.size)}` : mb(f.size)}</span>
              {f.p < 100 && <span className="nv-bar" role="progressbar" aria-label={`Uploading ${f.name}`} aria-valuenow={Math.round(f.p)}><i style={{ width: `${f.p}%` }} /></span>}</div>
            {f.p >= 100 && <Icon name="check" />}
            <button type="button" className="nv-x nv-x-s" aria-label={`Remove ${f.name}`} onClick={() => setFiles(fs => fs.filter((_, j) => j !== i))}><K n="trash" /></button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const BASE_A: Item[] = [
  { id: "accordion", name: "Accordion", desc: "Questions and settings that open in place. One open at a time; the panel grows to its content height.", demo: () => <Accordion /> },
  { id: "announcement", name: "Announcement", desc: "A dismissible line of product news at the top of a page. One at a time, with one link.", demo: () => <Announcement /> },
  { id: "avatar", name: "Avatar", desc: "A photo or initials in a circle, at four sizes, with an optional status dot and a stack for groups.", demo: () => <Avatar /> },
  { id: "breadcrumb", name: "Breadcrumb", desc: "Where this page sits. Long paths fold their middle into a button that shows the rest.", demo: () => <Breadcrumb /> },
  { id: "button-group", name: "Button group", desc: "Buttons that act on the same thing, joined into one shape: a view switch, a split button, a toolbar.", demo: () => <ButtonGroup /> },
  { id: "carousel", name: "Carousel", desc: "A row of cards that snaps one at a time. Swipe, scroll or use the arrows; the dots show where you are.", demo: () => <Carousel />, wide: true },
  { id: "checkbox", name: "Checkbox", desc: "Turns one option on or off. A parent box shows a dash when only some of its children are on.", demo: () => <Checkbox /> },
  { id: "close-button", name: "Close button", desc: "The cross that closes a dialog, drawer, toast or banner. Three sizes and a version for photos.", demo: () => <CloseButton /> },
  { id: "colour-picker", name: "Colour picker", desc: "Brand swatches first, any colour second, with the contrast of white text read live.", demo: () => <ColourPicker /> },
  { id: "combobox", name: "Combobox", desc: "A text field that filters a list as you type. Arrow keys move, Enter picks, Escape closes.", demo: () => <Combobox /> },
  { id: "command-palette", name: "Command palette", desc: "Every action and page behind one search, opened with Command K.", demo: () => <CommandPalette /> },
  { id: "context-menu", name: "Context menu", desc: "Actions for the thing under the pointer. Also opens from the keyboard.", demo: () => <ContextMenu />, wide: true },
  { id: "counter", name: "Counter", desc: "A number that rolls digit by digit to its new value, so a change is noticed but nothing jumps.", demo: () => <Counter /> },
  { id: "date-calendar", name: "Date calendar", desc: "A month grid. Arrow keys move by day and week, Page Up and Down by month.", demo: () => <DateCalendar /> },
  { id: "date-picker", name: "Date picker", desc: "A field that opens the calendar in a popover and closes when a day is picked.", demo: () => <DatePicker /> },
  { id: "divider", name: "Divider", desc: "A hairline that separates groups: across, with a word in it, or upright between inline items.", demo: () => <Divider /> },
  { id: "drawer", name: "Drawer", desc: "A panel that slides in from the edge for a side task, such as filters, without leaving the page.", demo: () => <Drawer /> },
  { id: "dropdown", name: "Dropdown menu", desc: "A button that opens a short menu of actions, choices and toggles.", demo: () => <Dropdown /> },
  { id: "file-upload", name: "File upload", desc: "Drop or browse. Each file shows its own progress and can be removed.", demo: () => <FileUpload />, wide: true }
];
