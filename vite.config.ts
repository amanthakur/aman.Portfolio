import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import type { AtRule, Plugin as PostcssPlugin } from "postcss";

/* Theme switch support, done once at build time so the stylesheets stay simple to write.
   Every rule inside @media (prefers-color-scheme:dark) is emitted three ways:
     1. still inside the media query, but skipped when someone chose light: the device setting;
     2. outside it, under [data-theme="dark"]: someone chose dark;
     3. under [data-theme="light"] [data-theme="dark"]: a dark area inside a light page (the design
        system's previews).
   The light values of :root are also copied onto [data-theme="light"], so a light area can sit inside
   a dark page. */
const DARK = /\(\s*prefers-color-scheme\s*:\s*dark\s*\)/;
const isRoot = (s: string) => s === ":root" || s === "html";
const split = (s: string) => { const i = s.indexOf("::"); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i)]; };
const notLight = (s: string) => { const [head, tail] = split(s); return `${head}:not([data-theme="light"] *)${tail}`; };
const asSystem = (s: string) => (isRoot(s) ? ':root:not([data-theme="light"])' : `:root:not([data-theme="light"]) ${notLight(s)}`);
const asForced = (s: string) => (isRoot(s) ? ['[data-theme="dark"]'] : [`[data-theme="dark"] ${notLight(s)}`, `[data-theme="light"] [data-theme="dark"] ${s}`]);

function themePlugin(): PostcssPlugin {
  const seen = new WeakSet<AtRule>();
  return {
    postcssPlugin: "aman-theme",
    AtRule: {
      media(at) {
        if (seen.has(at) || !DARK.test(at.params)) return;
        seen.add(at);
        const rest = at.params.replace(/\s*and\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)/g, "").replace(/\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*(and\s*)?/g, "").trim();
        const forced = at.clone();
        at.walkRules(r => { r.selectors = r.selectors.map(s => asSystem(s.trim())); });
        forced.walkRules(r => { r.selectors = r.selectors.flatMap(s => asForced(s.trim())); });
        if (rest) { forced.params = rest; seen.add(forced); at.after(forced); }
        else at.after((forced.nodes ?? []).map(n => n.clone()));
      }
    },
    OnceExit(root) {
      const vars: string[] = [];
      root.each(node => {
        if (node.type === "rule" && node.selector.trim() === ":root") {
          node.walkDecls(d => { if (d.prop.startsWith("--")) vars.push(`${d.prop}:${d.value}`); });
        }
      });
      if (vars.length) {
        root.append(`[data-theme="light"]{${vars.join(";")};color-scheme:light}`);
        root.append('[data-theme="dark"]{color-scheme:dark}');
      }
    }
  };
}

export default defineConfig({
  plugins: [react()],
  css: { postcss: { plugins: [themePlugin()] } },
  build: {
    assetsInlineLimit: 0,
    /* Two pages: the portfolio, and its design system at /design-system/. */
    rollupOptions: { input: { main: "index.html", ds: "design-system/index.html" } }
  }
});
