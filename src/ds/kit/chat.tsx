/* The AI chat template: a whole screen built only from Neev parts. A sidebar of conversations, a
   thread with the assistant's thinking, plan, sources and answer, and the full composer.
   Replies are written in advance and streamed, so the template shows every state without a model. */
import { useEffect, useRef, useState } from "react";
import { Icon } from "../../lib/icons";
import { IMG } from "../../data/images";
import { Orb, type OrbState } from "../../components/orb";
import { K } from "./k";
import { Tip } from "./base2";
import { AgentPlan, Composer, Thinking, WebSearch } from "./blocks";

type Block = { p: string } | { ul: string[] };
type Reply = { think: string[]; plan: { t: string; d: string }[]; web: boolean; body: Block[] };
type Turn = { who: "me"; text: string; files?: string[] } | { who: "ai"; r: Reply; shown: number; state: "think" | "stream" | "done" | "stopped"; vote?: "up" | "down" };
type Chat = { id: string; title: string; when: "Today" | "This week" | "Earlier"; turns: Turn[] };

const R_HEALTH: Reply = {
  think: ["The question is about health care experience", "Two case studies fit: TM-Lite and Q-Clear", "Pick the details a hiring manager would check first"],
  plan: [{ t: "Find the matching work", d: "TM-Lite, Q-Clear" }, { t: "Pull the outcomes", d: "From both case studies" }, { t: "Write the answer", d: "Two short paragraphs" }],
  web: false,
  body: [
    { p: "Yes, two projects. TM-Lite is an organ transplant portal that takes doctors and patients through the process step by step. I designed it with transplant coordinators, so every screen answers one question: what happens next, and who does it." },
    { p: "Q-Clear is a digital health passport with QR check-ins, made for a government rollout. Its main idea is that people keep control of their own health data:" },
    { ul: ["Personal data stays on the phone; a check-in shares only a pass or fail", "Three proto-personas, from a nurse to a traveller, shaped the first flows", "Two months from the brief to a tested prototype"] }
  ]
};
const R_SYSTEM: Reply = {
  think: ["They want to know how I build design systems", "Neev is the best example, and it is public", "Explain the decisions, not the inventory"],
  plan: [{ t: "Open the Neev docs", d: "Foundations and components" }, { t: "Check the sources", d: "4 sites" }, { t: "Write the answer", d: "Three points" }],
  web: true,
  body: [
    { p: "I start from decisions, not components. Neev, the system behind this site, writes each one down with the reason for it:" },
    { ul: ["Tokens are plain CSS custom properties, with a dark value for every one", "Components size themselves with container queries, so they fit a chat answer and a full page", "Every example in the docs is the live component, measured in your browser"] },
    { p: "Motion follows one rule: if it moves, it explains a change. Progress that doesn’t take focus is still announced to screen readers, which is what WCAG 2.2 asks for status messages." }
  ]
};
const R_DEFAULT: Reply = {
  think: ["This is a template preview", "Say what the template can show", "Point to the parts to try"],
  plan: [{ t: "Read the message", d: "A new question" }, { t: "Write the answer", d: "One paragraph" }],
  web: false,
  body: [
    { p: "This is the Neev AI chat template, so my replies are written in advance. Every state you see is real UI: the orb while I think, the plan while I work, sources when I search, and Stop while I write." },
    { ul: ["Ask about health care or design systems for a longer answer", "Press Stop while I write to keep what I have so far", "Rate an answer or copy it from the row under it"] }
  ]
};
const pick = (t: string) => (/health|medic|hospital|care/i.test(t) ? R_HEALTH : /system|token|component|neev/i.test(t) ? R_SYSTEM : R_DEFAULT);
const text = (b: Block[]) => b.map(x => ("p" in x ? x.p : x.ul.join("\n"))).join("\n\n");
const len = (b: Block[]) => b.reduce((a, x) => a + ("p" in x ? x.p.length : x.ul.join("").length), 0);

const SEED: Chat[] = [
  { id: "c1", title: "Health care work", when: "Today", turns: [{ who: "me", text: "Have you designed anything for health care?" }, { who: "ai", r: R_HEALTH, shown: len(R_HEALTH.body), state: "done" }] },
  { id: "c2", title: "How Neev is built", when: "Today", turns: [{ who: "me", text: "How do you build a design system?" }, { who: "ai", r: R_SYSTEM, shown: len(R_SYSTEM.body), state: "done", vote: "up" }] },
  { id: "c3", title: "Cinkal booking flow", when: "This week", turns: [] },
  { id: "c4", title: "Watch Out personas", when: "This week", turns: [] },
  { id: "c5", title: "Interview prep", when: "Earlier", turns: [] }
];
const STARTERS: [string, string, string][] = [
  ["pulse", "Health care work", "Have you designed anything for health care?"],
  ["layers", "Design systems", "How do you build a design system?"],
  ["shield", "Hard problems", "What was the hardest problem in Watch Out?"],
  ["chat", "Working together", "How do you work with engineers?"]
];

/* Draws a reply up to `shown` characters, so streaming never re-flows what is already on screen. */
function Body({ b, shown, live }: { b: Block[]; shown: number; live: boolean }) {
  let left = shown;
  const out = b.map((x, i) => {
    if (left <= 0) return null;
    if ("p" in x) { const s = x.p.slice(0, left); left -= x.p.length; return <p key={i}>{s}</p>; }
    const items = x.ul.map(li => { if (left <= 0) return null; const s = li.slice(0, left); left -= li.length; return s; }).filter(Boolean);
    return <ul key={i}>{items.map((s, j) => <li key={j}>{s}</li>)}</ul>;
  });
  return <div className="nv-ans" data-live={live}>{out}</div>;
}

export function AiChat() {
  const [chats, setChats] = useState(SEED);
  const [cur, setCur] = useState("c1");
  const [side, setSide] = useState(false);
  const [panel, setPanel] = useState(true);
  const [q, setQ] = useState("");
  const [note, setNote] = useState("");
  const timer = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);
  const chat = chats.find(c => c.id === cur)!;
  const last = [...chat.turns].reverse().find(t => t.who === "ai") as Extract<Turn, { who: "ai" }> | undefined;
  const busy = !!last && (last.state === "think" || last.state === "stream");
  const orb: OrbState = !last ? "idle" : last.state === "think" ? "thinking" : last.state === "stream" ? "speaking" : "idle";

  const patchLast = (f: (t: Extract<Turn, { who: "ai" }>) => Turn) => setChats(cs => cs.map(c => c.id !== cur ? c : { ...c, turns: c.turns.map((t, i) => (i === c.turns.length - 1 && t.who === "ai" ? f(t) : t)) }));
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { const s = scroller.current; if (s) s.scrollTop = s.scrollHeight; }, [chat.turns]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(""), 2200); return () => clearTimeout(t); }, [note]);

  const send = (t: string, files: string[] = []) => {
    const r = pick(t);
    const id = cur;
    setChats(cs => cs.map(c => c.id !== id ? c : {
      ...c, title: c.turns.length ? c.title : t.length > 32 ? `${t.slice(0, 30)}…` : t,
      turns: [...c.turns, { who: "me", text: t, files }, { who: "ai", r, shown: 0, state: "think" }]
    }));
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const total = len(r.body);
    timer.current = window.setTimeout(function stream(this: void, n = 0) {
      const next = reduce ? total : Math.min(total, n + 6);
      setChats(cs => cs.map(c => c.id !== id ? c : { ...c, turns: c.turns.map((tn, i) => (i === c.turns.length - 1 && tn.who === "ai" && (tn.state === "think" || tn.state === "stream") ? { ...tn, shown: next, state: next >= total ? "done" : "stream" } : tn)) }));
      if (next < total) timer.current = window.setTimeout(() => stream(next), 28);
    }, 2600);
  };
  const stop = () => { clearTimeout(timer.current); patchLast(t => ({ ...t, state: "stopped" })); };
  const newChat = () => {
    const empty = chats.find(c => !c.turns.length && c.when === "Today");
    if (empty) { setCur(empty.id); setSide(false); return; }
    const id = `n${chats.length + 1}`;
    setChats(cs => [{ id, title: "New chat", when: "Today", turns: [] }, ...cs]); setCur(id); setSide(false);
  };
  const groups = (["Today", "This week", "Earlier"] as const).map(g => [g, chats.filter(c => c.when === g && c.title.toLowerCase().includes(q.toLowerCase()))] as const).filter(([, cs]) => cs.length);

  return (
    <div className="nv-app" data-side={side} data-panel={panel && !!last}>
      <aside className="nv-app-side" aria-label="Conversations">
        <div className="nv-app-brand">
          <img className="ds-logo" src="/neev/app-icon.svg" alt="" width="28" height="28" /><b>Neev</b>
          <button type="button" className="nv-iconbtn nv-app-hide" aria-label="Close sidebar" onClick={() => setSide(false)}><K n="side" /></button>
        </div>
        <button type="button" className="nv-app-new" onClick={newChat}><Icon name="pen" />New chat<kbd>⌘ ⇧ O</kbd></button>
        <div className="nv-input nv-app-search"><Icon name="search" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search chats" aria-label="Search chats" /></div>
        <nav className="nv-app-list" aria-label="Recent chats">
          {groups.map(([g, cs]) => (
            <div key={g} role="group" aria-label={g}>
              <p>{g}</p>
              {cs.map(c => <button key={c.id} type="button" aria-current={c.id === cur ? "page" : undefined} onClick={() => { setCur(c.id); setSide(false); }}>{c.title}</button>)}
            </div>
          ))}
          {!groups.length && <p className="nv-empty">No chat called “{q}”.</p>}
        </nav>
        <div className="nv-app-me">
          <img src={IMG.avatar} alt="" /><span><b>Aman Thakur</b><span className="nv-small">Free plan, 12 of 50 today</span></span>
          <button type="button" className="nv-iconbtn" aria-label="Settings"><K n="gear" /></button>
        </div>
      </aside>
      <div className="nv-app-scrim" onClick={() => setSide(false)} aria-hidden="true" />

      <section className="nv-app-main" aria-label={chat.title}>
        <header className="nv-app-top">
          <button type="button" className="nv-iconbtn nv-app-menu" aria-label="Open sidebar" aria-expanded={side} onClick={() => setSide(true)}><K n="side" /></button>
          <h4>{chat.turns.length ? chat.title : "New chat"}</h4>
          <span className="nv-grow" />
          {last && <Tip text={panel ? "Hide details" : "Show details"}><button type="button" className="nv-iconbtn nv-app-ptog" aria-label="Details panel" aria-pressed={panel} onClick={() => setPanel(p => !p)}><K n="side" /></button></Tip>}
          <button type="button" className="btn ghost nv-app-share" aria-label="Share" disabled={!chat.turns.length} onClick={() => setNote("Link copied")}><K n="share" /><span className="nv-app-share-t">Share</span></button>
        </header>

        <div className="nv-app-thread" ref={scroller}>
          {!chat.turns.length ? (
            <div className="nv-app-empty">
              <Orb size={120} state="idle" label="Assistant, ready" />
              <h3>What would you like to know?</h3>
              <p className="nv-small">Ask about Aman’s work, process or the Neev design system.</p>
              <div className="nv-starters">
                {STARTERS.map(([ic, t, ask]) => <button key={t} type="button" onClick={() => send(ask)}><Icon name={ic} /><b>{t}</b><span>{ask}</span></button>)}
              </div>
            </div>
          ) : (
            <ol className="nv-turns" aria-label="Messages">
              {chat.turns.map((t, i) => t.who === "me" ? (
                <li key={i} className="nv-me">
                  {t.files?.length ? <ul className="nv-me-files">{t.files.map(f => <li key={f}><K n="file" />{f}</li>)}</ul> : null}
                  <p>{t.text}</p>
                </li>
              ) : (
                <li key={i} className="nv-ai" aria-busy={t.state === "think" || t.state === "stream"}>
                  <div className="nv-ai-who">
                    <Orb size={28} state={t.state === "think" ? "thinking" : t.state === "stream" ? "speaking" : "idle"} label="Neev" />
                    <b>Neev</b><span className="nv-small">{t.state === "think" ? "Thinking…" : t.state === "stream" ? "Writing…" : "Sample reply"}</span>
                  </div>
                  {t.state === "think"
                    ? <><Thinking live steps={t.r.think} secs={3} /><AgentPlan steps={t.r.plan} at={1} title="Working on it" /></>
                    : <Thinking steps={t.r.think} secs={3} />}
                  {t.r.web && t.state !== "think" && <WebSearch />}
                  {t.state !== "think" && <Body b={t.r.body} shown={t.shown} live={t.state === "stream"} />}
                  {t.state === "stopped" && <p className="nv-small nv-stopped"><Icon name="pause" />Stopped. The answer above is incomplete.</p>}
                  {(t.state === "done" || t.state === "stopped") && (
                    <div className="nv-ai-acts" role="group" aria-label="Answer actions">
                      <Tip text="Copy"><button type="button" className="nv-iconbtn" aria-label="Copy answer" onClick={() => { navigator.clipboard?.writeText(text(t.r.body)).catch(() => {}); setNote("Answer copied"); }}><Icon name="copy" /></button></Tip>
                      <Tip text="Good answer"><button type="button" className="nv-iconbtn" aria-label="Good answer" aria-pressed={t.vote === "up"} onClick={() => setChats(cs => cs.map(c => c.id !== cur ? c : { ...c, turns: c.turns.map((x, j) => (j === i && x.who === "ai" ? { ...x, vote: x.vote === "up" ? undefined : "up" } : x)) }))}><K n="up" /></button></Tip>
                      <Tip text="Bad answer"><button type="button" className="nv-iconbtn" aria-label="Bad answer" aria-pressed={t.vote === "down"} onClick={() => setChats(cs => cs.map(c => c.id !== cur ? c : { ...c, turns: c.turns.map((x, j) => (j === i && x.who === "ai" ? { ...x, vote: x.vote === "down" ? undefined : "down" } : x)) }))}><K n="down" /></button></Tip>
                      {i === chat.turns.length - 1 && <Tip text="Write it again"><button type="button" className="nv-iconbtn" aria-label="Regenerate" onClick={() => { const me = chat.turns[i - 1]; if (me?.who === "me") { setChats(cs => cs.map(c => c.id !== cur ? c : { ...c, turns: c.turns.slice(0, -2) })); setTimeout(() => send(me.text)); } }}><K n="refresh" /></button></Tip>}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="nv-app-compose">
          <Composer busy={busy} onStop={stop} onSend={(t, a) => send(t, a.map(x => x.name))} placeholder={chat.turns.length ? "Ask a follow-up" : "Ask about my work"} compact />
          <p className="nv-small nv-center">Template preview. Replies are written in advance, not generated.</p>
        </div>
        <p className="nv-app-note" role="status" aria-live="polite" data-on={!!note}>{note}</p>
      </section>

      {last && (
        <aside className="nv-app-panel" aria-label="Answer details">
          <div className="nv-app-panel-h"><b>Details</b><button type="button" className="nv-x nv-x-s" aria-label="Close details" onClick={() => setPanel(false)}><Icon name="close" /></button></div>
          <div className="nv-app-orb"><Orb size={96} state={orb} label={`Assistant ${orb === "idle" ? "ready" : orb}`} /><span>{orb === "thinking" ? "Thinking" : orb === "speaking" ? "Writing" : "Ready"}</span></div>
          <AgentPlan steps={last.r.plan} at={last.state === "think" ? 1 : last.state === "done" ? last.r.plan.length : last.r.plan.length - 1} title="Steps" />
          <div className="nv-app-facts">
            <p><span>Model</span><b>Neev Fast</b></p>
            <p><span>Sources</span><b>{last.r.web ? "4 websites" : "Case studies only"}</b></p>
            <p><span>Length</span><b className="nv-num">{last.shown} characters</b></p>
          </div>
        </aside>
      )}
    </div>
  );
}
