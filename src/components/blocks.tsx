/* The building blocks shared by chat answers and the full page. */
import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode, type SyntheticEvent } from "react";
import {
  AI_RULES, CONFIG, EDUCATION, HOW_I_WORK, INDUSTRIES, ORGS, PROJECTS, ROLES, SKILLS, TOOLS, WHAT_I_DO, WORKSHOP_GAINS
} from "../data/content";
import { Icon } from "../lib/icons";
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

/* Two lanes: what I do at each step, and where AI helps. When the list scrolls into view the line
   draws from step to step, the numbers arrive in order and a pulse runs along the line, once. */
function ProcessLanes() {
  const ref = useRef<HTMLOListElement>(null);
  const [stage, setStage] = useState<"" | "in" | "in settled">("");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setStage("in");
      timer = window.setTimeout(() => setStage("in settled"), 1800);
    }, { threshold: .35 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
  return (
    <ol className={`lanes ${stage}`} ref={ref}>
      {HOW_I_WORK.map(([i, t, d, ai], n) => (
        <li key={t} style={{ "--n": n } as CSSProperties}>
          <div className="lane-track" aria-hidden="true">
            <span className="dot">{n + 1}</span>
            {n < HOW_I_WORK.length - 1 && <span className="lane-rail"><i className="fill" /><i className="pulse" /></span>}
          </div>
          <div className="lane-title"><span className="lane-icon"><Icon name={i} /></span><b>{t}</b></div>
          <p className="lane-me">{d}</p>
          <p className="lane-ai"><span className="tag"><Icon name="spark" />With AI</span>{ai}</p>
        </li>
      ))}
    </ol>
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
      <div className="sub-head"><h3 className="sub">From question to shipped</h3><p className="muted small">What I do at each step, and where AI speeds it up.</p></div>
      <ProcessLanes />
    </>
  );
}

export const Shaped = () => (
  <div className="duo">
    <div className="card stack"><span className="badge"><Icon name="layers" /></span><h3>Work where mistakes are costly</h3><p className="small muted">UX strategy for cybersecurity platforms and SaaS, and data-heavy enterprise tools for manufacturing and health care.</p></div>
    <div className="card stack"><span className="badge"><Icon name="building" /></span><h3>Beyond the screen</h3><p className="small muted">Teaching, running my own design business, and volunteering with children and families in need taught me patience and to plan for the long term.</p></div>
  </div>
);

/* ---------- Experience ---------- */
/* ---------- Career timeline ----------
   Every role on one shared scale, from the first job to today, so length, gaps and overlaps read at a glance.
   Click a role to open what I did there; one stays open at a time. */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FROM = 2013 * 12;
const nowMonth = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
const TO = Math.max(FROM + 12, nowMonth() + 1);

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
const pct = (m: number) => `${((m - FROM) / (TO - FROM)) * 100}%`;
const TICKS = [2013, 2016, 2019, 2022];

export function Timeline() {
  const { openCase } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: .15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  /* One role open at a time. The shared name does it in current browsers; onToggle covers older ones. */
  const group = useId();
  const onToggle = (e: SyntheticEvent<HTMLDetailsElement>) => {
    const d = e.currentTarget;
    if (!d.open) return;
    d.closest(".career")?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(x => { if (x !== d) x.open = false; });
  };
  return (
    <div className={seen ? "career in" : "career"} ref={ref} style={{ "--years": (TO - FROM) / 12, "--today": pct(nowMonth()) } as CSSProperties}>
      <div className="cr-axis" aria-hidden="true">
        <span />
        <div className="cr-scale">
          {TICKS.map(y => <span key={y} style={{ left: pct(y * 12) }}>{y}</span>)}
          <span className="cr-today" style={{ left: pct(nowMonth()) }}>Today</span>
        </div>
      </div>
      <ol className="roles">{ROLES.map(([role, org, when, where, text], i) => {
        const o = ORGS.find(x => x[0] === org);
        const caseId = o?.[3] ?? "";
        const r = span(when);
        const t = tenure(when);
        const free = org.includes("freelance");
        return (
          <li key={org + when} data-org={org} className={i === 0 ? "now" : undefined} style={{ "--k": i } as CSSProperties}>
            <details open={i === 0} name={group} onToggle={onToggle}>
              <summary>
                <span className="r-main">
                  <span className="r-role"><strong>{role}</strong>{i === 0 && <span className="r-now">Now</span>}</span>
                  <span className="r-org">{org.replace(" (freelance)", "")}{where ? `, ${where}` : ""}{free ? ", freelance" : ""}</span>
                  <span className="r-when">{when}{t && <span className="r-dur">{t}</span>}</span>
                </span>
                <span className="r-track" aria-hidden="true">
                  {r && (r[0] === r[1]
                    ? <i className="r-dot" style={{ left: pct(r[0]) }} />
                    : <i className={free ? "r-bar free" : "r-bar"} style={{ left: pct(r[0]), width: `calc(${pct(r[1])} - ${pct(r[0])})` }} />)}
                </span>
              </summary>
              <div className="r-body">
                <p>{text}</p>
                {(o?.[2].length || caseId) ? (
                  <div className="r-extra">
                    {o && o[2].length > 0 && <ul className="tags">{o[2].map(x => <li key={x}>{x}</li>)}</ul>}
                    {caseId && <button type="button" className="r-case" onClick={e => openCase(caseId, e.currentTarget)}>
                      <Icon name="work" />Read the {PROJECTS.find(p => p.id === caseId)?.name} case study</button>}
                  </div>
                ) : null}
              </div>
            </details>
          </li>
        );
      })}</ol>
    </div>
  );
}

export const Education = () => (
  <div className="edu">{EDUCATION.map(([t, o]) => <div className="card stack" key={t}><Icon name="cap" /><strong>{t}</strong><span className="small muted">{o}</span></div>)}</div>
);

/* ---------- Skills ---------- */
function Marquee() {
  const [paused, setPaused] = useState(false);
  const set = (hidden: boolean) => (
    <ul aria-label={hidden ? undefined : "Tools I use"} aria-hidden={hidden || undefined}>
      {TOOLS.map(([i, t]) => <li key={t}><Icon name={i} />{t}</li>)}
    </ul>
  );
  return (
    <div className={paused ? "stack paused" : "stack"}>
      <div className="marquee"><div className="track">{set(false)}{set(true)}</div></div>
      <button type="button" className="motion-toggle" data-motion aria-pressed={paused} onClick={() => setPaused(p => !p)}>
        <Icon name={paused ? "play" : "pause"} /><span>{paused ? "Play" : "Pause"} scrolling</span>
      </button>
    </div>
  );
}

export const Skills = () => (
  <>
    <div className="kit">{SKILLS.map(([ic, g, a]) => (
      <div className="card" key={g}><h3><span className="badge"><Icon name={ic} /></span>{g}</h3><ul className="tags">{a.map(x => <li key={x}>{x}</li>)}</ul></div>
    ))}</div>
    <Marquee />
  </>
);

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

