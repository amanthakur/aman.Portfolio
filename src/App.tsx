/* =========================================================
   Ask Aman: a portfolio you can talk to.
   This component owns the state and the actions; the parts it renders
   live in components/.
   ========================================================= */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CaseOverlay } from "./components/case/CaseOverlay";
import { JourneyOverlay } from "./components/journey";
import { CASES } from "./components/case/cases";
import { Composer, Sidebar, Splash, TopBar } from "./components/shell";
import { NAV_OF, START_CHIPS, TOPICS } from "./components/topics";
import { ChatView, PageView } from "./components/views";
import { calm, installRipple, morph, smooth } from "./lib/motion";
import { AppContext, type AppActions, type TopicOpts, type Turn, type View } from "./state";

const QUIET = ["unknown", "direct", "hello", "bot", "thanks", "role", "industry", "tool"];
/* The last hash this page wrote itself. Coming back to it (with Back, say) is not a new link to follow. */
let ownHash = "";
const setHash = (hash: string) => { ownHash = hash; try { history.replaceState(null, "", hash ? "#" + hash : location.pathname + location.search); } catch { /* sandboxed */ } };
const store = {
  get: (k: string, s: Storage = localStorage) => { try { return s.getItem(k); } catch { return null; } },
  set: (k: string, v: string, s: Storage = localStorage) => { try { s.setItem(k, v); } catch { /* private mode */ } }
};

/* The splash shows on the first visit of a session, unless a link points somewhere. */
const firstVisit = () => !store.get("aman-splash", sessionStorage) && !location.hash;

export default function App() {
  const [splash, setSplash] = useState(() => { const first = firstVisit(); store.set("aman-splash", "1", sessionStorage); return first; });
  const [ready, setReady] = useState(() => !splash);
  const [view, setViewState] = useState<View>("chat");
  const [pageBuilt, setPageBuilt] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [focusKey, setFocusKey] = useState(-1);
  const [session, setSession] = useState(0);
  const [current, setCurrent] = useState("");
  /* The menu starts as a rail of icons and opens on hover, unless the visitor chose to keep it open. */
  const [rail, setRail] = useState(() => store.get("aman-rail") !== "0");
  const [drawer, setDrawer] = useState(false);
  const [compact, setCompact] = useState(() => matchMedia("(max-width:900px)").matches);
  const [caseId, setCaseId] = useState<string | null>(null);
  const [journey, setJourney] = useState(false);
  const [journeyAt, setJourneyAt] = useState(0);
  const [arrive, setArrive] = useState(false);
  const [pageSubject, setPageSubject] = useState("Hello from your portfolio");
  const [toastText, setToastText] = useState("");
  const [status, setStatus] = useState("");

  const scroller = useRef<HTMLElement>(null), prompt = useRef<HTMLTextAreaElement>(null), chips = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null), caseRef = useRef<HTMLDivElement>(null), top = useRef<HTMLElement>(null);
  const chatTop = useRef(0), lastTopic = useRef(""), opener = useRef<HTMLElement | null>(null), pushed = useRef(false), turnKey = useRef(0);
  const viewRef = useRef(view), caseOpen = useRef(false), toastTimer = useRef(0);
  const journeyOpen = useRef(false), journeyPushed = useRef(false), journeyOpener = useRef<HTMLElement | null>(null);
  viewRef.current = view;
  caseOpen.current = !!caseId;

  useEffect(installRipple, []);

  const markTopic = (id: string) => { lastTopic.current = id; setCurrent(NAV_OF[id] || id); };

  /* ---------- Views ---------- */
  const applyView = useCallback((next: View) => {
    if (viewRef.current === "chat") chatTop.current = scroller.current?.scrollTop ?? 0;
    viewRef.current = next;
    setViewState(next);
    if (next === "page") { setPageBuilt(true); setHash(""); }
  }, []);

  useLayoutEffect(() => {
    const s = scroller.current;
    if (!s) return;
    s.scrollTop = view === "chat" ? chatTop.current : 0;
    if (view === "chat") setCurrent(NAV_OF[lastTopic.current] || lastTopic.current);
    else spy();
    // spy reads the DOM only
     
  }, [view]);

  /* In the full page, the menu follows the section you are reading. */
  const spy = () => {
    const s = scroller.current;
    if (viewRef.current !== "page" || !s) return;
    const line = (top.current?.offsetHeight ?? 0) + 140;
    const sections = [...document.querySelectorAll<HTMLElement>("#pageView section[id]")];
    if (!sections.length) return;
    const atEnd = s.scrollTop + s.clientHeight >= s.scrollHeight - 4;
    const cur = atEnd ? sections.at(-1)! : sections.filter(x => x.getBoundingClientRect().top <= line).at(-1) || sections[0];
    setCurrent(cur.id.slice(2));
  };

  /* ---------- Toasts and announcements ---------- */
  const toast = useCallback((text: string) => {
    setToastText(text);
    setStatus(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastText(""), 2600);
  }, []);
  const copy = useCallback(async (text: string) => {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      const ok = document.execCommand("copy");
      t.remove();
      if (!ok) return toast("Copy didn’t work. Select the text and copy it.");
    }
    toast("Copied");
  }, [toast]);

  /* ---------- Case studies ---------- */
  const closeCase = useCallback((restore?: boolean) => {
    if (!caseOpen.current) return;
    caseOpen.current = false;
    setCaseId(null);
    setArrive(false);
    if (restore && opener.current?.isConnected) opener.current.focus({ preventScroll: true });
    opener.current = null;
    if (pushed.current) { pushed.current = false; try { history.back(); } catch { /* ignore */ } }
    else setHash("");
  }, []);

  /* ---------- Work journey ---------- */
  /* swap: leaving for another view, so replace the address instead of stepping back in history. */
  const closeJourney = useCallback((restore?: boolean, swap?: boolean) => {
    if (!journeyOpen.current) return;
    journeyOpen.current = false;
    setJourney(false);
    /* Focus goes back once the app is no longer inert, after this update lands. */
    const back = restore ? journeyOpener.current : null;
    if (back) requestAnimationFrame(() => { if (back.isConnected) back.focus({ preventScroll: true }); });
    journeyOpener.current = null;
    if (journeyPushed.current && !swap) { journeyPushed.current = false; try { history.back(); } catch { /* ignore */ } }
    else { journeyPushed.current = false; setHash(""); }
  }, []);
  const openJourney = useCallback((from?: HTMLElement | null, inPlace?: boolean, at = 0) => {
    if (journeyOpen.current) return;
    journeyOpen.current = true;
    setJourneyAt(at);
    journeyOpener.current = from ?? null;
    if (inPlace) journeyPushed.current = false;
    else { try { history.pushState({ journey: 1 }, "", "#journey"); journeyPushed.current = true; } catch { /* ignore */ } }
    setJourney(true);
  }, []);

  /* inPlace: the address already names this case (a link followed on an open page), so keep it as it is. */
  const openCase = useCallback((id: string, from?: HTMLElement | null, inPlace?: boolean) => {
    if (!CASES[id]) return;
    const already = caseOpen.current;
    if (inPlace) {
      pushed.current = false;
    } else if (!already) {
      opener.current = from ?? null;
      try { history.pushState({ case: id }, "", "#case-" + id); pushed.current = true; } catch { /* ignore */ }
    } else {
      try { history.replaceState({ case: id }, "", "#case-" + id); } catch { /* ignore */ }
    }
    caseOpen.current = true;
    const tile = from?.closest<HTMLElement>(".tile");
    if (!already && tile && document.startViewTransition && !calm()) {
      /* The tile grows into the case hero. */
      tile.style.viewTransitionName = "case-hero";
      const t = document.startViewTransition(() => {
        tile.style.viewTransitionName = "";
        flushSync(() => { setArrive(false); setCaseId(id); });
        const hero = caseRef.current?.querySelector<HTMLElement>(".chero");
        if (hero) hero.style.viewTransitionName = "case-hero";
      });
      t.finished.finally(() => { const hero = caseRef.current?.querySelector<HTMLElement>(".chero"); if (hero) hero.style.viewTransitionName = ""; });
    } else {
      setArrive(false);
      requestAnimationFrame(() => setArrive(true));
      setCaseId(id);
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      if (journeyOpen.current) { journeyPushed.current = false; journeyOpen.current = false; setJourney(false); journeyOpener.current?.focus({ preventScroll: true }); journeyOpener.current = null; return; }
      pushed.current = false; if (caseOpen.current) { caseOpen.current = false; setCaseId(null); opener.current?.focus({ preventScroll: true }); opener.current = null; } };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  /* ---------- Chat ---------- */
  const ask = useCallback((id: string, text?: string, opts?: TopicOpts) => {
    if (viewRef.current !== "chat") applyView("chat");
    const active = document.activeElement;
    const focus = !!chips.current?.contains(active) || active === document.body;
    const key = ++turnKey.current;
    setTurns(t => [...t, { key, id, text: text || TOPICS[id].q, opts }]);
    if (focus) setFocusKey(key);
    markTopic(id);
    if (!QUIET.includes(id)) setHash(id);
  }, [applyView]);

  const go = useCallback((id: string) => {
    const section = document.getElementById("p-" + id);
    if (viewRef.current === "page" && section) return section.scrollIntoView({ behavior: smooth() });
    ask(id);
  }, [ask]);

  const contact = useCallback((subject: string, message?: string) => {
    const goContact = () => {
      if (viewRef.current === "page") {
        flushSync(() => setPageSubject(subject));
        const section = document.getElementById("p-contact");
        section?.scrollIntoView({ behavior: smooth() });
        return section?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true });
      }
      ask("contact", "I’d like to send a message", { subject, message });
    };
    if (caseOpen.current || journeyOpen.current) { closeCase(); closeJourney(false, true); setTimeout(goContact, 30); }
    else goContact();
  }, [ask, closeCase, closeJourney]);

  const resetChat = useCallback(() => {
    setSession(s => s + 1);
    setTurns([]);
    markTopic("");
    setHash("");
    closeCase();
    applyView("chat");
    if (scroller.current) scroller.current.scrollTop = 0;
    chatTop.current = 0;
    setStatus("New chat started.");
  }, [applyView, closeCase]);

  const newChat = useCallback(() => {
    if (turns.length || viewRef.current !== "chat") morph(resetChat, "fade");
    else resetChat();
  }, [turns.length, resetChat]);

  const setView = useCallback((next: View) => {
    if (next === viewRef.current) return;
    morph(() => applyView(next), "x", next === "page" ? 1 : -1);
  }, [applyView]);

  /* ---------- Menu drawer and rail ---------- */
  useEffect(() => {
    const mq = matchMedia("(max-width:900px)");
    const on = () => { setCompact(mq.matches); setDrawer(false); };
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const closeDrawer = useCallback((restore: boolean) => {
    setDrawer(open => { if (open && restore) requestAnimationFrame(() => menuBtn.current?.focus()); return false; });
  }, []);
  const toggleRail = () => {
    const on = !rail;
    setRail(on);
    store.set("aman-rail", on ? "1" : "0");
    if (on && scroller.current) { scroller.current.tabIndex = -1; scroller.current.focus({ preventScroll: true }); }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { closeDrawer(true); closeCase(true); closeJourney(true); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [closeDrawer, closeCase, closeJourney]);

  /* Heights the CSS needs: the top bar, the composer dock and the visible area. */
  useEffect(() => {
    const root = document.documentElement.style;
    const measure = () => {
      root.setProperty("--top-h", (top.current?.offsetHeight ?? 0) + "px");
      const dock = document.getElementById("dock");
      if (dock && !dock.hidden) root.setProperty("--dock-h", dock.offsetHeight + "px");
      root.setProperty("--view-h", (scroller.current?.clientHeight ?? 0) + "px");
    };
    const ro = new ResizeObserver(measure);
    [top.current, document.getElementById("dock"), scroller.current].forEach(el => el && ro.observe(el));
    measure();
    return () => ro.disconnect();
  }, []);

  /* Shareable links such as #work or #case-watchout, with no server rules needed.
     They work on arrival and when the address changes on an open page. */
  const follow = useRef<(hash: string, onArrival?: boolean) => void>(() => {});
  follow.current = (hash: string, onArrival = false) => {
    if (hash.startsWith("case-") && CASES[hash.slice(5)]) {
      /* On arrival, the case gets its own history entry so Back closes it rather than leaving the site. */
      if (onArrival) { setHash(""); openCase(hash.slice(5)); }
      else { ownHash = hash; openCase(hash.slice(5), null, true); }
    }
    else if (hash === "journey") { if (onArrival) { setHash(""); openJourney(); } else { ownHash = hash; openJourney(null, true); } }
    else if (Object.hasOwn(TOPICS, hash) && TOPICS[hash].q) go(hash);
  };
  useEffect(() => {
    follow.current(location.hash.slice(1), true);
    const onHash = () => {
      const hash = location.hash.slice(1);
      if (hash !== ownHash) follow.current(hash);
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  const endSplash = useCallback(() => {
    setReady(true);
    setTimeout(() => setSplash(false), 750);
  }, []);

  const chipList = turns.length ? TOPICS[turns[turns.length - 1].id].next : START_CHIPS;
  const actions: AppActions = useMemo(() => ({
    view, session, ready, caseId, pageSubject,
    ask, go, setView, newChat, openCase, closeCase, openJourney, closeJourney, contact, copy, toast, announce: setStatus
  }), [view, session, ready, caseId, pageSubject, ask, go, setView, newChat, openCase, closeCase, openJourney, closeJourney, contact, copy, toast]);

  const drawerOpen = compact && drawer;
  return (
    <AppContext.Provider value={actions}>
      {splash && <Splash onDone={endSplash} />}
      <a className="skip" href="#scroll" onClick={e => {
        e.preventDefault();
        if (view === "chat") return prompt.current?.focus();
        if (scroller.current) { scroller.current.tabIndex = -1; scroller.current.focus(); }
      }}>Skip to content</a>

      <div className={rail ? "app rail" : "app"} id="app" inert={!!caseId || journey || (splash && !ready)}>
        <Sidebar current={current} rail={rail} drawer={drawer} compact={compact} onRail={toggleRail}
          onCloseDrawer={closeDrawer} onNewChat={() => { closeDrawer(true); newChat(); }} />
        <div className="main" id="main" inert={drawerOpen}>
          <TopBar view={view} drawer={drawerOpen} menuRef={menuBtn} topRef={top} onMenu={() => setDrawer(true)} />
          <main className="scroll" id="scroll" ref={scroller} onScroll={spy}>
            <ChatView turns={turns} focusKey={focusKey} hidden={view !== "chat"} />
            {pageBuilt && <PageView hidden={view !== "page"} />}
          </main>
          <Composer chips={chipList} promptRef={prompt} chipsRef={chips} hidden={view !== "chat"} />
        </div>
      </div>
      <CaseOverlay ref={caseRef} id={caseId} arrive={arrive} />
      <JourneyOverlay open={journey} at={journeyAt} />
      <div className="scrim" hidden={!drawerOpen} onClick={() => closeDrawer(true)} />
      <div className="sr-only" role="status">{status}</div>
      <div className="toast" aria-hidden="true">{toastText}</div>
    </AppContext.Provider>
  );
}
