/* Light, dark, or whatever the device uses. The choice is a data-theme attribute on <html>, saved per
   browser. The stylesheets are built so every dark rule answers to the device setting and to this
   attribute (see the theme plugin in vite.config.ts). An inline script in each page's <head> applies
   the saved choice before anything paints, so there is no flash. */
import { useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";
const KEY = "aman-theme";
const EVENT = "aman-theme";
const BG = { light: "#fafafa", dark: "#141414" };
const deviceDark = () => matchMedia("(prefers-color-scheme:dark)").matches;

export function savedTheme(): Theme {
  try {
    const t = localStorage.getItem(KEY);
    return t === "light" || t === "dark" ? t : "system";
  } catch { return "system"; }
}

/* Whether dark colours apply at `el`: the nearest data-theme wins, otherwise the device setting. */
export function isDarkAt(el?: Element | null) {
  const host = el?.closest("[data-theme]") ?? (document.documentElement.hasAttribute("data-theme") ? document.documentElement : null);
  const t = host?.getAttribute("data-theme");
  return t === "dark" ? true : t === "light" ? false : deviceDark();
}

export function applyTheme(t: Theme) {
  const root = document.documentElement;
  const swap = () => {
    if (t === "system") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", t);
    try { if (t === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, t); } catch { /* private mode */ }
    /* The browser chrome follows too. */
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(m => {
      const own = m.media.includes("dark") ? BG.dark : BG.light;
      m.content = t === "system" ? own : BG[t];
    });
    dispatchEvent(new Event(EVENT));
  };
  /* A short fade between themes where the browser can do it and people have not asked for less motion. */
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (document.startViewTransition && !calm) {
    root.dataset.vt = "theme";
    document.startViewTransition(swap).finished.finally(() => { delete root.dataset.vt; });
  } else swap();
}

/* Re-renders when the colours could have changed, so canvases can redraw in the new palette. */
export function useThemeKey() {
  const [key, setKey] = useState(0);
  useEffect(() => {
    const bump = () => setKey(k => k + 1);
    const mq = matchMedia("(prefers-color-scheme:dark)");
    addEventListener(EVENT, bump);
    mq.addEventListener("change", bump);
    return () => { removeEventListener(EVENT, bump); mq.removeEventListener("change", bump); };
  }, []);
  return key;
}

/* The resolved theme for <html>, kept current. */
export function useTheme(): { theme: Theme; dark: boolean } {
  useThemeKey();
  return { theme: savedTheme(), dark: isDarkAt(null) };
}
