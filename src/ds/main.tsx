/* Entry for /design-system/. The live demos need the portfolio's app state, so they get a small stand-in:
   actions that would leave the page (open a case study, answer in chat) show a note instead. */
import { StrictMode, useCallback, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AppContext, type AppActions } from "../state";
import { installRipple } from "../lib/motion";
import { DesignSystem } from "./DesignSystem";
import "../styles/base.css";
import "../styles/blocks.css";
import "../styles/case.css";
import "../styles/journey.css";
import "./ds.css";

function Root() {
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState("");
  const timer = useRef(0);
  const toast = useCallback((text: string) => {
    setMsg(text);
    setStatus(text);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(""), 2600);
  }, []);
  const actions = useMemo<AppActions>(() => ({
    view: "page", session: 0, ready: true, caseId: null, pageSubject: "Hello from your portfolio",
    ask: id => toast(`On the site this answers “${id}” in the chat`),
    go: id => toast(`On the site this goes to “${id}”`),
    setView: () => {}, newChat: () => {},
    openCase: id => toast(`On the site this opens the ${id} case study`), closeCase: () => {},
    openJourney: () => toast("On the site this opens the full journey"), closeJourney: () => {},
    contact: () => toast("On the site this opens the contact form"),
    copy: text => { navigator.clipboard?.writeText(text).then(() => toast("Copied"), () => toast("Copy didn’t work. Select the text and copy it.")); },
    toast, announce: setStatus
  }), [toast]);
  return (
    <AppContext.Provider value={actions}>
      <DesignSystem />
      <div className="toast" aria-hidden="true">{msg}</div>
      <p className="sr-only" role="status">{status}</p>
    </AppContext.Provider>
  );
}

installRipple();
createRoot(document.getElementById("root")!).render(<StrictMode><Root /></StrictMode>);
