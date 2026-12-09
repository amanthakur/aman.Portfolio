/* =========================================================
   App state: the chat log, the view, the menu and the open case study.
   Components read it with useApp() and change it through the actions.
   ========================================================= */
import { createContext, useContext } from "react";

export type View = "chat" | "page";
export type TopicOpts = { subject?: string; message?: string; key?: string };
export type Turn = { key: number; id: string; text: string; opts?: TopicOpts };

export type AppActions = {
  view: View;
  session: number;
  ready: boolean;
  caseId: string | null;
  /* Show a written answer in the chat. */
  ask(id: string, text?: string, opts?: TopicOpts): void;
  /* A menu item: scroll the full page, or answer in the chat. */
  go(id: string): void;
  setView(next: View): void;
  newChat(): void;
  openCase(id: string, from?: HTMLElement | null): void;
  closeCase(restore?: boolean): void;
  openJourney(from?: HTMLElement | null, inPlace?: boolean, at?: number): void;
  closeJourney(restore?: boolean, swap?: boolean): void;
  contact(subject: string, message?: string): void;
  copy(text: string): void;
  toast(text: string): void;
  announce(text: string): void;
  pageSubject: string;
};

export const AppContext = createContext<AppActions | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppContext");
  return ctx;
}
