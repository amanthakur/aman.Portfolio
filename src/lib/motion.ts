/* Motion between views: a short shared-axis slide or a fade through. Skipped when people ask for reduced motion. */
import { flushSync } from "react-dom";

export const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
export const smooth = (): ScrollBehavior => (calm() ? "auto" : "smooth");

/* Swap content with a short shared-axis slide (axis "x") or a fade through (axis "fade").
   React commits the change synchronously inside the transition so the browser can snapshot both states. */
export function morph(change: () => void, axis: "x" | "fade" = "x", dir = 1) {
  if (!document.startViewTransition || calm()) return change();
  const root = document.documentElement;
  root.dataset.vt = axis;
  root.style.setProperty("--vt-dir", String(dir));
  const t = document.startViewTransition(() => flushSync(change));
  t.finished.finally(() => { delete root.dataset.vt; });
}

/* The headline arrives the way the dots do: as noise that settles into words.
   Mono type keeps every line still while it runs. "|" separates lines. */
const NOISE = "·:•+*=#%";
const esc = (c: string) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c);
export function decode(el: HTMLElement, text: string) {
  const lines = (t: number, order: number[]) => {
    let k = 0;
    return text.split("|").map(line => `<span class="ln">${line.split(" ").map(word => `<span class="w">${[...word].map(c => {
      const i = k++;
      return t >= order[i] ? esc(c) : `<i>${NOISE[(Math.random() * NOISE.length) | 0]}</i>`;
    }).join("")}</span>`).join(" ")}</span>`).join(" ");
  };
  const chars = text.replace(/[ |]/g, "");
  const order = [...chars].map((_, i) => i / chars.length * .75 + Math.random() * .25);
  if (calm()) { el.innerHTML = lines(1, order); return () => {}; }
  const start = performance.now(), dur = 1300;
  let raf = 0;
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    el.innerHTML = lines(t, order);
    if (t < 1) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}
