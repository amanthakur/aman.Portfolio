/* Reads the design tokens straight out of the site's own stylesheets, so the documentation can never
   show a value the site does not use. Light values come from the plain blocks, dark values from the
   blocks inside @media (prefers-color-scheme:dark). */
import baseCss from "../styles/base.css?raw";
import blocksCss from "../styles/blocks.css?raw";

export type Vars = Record<string, string>;
export type Modes = { light: Vars; dark: Vars };

const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");

/* The index just past the brace that closes the one at `open`. */
function closeOf(css: string, open: number) {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return i + 1;
  }
  return css.length;
}

/* Every @media block, and whether it is the dark colour scheme. Values inside other media queries
   (more contrast, reduced motion) are adjustments, not the base palette, so they are left out. */
function mediaRanges(css: string) {
  const out: { from: number; to: number; dark: boolean }[] = [];
  for (let i = css.indexOf("@media"); i >= 0; i = css.indexOf("@media", i + 1)) {
    const open = css.indexOf("{", i);
    if (open < 0) break;
    out.push({ from: open, to: closeOf(css, open), dark: /prefers-color-scheme:\s*dark/.test(css.slice(i, open)) });
  }
  return out;
}

function parseDecls(body: string, into: Vars) {
  for (const decl of body.split(";")) {
    const m = decl.match(/^\s*(--[\w-]+)\s*:\s*([\s\S]+?)\s*$/);
    if (m) into[m[1]] = m[2];
  }
}

/* Every custom property set on `selector`, split by colour scheme. */
export function readVars(source: string, selector: string): Modes {
  const css = strip(source);
  const media = mediaRanges(css);
  const out: Modes = { light: {}, dark: {} };
  const key = selector + "{";
  for (let i = css.indexOf(key); i >= 0; i = css.indexOf(key, i + 1)) {
    const prev = css[i - 1];
    if (prev && !/[\s{}]/.test(prev)) continue;
    const open = i + key.length - 1, end = closeOf(css, open);
    const inside = media.filter(m => i > m.from && i < m.to);
    if (inside.some(m => !m.dark)) continue;
    parseDecls(css.slice(open + 1, end - 1), inside.length ? out.dark : out.light);
  }
  return out;
}

export const ROOT = readVars(baseCss, ":root");
export const HERO_TINTS = readVars(blocksCss, ".hero");
export const DD = readVars(blocksCss, ".dd");
export const PROJECT = {
  "Watch Out": readVars(baseCss, ".t-wo").light,
  "Q-Clear": readVars(baseCss, ".t-qc").light,
  "TM-Lite": readVars(baseCss, ".t-tm").light,
  Cinkal: readVars(baseCss, ".t-ck").light,
  Neev: readVars(baseCss, ".t-nv").light
};
export const AI_PANELS = {
  Source: readVars(blocksCss, ".ai-s-source").light,
  Confidence: readVars(blocksCss, ".ai-s-confidence").light,
  Approve: readVars(blocksCss, ".ai-s-approve").light,
  Prompts: readVars(blocksCss, ".ai-s-prompts").light
};

/* ---------- Colour maths for the contrast figures ---------- */
export function hexToRgb(hex: string): [number, number, number] | null {
  const h = hex.trim().replace("#", "");
  if (!/^[0-9a-f]{3}$|^[0-9a-f]{6}$/i.test(h)) return null;
  const full = h.length === 3 ? [...h].map(c => c + c).join("") : h;
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16)) as [number, number, number];
}
const lin = (c: number) => { const v = c / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
export function luminance(hex: string) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return .2126 * lin(rgb[0]) + .7152 * lin(rgb[1]) + .0722 * lin(rgb[2]);
}
export function contrast(a: string, b: string) {
  const la = luminance(a), lb = luminance(b);
  if (la == null || lb == null) return null;
  return (Math.max(la, lb) + .05) / (Math.min(la, lb) + .05);
}
export const ratio = (a: string, b: string) => {
  const c = contrast(a, b);
  return c == null ? "–" : `${c.toFixed(2)}:1`;
};

/* rgb(…) from getComputedStyle, as #rrggbb. Leaves anything else alone. */
export function toHex(v: string) {
  const m = v.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/);
  if (!m) return v;
  const hex = "#" + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, "0")).join("");
  return m[4] !== undefined && +m[4] < 1 ? `${hex} at ${Math.round(+m[4] * 100)}%` : hex;
}

/* cubic-bezier(a,b,c,d) as four numbers. */
export function bezier(v: string): [number, number, number, number] | null {
  const m = v.match(/cubic-bezier\(([^)]+)\)/);
  if (!m) return null;
  const n = m[1].split(",").map(Number);
  return n.length === 4 && n.every(x => !Number.isNaN(x)) ? (n as [number, number, number, number]) : null;
}
