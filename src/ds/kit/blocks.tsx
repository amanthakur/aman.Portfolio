/* Neev blocks: larger pieces built from the base components, most of them for AI products. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "../../lib/icons";
import { Orb } from "../../components/orb";
import { K, roveKeys, useDismiss, type Item } from "./k";
import { Av } from "./base1";
import { Sw } from "./base2";

/* ---------- Agent thinking ---------- */
export function Thinking({ live = false, steps, secs }: { live?: boolean; steps: string[]; secs: number }) {
  const [open, setOpen] = useState(live);
  const [n, setN] = useState(live ? 1 : steps.length);
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setN(v => (v >= steps.length ? 1 : v + 1)), 1100);
    return () => clearInterval(t);
  }, [live, steps.length]);
  return (
    <div className="nv-think" data-live={live}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {live ? <Orb size={20} state="thinking" label="Thinking" /> : <Icon name="spark" />}
        <span className={live ? "nv-shimmer" : undefined}>{live ? "Thinking" : `Thought for ${secs} seconds`}</span>
        <K n="chevD" />
      </button>
      <div className="nv-acc-panel" data-open={open} inert={!open}>
        <div><ol className="nv-think-steps">{steps.slice(0, n).map((s, i) => <li key={s} data-now={live && i === n - 1}>{s}</li>)}</ol></div>
      </div>
    </div>
  );
}
function AgentThinking() {
  const steps = ["Reading the question: the visitor wants health care work", "Two case studies match: Q-Clear and TM-Lite", "Checking which one shows research with doctors", "Writing a short answer with both links"];
  return <div className="nv-stack-y" style={{ width: "100%" }}><Thinking live steps={steps} secs={6} /><Thinking steps={steps} secs={6} /></div>;
}

/* ---------- Agent progress ---------- */
type Step = { t: string; d: string };
export function AgentPlan({ steps, at, title = "Plan" }: { steps: Step[]; at: number; title?: string }) {
  return (
    <div className="nv-plan">
      <div className="nv-plan-h"><b>{title}</b><span className="nv-num">{Math.min(at, steps.length)} of {steps.length}</span></div>
      <div className="nv-bar"><i style={{ width: `${(Math.min(at, steps.length) / steps.length) * 100}%` }} /></div>
      <ol>
        {steps.map((s, i) => {
          const st = i < at ? "done" : i === at ? "now" : "next";
          return (
            <li key={s.t} data-state={st} aria-current={st === "now" ? "step" : undefined}>
              <i aria-hidden="true">{st === "done" ? <Icon name="check" /> : st === "now" ? <span className="nv-spin" /> : null}</i>
              <span><b>{s.t}</b>{st !== "next" && <span className="nv-small">{st === "done" ? s.d : "Working…"}</span>}</span>
              <span className="sr-only">{st === "done" ? "done" : st === "now" ? "in progress" : "not started"}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
const PLAN: Step[] = [
  { t: "Read the brief", d: "Health care, AI triage, 6-week timeline" },
  { t: "Search past work", d: "Found TM-Lite and Q-Clear" },
  { t: "Draft the reply", d: "Three paragraphs, two links" },
  { t: "Attach the CV", d: "aman-thakur-cv.pdf, 240 KB" }
];
function AgentProgress() {
  const [at, setAt] = useState(1);
  useEffect(() => { const t = setInterval(() => setAt(a => (a >= PLAN.length ? 0 : a + 1)), 1600); return () => clearInterval(t); }, []);
  return <AgentPlan steps={PLAN} at={at} title="Replying to a recruiter" />;
}

/* ---------- Agent limits ---------- */
function AgentLimits() {
  const rows: [string, number, number, string][] = [["Messages", 38, 50, "Resets at 6:00 pm"], ["Web searches", 9, 10, "Resets tomorrow"], ["File uploads", 2, 20, "Resets on 1 January"]];
  return (
    <div className="nv-card nv-limits">
      <div className="nv-plan-h"><b>Your usage</b><span className="nv-tag">Free plan</span></div>
      {rows.map(([n, u, m, r]) => {
        const p = u / m;
        return (
          <div key={n} className="nv-limit">
            <div className="nv-meter-h"><span>{n}</span><span className="nv-num">{u} / {m}</span></div>
            <div className="nv-bar" data-tone={p >= .9 ? "err" : p >= .7 ? "warn" : undefined} role="meter" aria-label={n} aria-valuenow={u} aria-valuemin={0} aria-valuemax={m}><i style={{ width: `${p * 100}%` }} /></div>
            <span className="nv-small">{p >= .9 ? `Almost used up. ${r}` : r}</span>
          </div>
        );
      })}
      <button type="button" className="btn primary">See plans</button>
    </div>
  );
}

/* ---------- Composer, with every part ---------- */
type Att = { name: string; kind: "image" | "file"; size: string; up?: boolean };
const MODELS: [string, string][] = [["Neev Fast", "Quick answers"], ["Neev Deep", "Takes longer, thinks harder"], ["Neev Vision", "Reads images and files"]];
export function Composer({ busy = false, onSend, onStop, placeholder = "Ask about my work", initial = [], compact = false }: {
  busy?: boolean; onSend?: (t: string, a: Att[]) => void; onStop?: () => void; placeholder?: string; initial?: Att[]; compact?: boolean;
}) {
  const [v, setV] = useState("");
  const [atts, setAtts] = useState<Att[]>(initial);
  const [model, setModel] = useState(0);
  const [mOpen, setMOpen] = useState(false);
  const [web, setWeb] = useState(true);
  const [mic, setMic] = useState(false);
  const ta = useRef<HTMLTextAreaElement>(null), file = useRef<HTMLInputElement>(null), mWrap = useRef<HTMLDivElement>(null);
  useDismiss(mOpen, [mWrap], () => setMOpen(false));
  useEffect(() => { const t = ta.current; if (t) { t.style.height = "auto"; t.style.height = `${Math.min(t.scrollHeight, 180)}px`; } }, [v]);
  const send = () => { if (!v.trim() || busy) return; onSend?.(v.trim(), atts); setV(""); setAtts([]); };
  return (
    <div className="nv-composer" data-busy={busy}>
      {atts.length > 0 && (
        <ul className="nv-atts" aria-label="Attachments">
          {atts.map(a => (
            <li key={a.name} className="nv-att" data-kind={a.kind}>
              <span className="nv-att-ic">{a.kind === "image" ? <K n="image" /> : <K n="file" />}</span>
              <span><b>{a.name}</b><span className="nv-small">{a.up ? "Uploading…" : a.size}</span></span>
              {a.up && <span className="nv-spin" aria-hidden="true" />}
              <button type="button" className="nv-x nv-x-s" aria-label={`Remove ${a.name}`} onClick={() => setAtts(x => x.filter(y => y !== a))}><Icon name="close" /></button>
            </li>
          ))}
        </ul>
      )}
      <textarea ref={ta} rows={1} value={v} placeholder={mic ? "Listening… speak now" : placeholder} aria-label="Message"
        onChange={e => setV(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }} />
      <div className="nv-composer-bar">
        <input ref={file} type="file" multiple className="sr-only" tabIndex={-1} onChange={e => {
          const fs = [...(e.target.files ?? [])].map(f => ({ name: f.name, kind: (f.type.startsWith("image") ? "image" : "file") as Att["kind"], size: `${Math.max(1, Math.round(f.size / 1e3))} KB`, up: true }));
          setAtts(a => [...a, ...fs]); e.target.value = "";
          setTimeout(() => setAtts(a => a.map(x => ({ ...x, up: false }))), 1200);
        }} />
        <button type="button" className="nv-iconbtn" aria-label="Attach files" onClick={() => file.current?.click()}><K n="attach" /></button>
        <button type="button" className="nv-pill" aria-pressed={web} aria-label="Search the web" onClick={() => setWeb(w => !w)}><K n="globe2" />{!compact && <span className="nv-pill-txt">Search the web</span>}</button>
        <div className="nv-dd nv-model" ref={mWrap}>
          <button type="button" className="nv-pill" aria-haspopup="menu" aria-expanded={mOpen} onClick={() => setMOpen(o => !o)}>{MODELS[model][0]}<K n="chevD" /></button>
          {mOpen && (
            <div className="nv-menu nv-pop nv-pop-up" role="menu" aria-label="Model" onKeyDown={e => roveKeys(e, [...e.currentTarget.querySelectorAll<HTMLElement>("[role=menuitemradio]")])}>
              {MODELS.map(([n, d], i) => (
                <button key={n} type="button" role="menuitemradio" aria-checked={model === i} autoFocus={model === i} onClick={() => { setModel(i); setMOpen(false); }}>
                  {model === i ? <Icon name="check" /> : <i className="nv-gap" />}<span><b>{n}</b><span className="nv-small">{d}</span></span>
                </button>
              ))}
            </div>
          )}
        </div>
        <span className="nv-grow" />
        <button type="button" className="nv-iconbtn nv-mic" aria-label={mic ? "Stop dictation" : "Dictate"} aria-pressed={mic} onClick={() => setMic(m => !m)}><K n="mic" /></button>
        {busy
          ? <button type="button" className="send nv-stop" aria-label="Stop answering" onClick={onStop}><K n="stop" /></button>
          : <button type="button" className="send" aria-label="Send" disabled={!v.trim()} onClick={send}><Icon name="send" /></button>}
      </div>
    </div>
  );
}
function ComposerFull() {
  const [sent, setSent] = useState("");
  return <div className="nv-stack-y" style={{ width: "100%" }}><Composer onSend={t => setSent(t)} />{sent && <p className="nv-small" role="status">Sent: “{sent}”</p>}</div>;
}
function ComposerAttachments() {
  return <Composer initial={[{ name: "persona-board.png", kind: "image", size: "820 KB" }, { name: "research-notes.pdf", kind: "file", size: "1.2 MB" }, { name: "interview-3.m4a", kind: "file", size: "", up: true }]} placeholder="What should I look for in these?" />;
}
function ComposerLoader() {
  const [busy, setBusy] = useState(true);
  const lines = ["Reading 3 files", "Comparing the personas", "Writing the summary"];
  const [i, setI] = useState(0);
  useEffect(() => { if (!busy) return; const t = setInterval(() => setI(v => (v + 1) % lines.length), 1400); return () => clearInterval(t); }, [busy, lines.length]);
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      {busy
        ? <p className="nv-loader" role="status"><Orb size={24} state="thinking" label="Working" /><span className="nv-shimmer">{lines[i]}</span></p>
        : <p className="nv-loader" role="status"><Icon name="pause" />Stopped. Your message is back in the box.</p>}
      <Composer busy={busy} onStop={() => setBusy(false)} onSend={() => setBusy(true)} />
    </div>
  );
}

/* ---------- Web search ---------- */
const SOURCES: [string, string, string][] = [
  ["nngroup.com", "Usability heuristics for AI interfaces", "Explaining what an AI is doing builds the right amount of trust."],
  ["w3.org", "WCAG 2.2: Status messages", "Messages that don’t take focus must be announced to screen readers."],
  ["material.io", "Progress indicators", "Use determinate progress when the length of a task is known."],
  ["developer.apple.com", "Generative AI, Human Interface Guidelines", "Help people understand and refine what the model produced."]
];
export function WebSearch({ open: start = false }: { open?: boolean }) {
  const [open, setOpen] = useState(start);
  return (
    <div className="nv-web">
      <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="nv-favs" aria-hidden="true">{SOURCES.slice(0, 3).map(([d]) => <i key={d}>{d[0].toUpperCase()}</i>)}</span>
        Searched {SOURCES.length} sites<K n="chevD" />
      </button>
      <div className="nv-acc-panel" data-open={open} inert={!open}>
        <div><ol className="nv-web-list">
          {SOURCES.map(([d, t, s], i) => (
            <li key={d}><a href={`https://${d}`} target="_blank" rel="noreferrer"><i aria-hidden="true">{d[0].toUpperCase()}</i><span><b>{t}</b><span className="nv-small">{d}. {s}</span></span><span className="nv-cite" aria-label={`Source ${i + 1}`}>{i + 1}</span></a></li>
          ))}
        </ol></div>
      </div>
    </div>
  );
}
function WebSearchDemo() {
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <WebSearch />
      <p className="nv-answer-p">Show people what the assistant is doing while it works, and say plainly when it is guessing <a className="nv-cite" href="#k-web-search" aria-label="Source 1">1</a>. Progress that doesn’t take focus should still be announced to screen readers <a className="nv-cite" href="#k-web-search" aria-label="Source 2">2</a>.</p>
    </div>
  );
}

/* ---------- Task list ---------- */
type Task = { t: string; done: boolean; p: "High" | "Medium" | "Low"; due: string };
function TaskList() {
  const [ts, setTs] = useState<Task[]>([
    { t: "Send Q-Clear personas to the ministry team", done: false, p: "High", due: "Today" },
    { t: "Usability test, round 2: booking flow", done: false, p: "Medium", due: "Fri" },
    { t: "Export the Neev tokens for engineering", done: true, p: "Low", due: "Mon" }
  ]);
  const [v, setV] = useState("");
  const left = ts.filter(t => !t.done).length;
  return (
    <div className="nv-card nv-tasks">
      <div className="nv-plan-h"><b>This week</b><span className="nv-small">{left} left</span></div>
      <ul>
        {ts.map((t, i) => (
          <li key={t.t} data-done={t.done}>
            <label className="nv-check"><input type="checkbox" checked={t.done} onChange={() => setTs(x => x.map((y, j) => (j === i ? { ...y, done: !y.done } : y)))} /><span>{t.t}</span></label>
            <span className={`nv-tag nv-tag-${t.p.toLowerCase()}`}>{t.p}</span>
            <span className="nv-small nv-due">{t.due}</span>
          </li>
        ))}
      </ul>
      <form className="nv-input" onSubmit={e => { e.preventDefault(); if (v.trim()) { setTs(x => [...x, { t: v.trim(), done: false, p: "Medium", due: "Next week" }]); setV(""); } }}>
        <Icon name="plus" /><input value={v} onChange={e => setV(e.target.value)} placeholder="Add a task" aria-label="New task" />
      </form>
    </div>
  );
}

/* ---------- Stat cards ---------- */
function Spark({ d, tone }: { d: number[]; tone: string }) {
  const max = Math.max(...d), min = Math.min(...d);
  const pts = d.map((v, i) => `${(i / (d.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 24}`).join(" ");
  return <svg className="nv-spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points={pts} style={{ stroke: tone }} /><polygon points={`0,30 ${pts} 100,30`} style={{ fill: tone }} /></svg>;
}
function StatCards() {
  const s: [string, string, string, boolean, number[], string][] = [
    ["Visitors", "4,212", "+18%", true, [3, 4, 3.5, 5, 4.8, 6, 7.2], "var(--accent)"],
    ["Questions asked", "1,086", "+9%", true, [5, 4, 6, 5.5, 6, 6.4, 7], "#e0447c"],
    ["Time on case studies", "3m 40s", "−6%", false, [7, 6.5, 6.8, 6, 5.8, 6.1, 5.6], "#1f8a8a"]
  ];
  return (
    <div className="nv-stats">
      {s.map(([n, v, c, up, d, tone]) => (
        <div key={n} className="nv-card nv-stat">
          <span className="nv-small">{n}</span>
          <b className="nv-stat-v nv-num">{v}</b>
          <span className="nv-delta" data-up={up}><K n={up ? "trendUp" : "trendDown"} />{c}<span className="nv-small"> vs last month</span></span>
          <Spark d={d} tone={tone} />
        </div>
      ))}
    </div>
  );
}

/* ---------- Notification centre ---------- */
type Nt = { who: string; tone: string; what: string; when: string; read: boolean; mention?: boolean };
function NotificationCenter() {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState<"all" | "mentions">("all");
  const [ns, setNs] = useState<Nt[]>([
    { who: "Simran Kaur", tone: "pink", what: "mentioned you on the booking flow: “Can the OTP screen take a pasted code?”", when: "2 min", read: false, mention: true },
    { who: "Rohit Malhotra", tone: "mint", what: "approved Cinkal checkout v3", when: "1 h", read: false },
    { who: "Kristen Clarke", tone: "lav", what: "shared Q-Clear usability notes", when: "Yesterday", read: true }
  ]);
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(open, [wrap], () => setOpen(false));
  const unread = ns.filter(n => !n.read).length;
  const shown = ns.filter(n => tab === "all" || n.mention);
  return (
    <div className="nv-dd" ref={wrap}>
      <button type="button" className="nv-iconbtn nv-bell" aria-label={`Notifications, ${unread} unread`} aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <Icon name="bell" />{unread > 0 && <i className="nv-badge-dot nv-num" aria-hidden="true">{unread}</i>}
      </button>
      {open && (
        <div className="nv-pop nv-nc" role="dialog" aria-label="Notifications">
          <div className="nv-nc-h">
            <b>Notifications</b>
            <button type="button" className="nv-linkbtn" disabled={!unread} onClick={() => setNs(x => x.map(n => ({ ...n, read: true })))}>Mark all as read</button>
          </div>
          <div className="nv-bgroup nv-bgroup-s" role="group" aria-label="Show">
            <button type="button" aria-pressed={tab === "all"} onClick={() => setTab("all")}>All</button>
            <button type="button" aria-pressed={tab === "mentions"} onClick={() => setTab("mentions")}>Mentions</button>
          </div>
          <ul>
            {shown.map(n => (
              <li key={n.what} data-read={n.read}>
                <button type="button" onClick={() => setNs(x => x.map(y => (y === n ? { ...y, read: true } : y)))}>
                  <Av name={n.who} tone={n.tone} size={32} />
                  <span><b>{n.who}</b> {n.what}<span className="nv-small">{n.when}</span></span>
                  {!n.read && <i className="nv-unread" aria-label="Unread" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ---------- Auth card ---------- */
function AuthCard() {
  const [show, setShow] = useState(false);
  return (
    <form className="nv-card nv-auth" onSubmit={e => e.preventDefault()} aria-labelledby="nv-auth-t">
      <img className="ds-logo nv-auth-mark" src="/neev/app-icon.svg" alt="" width="40" height="40" />
      <h4 id="nv-auth-t">Sign in to Neev</h4>
      <p className="nv-small">Sample screen. Nothing you type here is sent.</p>
      <button type="button" className="nv-soc"><Icon name="github" />Continue with GitHub</button>
      <div className="nv-hr-label" role="separator" aria-label="or"><span>or</span></div>
      <div className="nv-field"><label htmlFor="nv-au-e">Email</label><div className="nv-input"><input id="nv-au-e" type="email" autoComplete="off" placeholder="you@studio.com" /></div></div>
      <div className="nv-field">
        <div className="nv-meter-h"><label htmlFor="nv-au-p">Password</label><a className="nv-link nv-small" href="#k-auth-card">Forgot it?</a></div>
        <div className="nv-input"><input id="nv-au-p" type={show ? "text" : "password"} autoComplete="off" /><button type="button" className="nv-linkbtn" aria-pressed={show} onClick={() => setShow(s => !s)}>{show ? "Hide" : "Show"}</button></div>
      </div>
      <button type="submit" className="btn primary">Sign in</button>
      <p className="nv-small nv-center">New here? <a className="nv-link" href="#k-auth-card">Create an account</a></p>
    </form>
  );
}

/* ---------- Settings modal ---------- */
function SettingsModal() {
  const dlg = useRef<HTMLDialogElement>(null);
  const tabs: [string, string][] = [["general", "General"], ["notif", "Notifications"], ["privacy", "Privacy"]];
  const [tab, setTab] = useState("general");
  const [s, setS] = useState({ a: true, b: false, c: true, d: false, e: true });
  const set = (k: keyof typeof s) => (v: boolean) => setS(x => ({ ...x, [k]: v }));
  const body: Record<string, ReactNode> = {
    general: <><Sw label="Show the AI orb" hint="Beside each answer" on={s.a} set={set("a")} /><Sw label="Send with Enter" hint="Shift+Enter adds a new line" on={s.c} set={set("c")} /></>,
    notif: <><Sw label="Email digest" hint="Every Monday" on={s.b} set={set("b")} /><Sw label="Mentions" hint="When someone tags you" on={s.e} set={set("e")} /></>,
    privacy: <><Sw label="Keep chat history" hint="Deleted after 30 days when off" on={!s.d} set={v => set("d")(!v)} /><button type="button" className="btn nv-btn-danger">Delete all chats</button></>
  };
  return (
    <>
      <button type="button" className="btn" onClick={() => dlg.current?.showModal()}><K n="gear" />Open settings</button>
      <dialog ref={dlg} className="nv-dialog nv-settings" aria-labelledby="nv-set-t" onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <header><h4 id="nv-set-t">Settings</h4><button type="button" className="nv-x" aria-label="Close settings" onClick={() => dlg.current?.close()}><Icon name="close" /></button></header>
        <div className="nv-settings-in">
          <div role="tablist" aria-orientation="vertical" aria-label="Settings sections" className="nv-vtabs" onKeyDown={e => roveKeys(e, [...e.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")])}>
            {tabs.map(([k, n]) => <button key={k} type="button" role="tab" id={`nv-st-${k}`} aria-selected={tab === k} aria-controls="nv-st-p" tabIndex={tab === k ? 0 : -1} onClick={() => setTab(k)} onFocus={() => setTab(k)}>{n}</button>)}
          </div>
          <div role="tabpanel" id="nv-st-p" aria-labelledby={`nv-st-${tab}`} className="nv-stack-y nv-switches">{body[tab]}</div>
        </div>
      </dialog>
    </>
  );
}

/* ---------- Data table ---------- */
type Row = { name: string; role: string; city: string; sessions: number; status: "Active" | "Invited" | "Paused" };
const ROWS: Row[] = [
  { name: "Simran Kaur", role: "Product designer", city: "Chandigarh", sessions: 42, status: "Active" },
  { name: "Rohit Malhotra", role: "Engineer", city: "Mohali", sessions: 18, status: "Active" },
  { name: "Kristen Clarke", role: "Researcher", city: "Bridgetown", sessions: 7, status: "Invited" },
  { name: "Dr. Kavita Rao", role: "Clinical lead", city: "Bengaluru", sessions: 25, status: "Paused" },
  { name: "Anjali Thomas", role: "Coordinator", city: "Kochi", sessions: 33, status: "Active" }
];
function DataTable() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<[keyof Row, 1 | -1]>(["sessions", -1]);
  const [sel, setSel] = useState<string[]>([]);
  const rows = useMemo(() => ROWS.filter(r => `${r.name} ${r.role} ${r.city}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (a[sort[0]] > b[sort[0]] ? 1 : -1) * sort[1]), [q, sort]);
  const th = (k: keyof Row, n: string, r = false) => (
    <th scope="col" className={r ? "nv-r" : undefined} aria-sort={sort[0] === k ? (sort[1] === 1 ? "ascending" : "descending") : undefined}>
      <button type="button" onClick={() => setSort(s => [k, s[0] === k ? (-s[1] as 1 | -1) : 1])}>{n}<K n={sort[0] === k ? (sort[1] === 1 ? "chevU" : "chevD") : "sort"} /></button>
    </th>
  );
  const allOn = rows.length > 0 && rows.every(r => sel.includes(r.name));
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <div className="nv-dt-bar">
        <div className="nv-input"><Icon name="search" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter people" aria-label="Filter people" /></div>
        <span className="nv-small" role="status">{sel.length ? `${sel.length} selected` : `${rows.length} people`}</span>
        {sel.length > 0 && <button type="button" className="btn ghost" onClick={() => setSel([])}>Clear</button>}
      </div>
      <div className="nv-table-wrap" tabIndex={0} role="region" aria-label="Team">
        <table className="nv-table nv-dt">
          <thead><tr>
            <th scope="col" className="nv-dt-check"><input type="checkbox" aria-label="Select all rows" checked={allOn} onChange={() => setSel(allOn ? [] : rows.map(r => r.name))} /></th>
            {th("name", "Name")}{th("role", "Role")}{th("city", "City")}{th("sessions", "Sessions", true)}{th("status", "Status")}
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.name} aria-selected={sel.includes(r.name)}>
                <td className="nv-dt-check"><input type="checkbox" aria-label={`Select ${r.name}`} checked={sel.includes(r.name)} onChange={() => setSel(s => (s.includes(r.name) ? s.filter(x => x !== r.name) : [...s, r.name]))} /></td>
                <th scope="row"><span className="nv-dt-name"><Av name={r.name} tone="lav" size={28} />{r.name}</span></th>
                <td>{r.role}</td><td>{r.city}</td><td className="nv-r nv-num">{r.sessions}</td>
                <td><span className={`nv-status nv-status-${r.status.toLowerCase()}`}>{r.status}</span></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} className="nv-empty">No one matches “{q}”.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Questionnaire ---------- */
const QS: [string, string[]][] = [
  ["What are you hiring for?", ["A product designer", "A design system", "AI product work", "Just looking"]],
  ["How big is the team?", ["Just me", "2 to 10", "11 to 50", "More than 50"]],
  ["When would you like to start?", ["This month", "Next quarter", "Not sure yet"]]
];
function Questionnaire() {
  const [i, setI] = useState(0);
  const [a, setA] = useState<string[]>([]);
  const done = i >= QS.length;
  return (
    <div className="nv-card nv-quiz">
      <div className="nv-plan-h"><span className="nv-small">{done ? "Done" : `Question ${i + 1} of ${QS.length}`}</span>{i > 0 && !done && <button type="button" className="nv-linkbtn" onClick={() => setI(i - 1)}>Back</button>}</div>
      <div className="nv-bar"><i style={{ width: `${(Math.min(i, QS.length) / QS.length) * 100}%` }} /></div>
      {done ? (
        <div className="nv-quiz-done" role="status">
          <Orb size={56} state="speaking" label="Assistant" />
          <h4>Thanks. Here’s what I heard.</h4>
          <ul>{a.map((x, j) => <li key={j}><span className="nv-small">{QS[j][0]}</span>{x}</li>)}</ul>
          <button type="button" className="btn ghost" onClick={() => { setI(0); setA([]); }}>Start again</button>
        </div>
      ) : (
        <fieldset key={i}>
          <legend><h4>{QS[i][0]}</h4></legend>
          <div className="nv-quiz-opts">
            {QS[i][1].map(o => (
              <button key={o} type="button" aria-pressed={a[i] === o} onClick={() => { setA(x => { const n = [...x]; n[i] = o; return n; }); setTimeout(() => setI(i + 1), 220); }}>{o}</button>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}

/* ---------- Agent creator ---------- */
function AgentCreator() {
  const [name, setName] = useState("Portfolio guide");
  const [tools, setTools] = useState(["Search the web", "Read files"]);
  const all = ["Search the web", "Read files", "Send email", "Book meetings"];
  return (
    <div className="nv-creator">
      <div className="nv-stack-y">
        <div className="nv-field"><label htmlFor="nv-ag-n">Name</label><div className="nv-input"><input id="nv-ag-n" value={name} onChange={e => setName(e.target.value)} /></div></div>
        <div className="nv-field"><label htmlFor="nv-ag-i">What should it do?</label><textarea id="nv-ag-i" className="nv-textarea" rows={3} defaultValue="Answer questions about Aman’s case studies. Link to the case study each answer comes from. Say so when you don’t know." /></div>
        <fieldset className="nv-checks"><legend>It can</legend>
          {all.map(t => <label key={t} className="nv-check"><input type="checkbox" checked={tools.includes(t)} onChange={() => setTools(x => (x.includes(t) ? x.filter(y => y !== t) : [...x, t]))} /><span>{t}</span>{(t === "Send email" || t === "Book meetings") && <span className="nv-tag">Asks first</span>}</label>)}
        </fieldset>
      </div>
      <div className="nv-creator-prev" aria-label="Preview">
        <Orb size={72} state="idle" label={`${name || "New agent"} preview`} />
        <b>{name || "New agent"}</b>
        <span className="nv-small">{tools.length ? tools.join(", ") : "No tools. Answers from what it knows."}</span>
        <button type="button" className="btn primary">Create agent</button>
      </div>
    </div>
  );
}

export const BLOCKS: Item[] = [
  { id: "agent-thinking", name: "Agent thinking", desc: "The assistant’s working, in plain sentences. Open while it thinks, folded to one line when the answer arrives.", demo: () => <AgentThinking /> },
  { id: "agent-progress", name: "Agent progress", desc: "A plan the assistant follows, step by step, with what each finished step produced.", demo: () => <AgentProgress /> },
  { id: "agent-limits", name: "Agent limits", desc: "How much of each allowance is used and when it resets. Turns amber at 70% and red at 90%.", demo: () => <AgentLimits /> },
  { id: "agent-creator", name: "Agent creator", desc: "Name an agent, say what it does, pick what it can touch. Actions that reach other people ask first.", demo: () => <AgentCreator />, wide: true },
  { id: "composer-panel", name: "Composer", desc: "The full message box: attach, web search, model, dictation and send. Enter sends, Shift+Enter adds a line.", demo: () => <ComposerFull />, wide: true },
  { id: "composer-attachments", name: "Composer attachments", desc: "Files ride above the text as cards with their size, upload state and a remove button.", demo: () => <ComposerAttachments />, wide: true },
  { id: "composer-loader", name: "Composer loader", desc: "While the assistant works, Send becomes Stop and a line above says what it is doing.", demo: () => <ComposerLoader />, wide: true },
  { id: "web-search", name: "Web search", desc: "The sites an answer used, folded under one line, numbered to match the citations in the text.", demo: () => <WebSearchDemo />, wide: true },
  { id: "task-list", name: "Task list", desc: "Things to do, with priority and a due day. Type at the bottom to add one.", demo: () => <TaskList /> },
  { id: "stat-cards", name: "Stat cards", desc: "One number, how it changed, and its shape over time.", demo: () => <StatCards />, wide: true },
  { id: "notification-center", name: "Notification centre", desc: "Everything that happened while you were away, behind the bell. Mentions get their own filter.", demo: () => <div className="nv-nc-demo"><NotificationCenter /></div> },
  { id: "auth-card", name: "Auth card", desc: "Sign in with another account or an email. The password can be shown while typing.", demo: () => <AuthCard /> },
  { id: "settings-modal", name: "Settings modal", desc: "Settings grouped by section, with a vertical tab list. Each switch saves at once.", demo: () => <SettingsModal /> },
  { id: "data-table", name: "Data table", desc: "A table you can filter, sort by any column and select rows in.", demo: () => <DataTable />, wide: true },
  { id: "questionnaire", name: "Questionnaire", desc: "One question at a time, a tap to answer, and a summary at the end.", demo: () => <Questionnaire /> }
];
