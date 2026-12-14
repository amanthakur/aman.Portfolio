/* The AI orb: a small galaxy inside a glass sphere.
   Three spiral arms of stars turn around a warm core; inner stars move faster than outer ones,
   the way a real galaxy turns. The state changes how it moves, never what it is:
   idle drifts, listening breathes, thinking spins and tightens, speaking pulses from the core.
   Drawn on a canvas, paused when off screen, and a still frame for reduced motion. */
import { useEffect, useRef } from "react";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

const STATE_LABEL: Record<OrbState, string> = {
  idle: "ready",
  listening: "listening",
  thinking: "thinking",
  speaking: "answering"
};

/* How each state moves: turning speed, how tightly the arms wind, core breathing and pulse. */
const MOTION: Record<OrbState, { speed: number; wind: number; breathe: number; pulse: number }> = {
  idle: { speed: 0.16, wind: 1, breathe: 0.015, pulse: 0 },
  listening: { speed: 0.26, wind: 1, breathe: 0.05, pulse: 0 },
  thinking: { speed: 0.95, wind: 1.35, breathe: 0.02, pulse: 0 },
  speaking: { speed: 0.32, wind: 1.05, breathe: 0.02, pulse: 1 }
};

type Star = { arm: number; t: number; a0: number; dr: number; size: number; alpha: number; col: string; halo: boolean };

const CORE = ["#fff6e6", "#ffe9c7"];
const INNER = ["#d9c9ff", "#ffb3d6", "#f4ddff"];
const OUTER = ["#8fe6f2", "#a48bff", "#c9b6ff", "#7fd0ff"];
const pick = (a: string[]) => a[(Math.random() * a.length) | 0];
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function makeStars(size: number): Star[] {
  const n = Math.round(Math.min(2200, Math.max(140, size * size * 0.032)));
  const stars: Star[] = [];
  for (let i = 0; i < n; i++) {
    const halo = Math.random() < 0.16;
    const t = halo ? Math.sqrt(Math.random()) : Math.pow(Math.random(), 0.85);
    const arm = i % 3;
    stars.push({
      arm,
      t,
      a0: halo ? Math.random() * Math.PI * 2 : (arm * Math.PI * 2) / 3 + gauss() * (0.42 * (1 - t) + 0.14),
      dr: gauss() * 0.045,
      size: (halo ? 0.45 + Math.random() * 0.6 : 0.55 + Math.random() * 1.15) * Math.max(0.55, Math.min(1.25, size / 180)),
      alpha: halo ? 0.25 + Math.random() * 0.4 : 0.45 + Math.random() * 0.55,
      col: t < 0.14 ? pick(CORE) : t < 0.48 ? pick(INNER) : pick(OUTER),
      halo
    });
  }
  return stars;
}

export function Orb({ size = 160, state = "idle", className = "", label }: { size?: number; state?: OrbState; className?: string; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(MOTION[state]);
  target.current = MOTION[state];

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(size * dpr);
    c.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const R = size / 2;
    const stars = makeStars(size);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const now = { ...target.current };
    let phase = 0; /* accumulated rotation, so speed changes never jump */
    let time = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const draw = () => {
      /* ease every motion value toward the current state */
      const to = target.current;
      const k = 0.06;
      now.speed += (to.speed - now.speed) * k;
      now.wind += (to.wind - now.wind) * k;
      now.breathe += (to.breathe - now.breathe) * k;
      now.pulse += (to.pulse - now.pulse) * k;

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(R, R, R, 0, Math.PI * 2);
      ctx.clip();

      /* deep space */
      const sky = ctx.createRadialGradient(R * 0.85, R * 0.8, R * 0.05, R, R, R);
      sky.addColorStop(0, "#2a1650");
      sky.addColorStop(0.55, "#140c2c");
      sky.addColorStop(1, "#06050f");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, size, size);

      ctx.globalCompositeOperation = "lighter";
      /* two slow nebula clouds */
      const neb = (x: number, y: number, r: number, col: string) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
      };
      neb(R + Math.cos(time * 0.13) * R * 0.32, R + Math.sin(time * 0.11) * R * 0.22, R * 0.75, "rgba(150,90,255,.30)");
      neb(R + Math.cos(time * 0.09 + 2) * R * 0.35, R + Math.sin(time * 0.12 + 1) * R * 0.3, R * 0.65, "rgba(70,200,240,.20)");

      /* the galaxy: a tilted disc, turned slightly, inner stars faster */
      const breath = 1 + Math.sin(time * 1.6) * now.breathe;
      const beat = now.pulse * Math.max(0, Math.sin(time * 6.5)) ** 3;
      const tilt = 0.56 + Math.sin(time * 0.17) * 0.05;
      const turn = -0.38;
      const ct = Math.cos(turn), st = Math.sin(turn);
      for (const s of stars) {
        const spiral = s.halo ? 0 : s.t * 2.7 * Math.PI * now.wind;
        const a = s.a0 + spiral + phase / (0.28 + s.t);
        const r = (s.t * 0.9 + s.dr) * R * breath * (1 + beat * 0.06 * (1 - s.t));
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r * tilt;
        const px = R + x * ct - y * st;
        const py = R + x * st + y * ct;
        const front = 0.75 + 0.25 * Math.sin(a);
        ctx.globalAlpha = Math.min(1, s.alpha * front * (1 + beat * 0.5 * (1 - s.t)));
        ctx.fillStyle = s.col;
        const d = s.size * (1 + beat * 0.4 * (1 - s.t));
        ctx.fillRect(px - d / 2, py - d / 2, d, d);
      }
      ctx.globalAlpha = 1;

      /* the core, which brightens when the orb speaks */
      const coreR = R * (0.34 + beat * 0.12) * breath;
      const core = ctx.createRadialGradient(R, R, 0, R, R, coreR);
      core.addColorStop(0, `rgba(255,246,230,${0.95})`);
      core.addColorStop(0.25, `rgba(255,200,235,${0.55 + beat * 0.3})`);
      core.addColorStop(0.6, "rgba(160,120,255,.18)");
      core.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, size, size);

      /* glass: a highlight up and to the left, a darker rim, a thin light edge */
      ctx.globalCompositeOperation = "source-over";
      const shine = ctx.createRadialGradient(R * 0.62, R * 0.42, 0, R * 0.62, R * 0.42, R * 0.9);
      shine.addColorStop(0, "rgba(255,255,255,.22)");
      shine.addColorStop(0.45, "rgba(255,255,255,.04)");
      shine.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, size, size);
      const rim = ctx.createRadialGradient(R, R, R * 0.72, R, R, R);
      rim.addColorStop(0, "rgba(4,3,12,0)");
      rim.addColorStop(1, "rgba(4,3,12,.55)");
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();

      const edge = ctx.createLinearGradient(0, 0, 0, size);
      edge.addColorStop(0, "rgba(255,255,255,.45)");
      edge.addColorStop(0.5, "rgba(200,180,255,.12)");
      edge.addColorStop(1, "rgba(140,220,255,.3)");
      ctx.strokeStyle = edge;
      ctx.lineWidth = Math.max(0.75, size / 220);
      ctx.beginPath();
      ctx.arc(R, R, R - ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.stroke();
    };

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      time += dt;
      phase += dt * now.speed;
      draw();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    if (still) {
      time = 4;
      phase = 0.8;
      draw();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(c);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [size]);

  return (
    <span className={`aiorb aiorb-${state} ${className}`} style={{ width: size, height: size }}>
      <canvas ref={ref} style={{ width: size, height: size }} role="img" aria-label={label ?? `AI assistant, ${STATE_LABEL[state]}`} />
    </span>
  );
}

export { STATE_LABEL as ORB_STATE_LABEL };
