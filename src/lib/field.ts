/* =========================================================
   The dot field: scattered data points that settle into a shape.
   It plays once (under 3 seconds), then rests until the pointer moves.
   ========================================================= */
import { isDarkAt } from "./theme";

type Draw = (c: CanvasRenderingContext2D, s: number) => void;

const FIELD_SHAPES: Record<string, Draw> = {
  door(c, s) {
    /* Neev's mark: an arch with a doorway cut out and two round eyes. Drawn in the mark's own units (120 by 132). */
    const k = s * .78 / 132;
    c.save(); c.translate(s / 2, s / 2 + 66 * k); c.scale(k, k);
    const p = new Path2D("M-60 0V-72A60 60 0 0 1 60 -72V0H17V-23A17 17 0 0 0 -17 -23V0Z");
    p.moveTo(5.45, -82); p.arc(-24.45, -82, 19, 0, Math.PI * 2);
    p.moveTo(54.45, -82); p.arc(24.45, -82, 19, 0, Math.PI * 2);
    c.fill(p, "evenodd");
    c.restore();
  },
  play(c, s) {
    /* Cinkal's mark: a ring open at the top right, with a play triangle inside */
    c.lineWidth = s * .13; c.lineCap = "round";
    c.beginPath(); c.arc(s / 2, s / 2, s * .37, -Math.PI * .28, Math.PI * 1.62); c.stroke();
    c.beginPath(); c.moveTo(s * .41, s * .33); c.lineTo(s * .69, s * .5); c.lineTo(s * .41, s * .67); c.closePath(); c.fill();
  },
  letter(c, s) {
    c.font = `800 ${s * 1.28}px "Geist Mono", monospace`;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    const m = c.measureText("a");
    c.fillText("a", s / 2, s / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  },
  gauge(c, s) {
    c.lineWidth = s * .15;
    c.beginPath(); c.arc(s / 2, s * .66, s * .38, Math.PI, Math.PI * 2); c.stroke();
    c.lineWidth = s * .055; c.lineCap = "round";
    c.beginPath(); c.moveTo(s / 2, s * .66); c.lineTo(s * .69, s * .45); c.stroke();
    c.beginPath(); c.arc(s / 2, s * .66, s * .065, 0, Math.PI * 2); c.fill();
  },
  code(c, s) {
    /* A decorative matrix in the manner of a check-in code. It encodes nothing. */
    const n = 13, u = s * .8 / n, o = s * .1;
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const finder = (x: number, y: number) => {
      c.fillRect(o + x * u, o + y * u, 4 * u, 4 * u);
      c.clearRect(o + (x + 1) * u, o + (y + 1) * u, 2 * u, 2 * u);
    };
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
      const corner = (x < 5 && y < 5) || (x > 7 && y < 5) || (x < 5 && y > 7);
      if (!corner && rnd() > .55) c.fillRect(o + x * u, o + y * u, u * .85, u * .85);
    }
    finder(0, 0); finder(9, 0); finder(0, 9);
  },
  namaste(c, s) {
    /* The folded-hands emoji, sampled for its outline. Where no emoji font exists, a drawn pair of palms. */
    c.font = `${s * .82}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("\u{1F64F}", s / 2, s * .54);
    const px = c.getImageData(0, 0, s, s).data;
    let solid = 0;
    for (let i = 3; i < px.length; i += 16) if (px[i] > 128) solid++;
    if (solid / (px.length / 16) > .06) return;
    c.clearRect(0, 0, s, s);
    const palm = (side: number) => {
      c.save(); c.translate(s / 2, 0); c.scale(side * s / 100, s / 100);
      c.beginPath(); c.moveTo(1, 10); c.bezierCurveTo(9, 10, 16, 26, 19, 44); c.lineTo(23, 64);
      c.bezierCurveTo(25, 74, 21, 82, 14, 86); c.lineTo(9, 90); c.lineTo(1, 90); c.closePath(); c.fill();
      c.fillRect(1, 90, 15, 6); c.restore();
    };
    palm(1); palm(-1);
  },
  beat(c, s) {
    c.lineWidth = s * .075; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath();
    [[.05, .55], [.27, .55], [.36, .36], [.47, .8], [.58, .2], [.68, .64], [.74, .55], [.95, .55]]
      .forEach(([x, y], i) => (i ? c.lineTo(x * s, y * s) : c.moveTo(x * s, y * s)));
    c.stroke();
  }
};

type Dot = { tx: number; ty: number; nx: number; ny: number; delay: number; size: number; color: string; ox: number; oy: number };
export type FieldApi = { replay(): void; stop(): void };

export function dotField(canvas: HTMLCanvasElement, shape: string, palette: string[]): FieldApi {
  const ctx = canvas.getContext("2d")!;
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const S = 200;
  const off = document.createElement("canvas");
  off.width = off.height = S;
  const oc = off.getContext("2d", { willReadFrequently: true })!;
  oc.fillStyle = oc.strokeStyle = "#000";
  FIELD_SHAPES[shape](oc, S);
  const data = oc.getImageData(0, 0, S, S).data;
  const step = shape === "code" ? 5 : shape === "namaste" ? 4 : 6;
  const dots: Dot[] = [];
  for (let y = step / 2; y < S; y += step) for (let x = step / 2; x < S; x += step) {
    const k = ((y | 0) * S + (x | 0)) * 4;
    if (data[k + 3] > 128) {
      const a = Math.random() * Math.PI * 2, r = .15 + Math.random() * .4;
      /* For the greeting, dark parts of the drawing become deep, larger dots, so fingers and sleeves stay readable. */
      const lum = (data[k] * .3 + data[k + 1] * .59 + data[k + 2] * .11) / 255;
      const tone = shape === "namaste" ? palette[Math.min(palette.length - 1, (lum * palette.length) | 0)] : null;
      dots.push({
        tx: x / S, ty: y / S,
        nx: .5 + Math.cos(a) * r, ny: .5 + Math.sin(a) * r,
        delay: Math.random() * .35, size: tone ? 1.05 + (1 - lum) * .45 : .7 + Math.random() * .5,
        color: tone || palette[Math.min(palette.length - 1, Math.floor((x / S * .7 + y / S * .3 + (Math.random() - .5) * .25) * palette.length)) | 0] || palette[0],
        ox: 0, oy: 0
      });
    }
  }

  let W = 0, start = 0, raf = 0;
  let pointer: { x: number; y: number } | null = null;
  const radius = step / S * .36;

  function draw(now: number) {
    raf = 0;
    if (!canvas.isConnected) return;
    if (!start) start = now;
    const t = still.matches ? 9 : (now - start) / 1000;
    ctx.clearRect(0, 0, W, W);
    let moving = t < 2.4;
    for (const d of dots) {
      const p = Math.max(0, Math.min(1, (t - .25 - d.delay) / 1.5));
      const e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      let x = d.nx + (d.tx - d.nx) * e, y = d.ny + (d.ty - d.ny) * e;
      let px = 0, py = 0;
      if (pointer) {
        const dx = x - pointer.x, dy = y - pointer.y, dist = Math.hypot(dx, dy) || .001;
        if (dist < .18) { const f = (.18 - dist) / .18 * .11; px = dx / dist * f; py = dy / dist * f; }
      }
      d.ox += (px - d.ox) * .16; d.oy += (py - d.oy) * .16;
      if (Math.abs(px - d.ox) + Math.abs(py - d.oy) > .0006) moving = true;
      x += d.ox; y += d.oy;
      ctx.globalAlpha = .35 + .65 * e;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(x * W, y * W, radius * W * d.size, 0, Math.PI * 2);
      ctx.fill();
    }
    if (moving) kick();
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

  const resize = () => {
    const css = canvas.clientWidth;
    if (!css) return;
    W = Math.round(css * Math.min(2, devicePixelRatio || 1));
    canvas.width = canvas.height = W;
    kick();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const onMove = (e: PointerEvent) => {
    if (still.matches) return;
    const r = canvas.getBoundingClientRect();
    pointer = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    kick();
  };
  const onLeave = () => { pointer = null; kick(); };
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  return {
    replay() { start = 0; kick(); },
    stop() {
      sizes.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    }
  };
}

/* Colours for each field, chosen for the light or dark theme in force where the canvas sits. */
export function palette(name: string, at?: Element | null): string[] {
  const dark = isDarkAt(at);
  const palettes: Record<string, string[]> = {
    brand: dark ? ["#f5f5f5", "#b29df9", "#d4c8fc", "#f3a6cc"] : ["#2e2e2e", "#7f38b2", "#b29df9", "#e27ab0"],
    /* For dots on the inverted fill: a dark card in light mode, a light card in dark mode. */
    inverse: dark ? ["#141414", "#7f38b2", "#b29df9", "#e27ab0"] : ["#ffffff", "#b29df9", "#b29df9", "#f3a6cc"],
    wo: ["#ff7a5c", "#ff8f66", "#ffc46b", "#ffffff"],
    qc: ["#ffd86b", "#ffffff", "#ffd86b", "#aebcff"],
    tm: ["#7fe3c3", "#c8fff0", "#ffffff", "#7fe3c3"],
    ck: ["#ff8a4c", "#f0315f", "#ffb14a", "#ffffff"],
    nv: ["#ffffff", "#b6a2fa", "#d9cffc", "#ffffff"],
    hello: dark ? ["#7f38b2", "#b29df9", "#d4c8fc", "#f5f5f5"] : ["#1a1a1a", "#6a2c97", "#b29df9", "#e27ab0"]
  };
  return palettes[name] ?? palettes.brand;
}
