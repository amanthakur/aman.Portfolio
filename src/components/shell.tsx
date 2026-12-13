/* The frame around the content: splash, side menu, top bar and the question composer. */
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { CONFIG } from "../data/content";
import { IMG } from "../data/images";
import { Icon } from "../lib/icons";
import { calm, decode } from "../lib/motion";
import { applyTheme, useTheme } from "../lib/theme";
import { useApp, type View } from "../state";
import { CHIP, matchQuestion } from "./topics";
import type { Match } from "../lib/answer";
import { DotField } from "./ui";

/* A pill that slides to whichever item in the group is selected. */
export function useIndicator(group: RefObject<HTMLElement | null>, pill: RefObject<HTMLSpanElement | null>, selector: string) {
  useLayoutEffect(() => {
    const g = group.current, p = pill.current;
    if (!g || !p) return;
    const place = () => {
      const on = g.querySelector<HTMLElement>(selector);
      if (!on || !on.offsetParent) { p.style.opacity = "0"; return; }
      p.style.opacity = "1";
      p.style.width = on.offsetWidth + "px";
      p.style.height = on.offsetHeight + "px";
      p.style.transform = `translate(${on.offsetLeft}px,${on.offsetTop}px)`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(g);
    const mo = new MutationObserver(place);
    mo.observe(g, { subtree: true, attributes: true, attributeFilter: ["aria-current", "aria-pressed"] });
    const raf = requestAnimationFrame(() => g.classList.add("pill-ready"));
    return () => { ro.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); };
  }, [group, pill, selector]);
}

/* ---------- Splash: once a session, about 2.6 seconds. Click or any key skips it. ---------- */
export function Splash({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null), word = useRef<HTMLSpanElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    const stopDecode = word.current ? decode(word.current, "Namaste") : () => {};
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      removeEventListener("keydown", finish, true);
      setLeaving(true);
      onDone();
    };
    const timer = setTimeout(finish, calm() ? 1600 : 2600);
    addEventListener("keydown", finish, true);
    ref.current?.addEventListener("click", finish);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); removeEventListener("keydown", finish, true); stopDecode(); };
  }, [onDone]);
  return (
    <div ref={ref} className={`splash${shown ? " show" : ""}${leaving ? " leave" : ""}`} id="splash" aria-hidden="true">
      <DotField shape="namaste" tone="hello" />
      <p className="splash-word"><span ref={word}>Namaste</span></p>
      <p className="splash-sub">Aman, product designer for AI</p>
    </div>
  );
}

/* ---------- Side menu ---------- */
const NAV: [string, string, string][] = [
  ["about", "user", "About me"], ["work", "work", "Selected work"], ["experience", "path", "Experience"],
  ["skills", "sliders", "Skills and tools"], ["workshop", "board", "Workshop"], ["hobbies", "coffee", "Outside work"], ["contact", "mail", "Contact"]
];

type SideProps = {
  current: string; rail: boolean; drawer: boolean; compact: boolean;
  onRail(): void; onCloseDrawer(restore: boolean): void; onNewChat(): void;
};

export function Sidebar({ current, rail, drawer, compact, onRail, onCloseDrawer, onNewChat }: SideProps) {
  const { go } = useApp();
  const nav = useRef<HTMLElement>(null), pill = useRef<HTMLSpanElement>(null), close = useRef<HTMLButtonElement>(null);
  useIndicator(nav, pill, '[aria-current="true"]');
  const asDialog = compact && drawer;
  useEffect(() => { if (asDialog) requestAnimationFrame(() => close.current?.focus()); }, [asDialog]);
  return (
    <aside className={drawer ? "side open" : "side"} id="side" aria-label="Portfolio menu" role={asDialog ? "dialog" : undefined} aria-modal={asDialog || undefined}>
      <div className="me">
        <span className="face"><img src={IMG.avatar} alt="" /></span>
        <span className="lbl"><strong>Aman</strong><span className="role">Product designer for AI</span></span>
        <button className="icon-btn rail-btn" id="railBtn" type="button" aria-controls="side" aria-expanded={!rail}
          aria-label={rail ? "Keep menu open" : "Collapse menu"} title={rail ? "Keep menu open" : "Collapse menu"} onClick={onRail}>
          <Icon name="panel" />
        </button>
        <button ref={close} className="icon-btn drawer-close" id="drawerClose" type="button" aria-label="Close menu" onClick={() => onCloseDrawer(true)}><Icon name="close" /></button>
      </div>
      <nav aria-label="Topics" ref={nav}>
        <span className="sel-pill" aria-hidden="true" ref={pill} />
        <button className="nav-item" id="newChat" type="button" onClick={onNewChat}><Icon name="plus" /><span className="lbl">New chat</span></button>
        <span className="nav-gap" aria-hidden="true" />
        {NAV.map(([id, ic, label]) => (
          <button key={id} className="nav-item" type="button" data-nav={id} aria-current={current === id}
            onClick={() => { onCloseDrawer(false); go(id); }}>
            <Icon name={ic} /><span className="lbl">{label}</span>
          </button>
        ))}
      </nav>
      <div className="side-foot">
        <a className="nav-item" href="/design-system/"><Icon name="layers" /><span className="lbl">Design system</span></a>
        <a className="nav-item" href={CONFIG.resume} target="_blank" rel="noopener"><Icon name="download" /><span className="lbl">Resume (PDF)</span></a>
        <div className="socials">
          {CONFIG.links.map(([n, u, i]) => <a key={n} href={u} target="_blank" rel="noopener" aria-label={n} title={n}><Icon name={i} /></a>)}
        </div>
      </div>
    </aside>
  );
}

/* ---------- Top bar with the Chat / Full page switch ---------- */
export function TopBar({ view, drawer, onMenu, menuRef, topRef }: { view: View; drawer: boolean; onMenu(): void; menuRef: RefObject<HTMLButtonElement | null>; topRef: RefObject<HTMLElement | null> }) {
  const { setView } = useApp();
  const seg = useRef<HTMLDivElement>(null), pill = useRef<HTMLSpanElement>(null);
  useIndicator(seg, pill, '[aria-pressed="true"]');
  return (
    <header className="top" ref={topRef}>
      <button ref={menuRef} className="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-controls="side" aria-expanded={drawer} onClick={onMenu}><Icon name="menu" /></button>
      <div className="title"><strong>Ask Aman</strong><span>Pre-written answers. Not live chat or AI.</span></div>
      <div className="seg" role="group" aria-label="View" ref={seg}>
        <span className="sel-pill" aria-hidden="true" ref={pill} />
        <button type="button" data-view="chat" aria-pressed={view === "chat"} onClick={() => setView("chat")}><Icon name="chat" />Chat</button>
        <button type="button" data-view="page" aria-pressed={view === "page"} onClick={() => setView("page")}><Icon name="rows" />Full page</button>
      </div>
      <ThemeButton />
    </header>
  );
}

/* ---------- Theme: one button that flips light and dark. The icon shows where it will take you. ---------- */
export function ThemeButton({ className = "icon-btn theme-btn" }: { className?: string }) {
  const { dark } = useTheme();
  const label = dark ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button type="button" className={className} aria-label={label} title={label} data-theme-toggle onClick={() => applyTheme(dark ? "light" : "dark")}>
      <Icon name={dark ? "sun" : "moon"} />
    </button>
  );
}

/* ---------- Composer ---------- */
/* The placeholder cycles through real questions, so people see what they can ask. */
const PLACEHOLDERS = ["Ask about my work", "Try: Tell me about Watch Out", "Try: What tools do you use?", "Try: Have you worked in health care?", "Try: Do you use React?", "Try: What did you do at Castellum?", "Try: Can I get your resume?"];

export function Composer({ chips, promptRef, chipsRef, hidden }: {
  chips: string[]; hidden: boolean;
  promptRef: RefObject<HTMLTextAreaElement | null>; chipsRef: RefObject<HTMLDivElement | null>;
}) {
  const { ask, go } = useApp();
  const [text, setText] = useState("");
  const [hint, setHint] = useState<Match | null>(null);
  const [ph, setPh] = useState(0);
  const form = useRef<HTMLFormElement>(null);

  /* Grow with the text. */
  useLayoutEffect(() => {
    const el = promptRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [text, promptRef]);

  /* While someone types, say which written answer Enter will show, so nothing feels like a guess. */
  useEffect(() => {
    const t = setTimeout(() => setHint(text.trim() ? matchQuestion(text) : null), text.trim() ? 250 : 0);
    return () => clearTimeout(t);
  }, [text]);

  useEffect(() => {
    if (calm()) return;
    const id = setInterval(() => {
      if (promptRef.current?.value || document.activeElement === promptRef.current || document.hidden) return;
      setPh(p => (p + 1) % PLACEHOLDERS.length);
    }, 3800);
    return () => clearInterval(id);
  }, [promptRef]);

  useEffect(() => { if (chipsRef.current) chipsRef.current.scrollLeft = 0; }, [chips, chipsRef]);

  const submit = () => {
    const q = text.trim();
    if (!q) return;
    setText("");
    setHint(null);
    const m = matchQuestion(q);
    ask(m.id, q, m.key ? { key: m.key } : undefined);
  };

  return (
    <div className="dock" id="dock" hidden={hidden}>
      <div className="dock-inner">
        <form ref={form} className="composer" id="composer" onSubmit={e => { e.preventDefault(); submit(); }}>
          <label className="sr-only" htmlFor="prompt">Ask a question about Aman</label>
          <textarea ref={promptRef} id="prompt" rows={1} placeholder={PLACEHOLDERS[ph]} enterKeyHint="send" aria-describedby="hint"
            value={text} onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit(); } }} />
          <p className="hint" id="hint" aria-live="polite">
            {hint?.id === "unknown" && <><Icon name="alert" /><span>No written answer matches yet. Send it and you can email the question to me.</span></>}
            {hint && hint.id !== "unknown" && <><Icon name="check" /><span>Enter shows <b>{hint.label || CHIP[hint.id]?.[1] || "an answer"}</b></span></>}
          </p>
          <div className="bar">
            <div className="chips" id="chips" role="group" aria-label="Suggested questions" ref={chipsRef}>
              {chips.map(id => (
                <button key={id} type="button" className="chip" data-ask={id} onClick={() => go(id)}><Icon name={CHIP[id][0]} />{CHIP[id][1]}</button>
              ))}
            </div>
            <button className="send" id="send" type="submit" aria-label="Send" disabled={!text.trim()}><Icon name="send" /></button>
          </div>
        </form>
      </div>
    </div>
  );
}
