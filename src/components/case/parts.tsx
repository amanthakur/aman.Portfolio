/* Parts shared by the case study pages, and the interactive ones each case uses. */
import { createContext, useContext, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { PROJECTS, QC, TM, WO } from "../../data/content";
import { Icon } from "../../lib/icons";
import { smooth } from "../../lib/motion";
import { useApp } from "../../state";
import { ContactBtn, DotField, Pic } from "../ui";
import { SKETCHES } from "./sketches";

export type Chapter = [string, string];

export const Lead = ({ title, text }: { title: string; text?: string }) => (
  <div className="lead"><div><h2>{title}</h2>{text && <p>{text}</p>}</div></div>
);

/* The case's chapters, so each section can say where it sits in the story. */
export const ChaptersCtx = createContext<readonly Chapter[]>([]);

export function Sec({ id, children }: { id: string; children: ReactNode }) {
  const chapters = useContext(ChaptersCtx);
  const n = chapters.findIndex(([c]) => c === id);
  return (
    <section className="csec" id={`c-${id}`} tabIndex={-1}><div className="wrap">
      {n >= 0 && (
        <p className="chap">
          <span className="sr-only">Section {n + 1} of {chapters.length}: </span>
          <span className="chap-ticks" aria-hidden="true">{chapters.map(([c], k) => <i key={c} className={k < n ? "done" : k === n ? "now" : ""} />)}</span>
          <span className="chap-n" aria-hidden="true">{n + 1} of {chapters.length}</span>
          <b>{chapters[n][1]}</b>
        </p>
      )}
      {children}
    </div></section>
  );
}

type Triple = readonly [string, string, string];
export const MetaList = ({ items }: { items: readonly Triple[] }) => (
  <dl className="meta">{items.map(([i, k, v]) => <div key={k}><Icon name={i} /><span><dt>{k}</dt><dd>{v}</dd></span></div>)}</dl>
);
export const Tldr = ({ items }: { items: readonly Triple[] }) => (
  <div className="tldr">{items.map(([i, t, d]) => <div key={t}><Icon name={i} /><h3>{t}</h3><p className="small">{d}</p></div>)}</div>
);
export const Features = ({ items }: { items: readonly Triple[] }) => (
  <ul className="features">{items.map(([i, t, d]) => <li key={t}><Icon name={i} /><h3>{t}</h3><p>{d}</p></li>)}</ul>
);
export const Outcomes = ({ items, quiet }: { items: readonly Triple[]; quiet?: boolean }) => (
  <div className={quiet ? "outcomes quiet" : "outcomes"}>{items.map(([i, t, d]) => <div key={t}><Icon name={i} /><h3>{t}</h3><p className="muted">{d}</p></div>)}</div>
);
export const ChipsLine = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <ul className="chips-line">{items.map(([i, t]) => <li key={t}><Icon name={i} />{t}</li>)}</ul>
);

export function CaseHero({ theme, kind, title, sum, field, fieldLabel, meta, children }: {
  theme: string; kind: readonly [string, string]; title: string; sum: string; field: string; fieldLabel: string;
  meta?: readonly Triple[]; children: ReactNode;
}) {
  return (
    <header className={`chero ${theme}`}>
      <div className="wrap chero-head">
        <div><p className="kind"><Icon name={kind[0]} />{kind[1]}</p><h1 id="caseTitle" tabIndex={-1}>{title}</h1><p className="sum">{sum}</p></div>
        <div className="field-wrap"><DotField shape={field} tone={theme.slice(2)} label={fieldLabel} /></div>
      </div>
      {meta && <div className="wrap"><MetaList items={meta} /></div>}
      {children}
    </header>
  );
}

export function Ending({ name, nextId }: { name: string; nextId: string }) {
  const { openCase } = useApp();
  const next = PROJECTS.find(p => p.id === nextId)!;
  return (
    <>
      <div className="talk"><h3>Want to hear how it went?</h3><ContactBtn subject={"About " + name} text={"Ask about " + name} primary /></div>
      <button type="button" className={`next ${next.theme}`} data-next={next.id} onClick={() => openCase(next.id)}>
        <span><small>Next project</small><b>{next.name}</b></span><span className="go" aria-hidden="true"><Icon name="right" /></span>
      </button>
    </>
  );
}

/* Arrow keys move along a tab list. */
const arrow = (e: KeyboardEvent, n: number, count: number, pick: (i: number) => void) => {
  const step = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
  if (!step) return;
  e.preventDefault();
  const i = (n + step + count) % count;
  pick(i);
  (e.currentTarget.parentElement?.children[i] as HTMLElement | undefined)?.focus();
};

/* ---------- Watch Out: before and after map ---------- */
const MAP_SAYS = ["One analyst, four systems, and evidence scattered between them.", "One workflow: highest risk first, investigation without switching, evidence ready for audit."];
const MapNode = ({ ic, label, a, b, cls = "" }: { ic: string; label: string; a: [number, number]; b: [number, number]; cls?: string }) => (
  <div className={`node ${cls}`} style={{ "--x": `${a[0]}%`, "--y": `${a[1]}%`, "--x2": `${b[0]}%`, "--y2": `${b[1]}%` } as CSSProperties}><Icon name={ic} />{label}</div>
);

export function ProblemMap() {
  const [solved, setSolved] = useState(false);
  return (
    <div className="map">
      <div className="toggle" role="group" aria-label="Compare the workflow">
        <button type="button" data-solve="0" aria-pressed={!solved} onClick={() => setSolved(false)}>Before</button>
        <button type="button" data-solve="1" aria-pressed={solved} onClick={() => setSolved(true)}>With Watch Out</button>
      </div>
      <div className={solved ? "canvas solved" : "canvas"} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="before" d="M17 17C40 5 30 60 50 50M82 14C60 20 80 60 50 50M15 80C40 95 25 45 50 50M83 76C65 90 62 40 50 50M17 17C45 40 55 0 82 14M82 14C95 40 65 55 83 76M83 76C55 60 40 100 15 80M15 80C0 55 35 40 17 17" />
          <path className="after" d="M16 13C36 13 32 50 51 50M16 38C32 38 34 50 51 50M16 62C32 62 34 50 51 50M16 87C36 87 32 50 51 50M51 50H85" />
        </svg>
        <MapNode ic="monitor" label="SIEM" a={[17, 17]} b={[16, 13]} /><MapNode ic="shield" label="EDR" a={[82, 14]} b={[16, 38]} />
        <MapNode ic="eye" label="Threat feeds" a={[15, 80]} b={[16, 62]} /><MapNode ic="tag" label="Ticketing" a={[83, 76]} b={[16, 87]} />
        <MapNode ic="layers" label="Watch Out" a={[51, 50]} b={[51, 50]} cls="hub" /><MapNode ic="user" label="Analyst" a={[50, 50]} b={[85, 50]} cls="me-node" />
      </div>
      <p className="says" aria-live="polite">{MAP_SAYS[solved ? 1 : 0]}</p>
    </div>
  );
}

/* ---------- Watch Out: five hard problems ---------- */
export function ChallengeExplorer() {
  const [n, setN] = useState(0);
  const [, title, challenge, response] = WO.challenges[n];
  return (
    <div className="explorer">
      <div className="tablist" role="tablist" aria-label="Challenges">
        {WO.challenges.map(([i, t], k) => (
          <button key={t} type="button" role="tab" id={`tab${k}`} aria-controls="chPanel" aria-selected={k === n} tabIndex={k === n ? 0 : -1} data-challenge={k}
            onClick={() => setN(k)} onKeyDown={e => arrow(e, k, WO.challenges.length, setN)}>
            <Icon name={i} />{t}
          </button>
        ))}
      </div>
      <div className="tabpanel" role="tabpanel" id="chPanel" aria-labelledby={`tab${n}`}>
        <div className="enter" key={n}>
          <div className="sketch"><svg viewBox="0 0 400 220" role="img" aria-label={`Concept sketch for ${title.toLowerCase()}`} dangerouslySetInnerHTML={{ __html: SKETCHES[n] }} /><small>Concept sketch of the response</small></div>
          <div className="answer-pair">
            <div><h4><Icon name="alert" />Challenge</h4><p className="small">{challenge}</p></div>
            <div><h4><Icon name="check" />Response</h4><p className="small">{response}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Screens with numbered notes ---------- */
type Screen = { readonly tab: string; readonly img: string; readonly alt: string; readonly spots: readonly (readonly [number, number, string, string])[] };
const SETS: Record<string, readonly Screen[]> = { wo: WO.screens, tmd: TM.dash, tmr: TM.record };

export function Showcase({ set, label }: { set: string; label: string }) {
  const screens = SETS[set];
  const [s, setS] = useState(0), [spot, setSpot] = useState(0);
  const v = screens[s], [, , title, text] = v.spots[spot];
  return (
    <div className="showcase" data-set={set}>
      <div className="toggle" role="group" aria-label={label}>
        {screens.map((x, k) => <button key={x.tab} type="button" data-screen={k} aria-pressed={k === s} onClick={() => { setS(k); setSpot(0); }}>{x.tab}</button>)}
      </div>
      <div className="showcase" data-stage style={{ width: "100%" }}>
        <div className="screen enter" key={s}>
          <div className="win"><Pic k={v.img} alt={v.alt} /></div>
          <div className="spot-layer">
            {v.spots.map(([x, y, t], k) => (
              <button key={t} type="button" className="spot" style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}
                data-spot={k} aria-pressed={k === spot} aria-label={`Note ${k + 1}: ${t}`} onClick={() => setSpot(k)}>{k + 1}</button>
            ))}
          </div>
        </div>
        <div className="callout" aria-live="polite"><span className="num" aria-hidden="true">{spot + 1}</span><span><b>{title}</b>{text}</span></div>
      </div>
    </div>
  );
}

/* ---------- Q-Clear: sign-up film strip ---------- */
export function Film() {
  const film = useRef<HTMLOListElement>(null);
  const move = (dir: number) => {
    const f = film.current;
    if (f) f.scrollBy({ left: dir * ((f.querySelector("li")?.offsetWidth ?? 0) + 28), behavior: smooth() });
  };
  return (
    <div className="stack">
      <ol className="film" tabIndex={0} aria-label="Sign-up screens" ref={film}>
        {QC.flow.map(([k, t, d, alt], n) => <li key={k}><div className="phone"><Pic k={k} alt={alt} /></div><b><span>{n + 1}</span>{t}</b><p>{d}</p></li>)}
      </ol>
      <div className="film-nav">
        <button type="button" data-film="-1" aria-label="Previous screens" onClick={() => move(-1)}><Icon name="left" /></button>
        <button type="button" data-film="1" aria-label="Next screens" onClick={() => move(1)}><Icon name="right" /></button>
      </div>
    </div>
  );
}

/* ---------- Q-Clear: scroll the phone to a part of the dashboard ---------- */
export function Tour() {
  const device = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const go = (f: number, n: number) => {
    setOn(n);
    const d = device.current;
    if (d) d.scrollTo({ top: f * (d.querySelector("img")?.clientHeight ?? 0), behavior: smooth() });
  };
  return (
    <div className="explore">
      <div>
        <div className="device" tabIndex={0} role="region" aria-label="Q-Clear dashboard, scrollable" ref={device}>
          <Pic k="qc_home" alt="The full Q-Clear dashboard: a personal QR code, then cards to record a visit, receive contact alerts, register details, share an address, add travel test results and a national ID, invite friends and read resources." />
        </div>
        <span className="hint">The screen scrolls</span>
      </div>
      <div className="tablist" role="group" aria-label="Parts of the dashboard">
        {QC.tour.map(([f, i, t], n) => <button key={t} type="button" data-tour={f} aria-pressed={n === on} onClick={() => go(f, n)}><Icon name={i} />{t}</button>)}
      </div>
    </div>
  );
}

/* ---------- TM-Lite: sign-up stepper, redrawn from the Figma frames ---------- */
type SignupField = readonly [string, string, number?];
function StepPanel({ i }: { i: number }) {
  const [title, why, fields, actions] = TM.signup[i];
  const field = ([label, hint, kind]: SignupField) => kind === 3
    ? <div className="f-check" key={label}><span aria-hidden="true" />{label}</div>
    : <div className="f" key={label}><span>{label}</span><div className={kind === 2 ? "box up" : "box"}>{kind === 2 && <Icon name="download" />}<em>{hint}</em>{kind === 1 && <Icon name="right" />}</div></div>;
  return (
    <div className="form-card enter">
      <p className="step-of">{i ? `Step ${i} of ${TM.signup.length - 1}` : "Before the steps"}</p>
      <h3>{title}</h3><p className="small muted">{why}</p>
      <div className="fields">{(fields as readonly SignupField[]).map(field)}</div>
      <div className="acts">{actions.map((a, n) => <span key={a} className={n === actions.length - 1 ? "go" : ""}>{a}</span>)}</div>
    </div>
  );
}

export function SignupStepper() {
  const [n, setN] = useState(0);
  return (
    <div className="stepper">
      <div className="steps" role="tablist" aria-label="Sign-up steps">
        {TM.signup.map(([t], k) => (
          <button key={t} type="button" role="tab" id={`st${k}`} aria-controls="stPanel" aria-selected={k === n} tabIndex={k === n ? 0 : -1} data-step={k}
            onClick={() => setN(k)} onKeyDown={e => arrow(e, k, TM.signup.length, setN)}>
            <span aria-hidden="true">{k || <Icon name="user" />}</span>{t}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="stPanel" aria-labelledby={`st${n}`}><StepPanel i={n} key={n} /></div>
    </div>
  );
}

/* ---------- UX research: questions, methods, and what each finding changed ---------- */
type ResearchData = {
  readonly questions: readonly string[];
  readonly methods: readonly (readonly [string, string, string])[];
  readonly insights: readonly (readonly [string, string])[];
  readonly test?: string;
};
export function Research({ data }: { data: ResearchData }) {
  return (
    <div className="research">
      <div className="rq">
        <h3>What I set out to learn</h3>
        <ul>{data.questions.map(q => <li key={q}>{q}</li>)}</ul>
      </div>
      <div>
        <h3>How</h3>
        <ul className="methods">{data.methods.map(([i, t, d]) => (
          <li key={t}><span className="badge"><Icon name={i} /></span><span><b>{t}</b><span className="small muted">{d}</span></span></li>
        ))}</ul>
      </div>
      <div>
        <h3>What I learned, and what it changed</h3>
        <ul className="insights js-draw">
          <li className="ins-head" aria-hidden="true"><span>Finding</span><span /><span>Design response</span></li>
          {data.insights.map(([heard, so], n) => (
            <li key={heard} style={{ "--d": n } as CSSProperties}>
              <p>{heard}</p>
              <span className="ins-arrow" aria-hidden="true"><Icon name="right" /></span>
              <p className="ins-so"><span className="sr-only">Design response: </span>{so}</p>
            </li>
          ))}
        </ul>
        {data.test && <p className="ins-next"><Icon name="flag" />{data.test}</p>}
      </div>
    </div>
  );
}

/* ---------- Personas: three people, one at a time ---------- */
type Persona = {
  readonly name: string; readonly initials: string; readonly role: string; readonly moment: string; readonly quote: string; readonly about: string;
  readonly facts: readonly (readonly [string, string])[]; readonly goals: readonly string[]; readonly pains: readonly string[];
  readonly needs: readonly (readonly [string, string])[]; readonly metrics: readonly string[];
};
/* The four parts of a persona, read left to right as one story: what hurts, what would help,
   what they are aiming for, and how they will know it worked. */
const STORY = [
  ["alert", "Pain points", "What gets in the way today", "pain"],
  ["layers", "Needs from the {p}", "What would help", "need"],
  ["target", "Goals", "What they want to achieve", "goal"],
  ["flag", "How success is measured", "How they will know it worked", "win"]
] as const;

export function Personas({ list, theme, id, product = "portal" }: { list: readonly Persona[]; theme: string; id: string; product?: string }) {
  const [n, setN] = useState(0);
  const p = list[n];
  return (
    <div className={`personas ${theme}`}>
      <div className="p-tabs" role="tablist" aria-label="Personas">
        {list.map((x, k) => (
          <button key={x.name} type="button" role="tab" id={`${id}-pt${k}`} aria-controls={`${id}-pp`} aria-selected={k === n} tabIndex={k === n ? 0 : -1}
            onClick={() => setN(k)} onKeyDown={e => arrow(e, k, list.length, setN)}>
            <span className="mono-av" aria-hidden="true">{x.initials}</span>
            <span><b>{x.name}</b><small>{x.role}</small></span>
          </button>
        ))}
      </div>
      <div className="p-panel" role="tabpanel" id={`${id}-pp`} aria-labelledby={`${id}-pt${n}`}>
        <div className="enter" key={n}>
          <div className="p-top">
            <div className="p-id">
              <span className="mono-av big" aria-hidden="true">{p.initials}</span>
              <h3>{p.name}</h3>
              <p className="muted">{p.role}</p>
              <dl className="p-facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
            <div className="p-voice">
              <p className="p-moment"><Icon name={/^\d|day /i.test(p.moment) ? "clock" : "shield"} />{p.moment}</p>
              <blockquote className={p.quote.length > 90 ? "p-quote long" : "p-quote"}>“{p.quote}”</blockquote>
              <p className="p-about">{p.about}</p>
            </div>
          </div>
          <ol className="p-story" aria-label={`${p.name}: from pain points to success`}>
            {STORY.map(([ic, title, q, k], n) => {
              const items = k === "pain" ? p.pains : k === "goal" ? p.goals : k === "win" ? p.metrics : p.needs.map(([, t]) => t);
              const icons = k === "need" ? p.needs.map(([i]) => i) : null;
              return (
                <li key={k} className={`ps ps-${k}`} style={{ "--d": n } as CSSProperties}>
                  <div className="ps-head"><span className="ps-ic"><Icon name={ic} /></span><span><h4>{title.replace("{p}", product)}</h4><small>{q}</small></span></div>
                  <ul>{items.map((t, i) => <li key={t}>{icons ? <Icon name={icons[i]} /> : <span className="ps-dot" aria-hidden="true" />}{t}</li>)}</ul>
                  {n < 3 && <span className="ps-to" aria-hidden="true"><Icon name="right" /></span>}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
