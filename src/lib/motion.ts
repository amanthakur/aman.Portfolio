/* Motion in the manner of Material: ink ripples where you press, and shared-axis
   or fade-through changes between views. Skipped when people ask for reduced motion. */
import { flushSync } from "react-dom";

export const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
export const smooth = (): ScrollBehavior => (calm() ? "auto" : "smooth");

const RIPPLE = ".btn,.chip,.nav-item,.seg button,.send,.toggle button,.tablist button,.chapters button,.icon-btn,.socials a,.next,.film-nav button";

/* Installed once. The ink is a plain node that removes itself, so React never has to know about it. */
let rippleOn = false;
export function installRipple() {
  if (rippleOn) return;
  rippleOn = true;
  document.addEventListener("pointerdown", e => {
    const host = (e.target as Element).closest<HTMLElement>(RIPPLE);
    if (!host || (host as HTMLButtonElement).disabled || e.button > 0) return;
    const r = host.getBoundingClientRect(), size = Math.hypot(r.width, r.height) * 2;
    const ink = document.createElement("span");
    ink.className = "ripple";
    ink.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    host.append(ink);
    const release = () => {
      ink.classList.add("out");
      setTimeout(() => ink.remove(), 450);
      removeEventListener("pointerup", release);
      removeEventListener("pointercancel", release);
    };
    addEventListener("pointerup", release);
    addEventListener("pointercancel", release);
  }, { passive: true });
}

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
