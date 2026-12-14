/* The AI orb: a galaxy that fills a glass sphere.
   Spiral arms turn around a warm core (inner stars faster, as in a real galaxy), a field of
   stars turns slowly in 3D around a tilted axis so the whole sphere has depth, and three nebula
   clouds drift through it. A lens curve pushes everything out to the glass, so the circle is
   full to its edge. The state changes how it moves, never what it is: idle drifts, listening
   breathes, thinking spins and winds tighter, speaking pulses from the core.
   Every value eases toward its state at the same rate on any screen (time-based, ease-out),
   so a change never jumps. Paused off screen; a still frame for reduced motion. */
import { useEffect, useRef } from "react";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

const STATE_LABEL: Record<OrbState, string> = {
  idle: "ready",
  listening: "listening",
  thinking: "thinking",
  speaking: "answering"
};

const MOTION: Record<OrbState, { speed: number; wind: number; breathe: number; pulse: number; glow: number }> = {
  idle: { speed: 0.14, wind: 1, breathe: 0.012, pulse: 0, glow: 0.85 },
  listening: { speed: 0.22, wind: 1, breathe: 0.045, pulse: 0, glow: 1 },
  thinking: { speed: 0.85, wind: 1.3, breathe: 0.015, pulse: 0, glow: 1.15 },
  speaking: { speed: 0.3, wind: 1.05, breathe: 0.015, pulse: 1, glow: 1.1 }
};

type Star = { kind: 0 | 1 | 2; t: number; a0: number; dr: number; x: number; y: number; z: number; size: number; alpha: number; col: number; tw: number; ph: number };

/* core warm white, arms lavender and pink, outer aqua and violet */
const COLS = ["#fff6e6", "#ffe3c4", "#e1d3ff", "#ffb8da", "#f2dcff", "#93e8f4", "#a68dff", "#c8b6ff", "#7fd2ff"];
const CORE = [0, 1], INNER = [2, 3, 4], OUTER = [5, 6, 7, 8];
const pick = (a: number[]) => a[(Math.random() * a.length) | 0];
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

/* A soft round star, drawn once per colour and stamped many times */
function sprites(): HTMLCanvasElement[] {
  return COLS.map(c => {
    const s = document.createElement("canvas");
    s.width = s.height = 32;
    const g = s.getContext("2d")!;
    const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, c);
    r.addColorStop(0.18, c);
    r.addColorStop(0.45, c + "55");
    r.addColorStop(1, c + "00");
    g.fillStyle = r;
    g.fillRect(0, 0, 32, 32);
    return s;
  });
}

function makeStars(size: number): Star[] {
  const n = Math.round(Math.min(2600, Math.max(240, size * size * 0.05)));
  const scale = Math.max(0.6, Math.min(1.3, size / 190));
  const out: Star[] = [];
  for (let i = 0; i < n; i++) {
    const roll = Math.random();
    if (roll < 0.3) {
      /* field: a point inside the sphere, turning in 3D */
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, rr = Math.cbrt(Math.random());
      const q = Math.sqrt(1 - u * u) * rr;
      out.push({ kind: 2, t: 1, a0: 0, dr: 0, x: q * Math.cos(th), y: u * rr, z: q * Math.sin(th), size: (0.5 + Math.random() * 0.9) * scale, alpha: 0.25 + Math.random() * 0.55, col: pick(Math.random() < 0.5 ? OUTER : INNER), tw: 0.6 + Math.random() * 2.2, ph: Math.random() * 6.3 });
    } else {
      const halo = roll < 0.42;
      const t = halo ? Math.sqrt(Math.random()) * 1.08 : Math.pow(Math.random(), 0.8) * 1.04;
      const arm = i % 3;
      out.push({
        kind: halo ? 1 : 0, t,
        a0: halo ? Math.random() * Math.PI * 2 : (arm * Math.PI * 2) / 3 + gauss() * (0.5 * (1 - Math.min(t, 1)) + 0.16),
        dr: gauss() * 0.05, x: 0, y: 0, z: 0,
        size: (halo ? 0.5 + Math.random() * 0.7 : 0.6 + Math.random() * 1.3) * scale,
        alpha: halo ? 0.3 + Math.random() * 0.4 : 0.5 + Math.random() * 0.5,
        col: t < 0.13 ? pick(CORE) : t < 0.5 ? pick(INNER) : pick(OUTER),
        tw: 0.5 + Math.random() * 1.8, ph: Math.random() * 6.3
      });
    }
  }
  return out;
}

export function Orb({ size = 160, state = "idle", className = "", label }: { size?: number; state?: OrbState; className?: string; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(MOTION[state]);
  target.current = MOTION[state];

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(size * dpr);
    c.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const R = size / 2;
    const stars = makeStars(size);
    const spr = sprites();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const now = { ...target.current };
    let phase = 0, spin = 0, time = 0, last = performance.now(), raf = 0, visible = true;

    /* lens: pushes points outward toward the glass so the sphere is full to its edge */
    const lens = (x: number, y: number): [number, number, number] => {
      const d = Math.hypot(x, y) / R;
      if (d < 1e-4) return [R + x, R + y, 0];
      const m = Math.sin(Math.min(d, 1.08) * Math.PI / 2) / d;
      return [R + x * m, R + y * m, d];
    };

    const cloud = (x: number, y: number, r: number, rgb: string, a: number) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${rgb},${a})`);
      g.addColorStop(0.55, `rgba(${rgb},${a * 0.35})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    };

    const draw = (dt: number) => {
      /* ease toward the state: the same ~0.45 s settle at 30, 60 or 120 frames a second */
      const k = 1 - Math.exp(-dt * 6.5);
      const to = target.current;
      now.speed += (to.speed - now.speed) * k;
      now.wind += (to.wind - now.wind) * k;
      now.breathe += (to.breathe - now.breathe) * k;
      now.pulse += (to.pulse - now.pulse) * k;
      now.glow += (to.glow - now.glow) * k;

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(R, R, R, 0, Math.PI * 2);
      ctx.clip();

      const sky = ctx.createRadialGradient(R * 0.9, R * 0.85, 0, R, R, R);
      sky.addColorStop(0, "#2b1754");
      sky.addColorStop(0.6, "#160d31");
      sky.addColorStop(1, "#07050f");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, size, size);

      ctx.globalCompositeOperation = "lighter";
      /* three nebulae orbit the centre, wide enough to colour the whole sphere */
      const g = now.glow;
      cloud(R + Math.cos(time * 0.11) * R * 0.45, R + Math.sin(time * 0.13) * R * 0.38, R * 1.05, "140,90,255", 0.32 * g);
      cloud(R + Math.cos(time * 0.09 + 2.1) * R * 0.5, R + Math.sin(time * 0.1 + 1.2) * R * 0.45, R * 0.95, "60,200,240", 0.2 * g);
      cloud(R + Math.cos(time * 0.07 + 4) * R * 0.42, R + Math.sin(time * 0.12 + 3) * R * 0.4, R * 0.85, "255,110,190", 0.14 * g);

      const breath = 1 + Math.sin(time * 1.7) * now.breathe;
      const beat = now.pulse * Math.max(0, Math.sin(time * 6.2)) ** 3;
      const tilt = 0.8 + Math.sin(time * 0.15) * 0.06;
      const turn = -0.45 + Math.sin(time * 0.05) * 0.08;
      const ct = Math.cos(turn), st = Math.sin(turn);
      /* the field turns around an axis leaning 25 degrees */
      const cs = Math.cos(spin), sn = Math.sin(spin), lean = 0.44, cl = Math.cos(lean), sl = Math.sin(lean);

      for (const s of stars) {
        let px: number, py: number, depth: number, fade = 1;
        if (s.kind === 2) {
          const x1 = s.x * cs + s.z * sn, z1 = -s.x * sn + s.z * cs;
          const y2 = s.y * cl - z1 * sl, z2 = s.y * sl + z1 * cl;
          [px, py] = lens(x1 * R * 0.98 * breath, y2 * R * 0.98 * breath);
          depth = (z2 + 1) / 2;
          fade = 0.35 + 0.65 * depth;
        } else {
          const spiral = s.kind === 1 ? 0 : Math.min(s.t, 1) * 2.6 * Math.PI * now.wind;
          const a = s.a0 + spiral + phase / (0.26 + s.t);
          const r = (s.t * 0.92 + s.dr) * R * breath * (1 + beat * 0.07 * (1 - Math.min(s.t, 1)));
          const x = Math.cos(a) * r, y = Math.sin(a) * r * tilt;
          [px, py, depth] = lens(x * ct - y * st, x * st + y * ct);
          fade = 0.8 + 0.2 * Math.sin(a);
        }
        const twinkle = 0.78 + 0.22 * Math.sin(time * s.tw + s.ph);
        const a = s.alpha * fade * twinkle * (1 + beat * 0.6 * (1 - Math.min(s.t, 1)));
        if (a < 0.02) continue;
        ctx.globalAlpha = Math.min(1, a);
        const d = s.size * 2.5 * (1 + beat * 0.35 * (1 - Math.min(s.t, 1))) * (s.kind === 2 ? 0.7 + 0.5 * depth : 1);
        ctx.drawImage(spr[s.col], px - d / 2, py - d / 2, d, d);
      }
      ctx.globalAlpha = 1;

      /* the core and its bulge, brighter while answering */
      const coreR = R * (0.42 + beat * 0.14) * breath;
      const core = ctx.createRadialGradient(R, R, 0, R, R, coreR);
      core.addColorStop(0, "rgba(255,247,232,.95)");
      core.addColorStop(0.2, `rgba(255,205,236,${0.55 + beat * 0.3})`);
      core.addColorStop(0.55, `rgba(170,125,255,${0.2 * g})`);
      core.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, size, size);

      /* glass */
      ctx.globalCompositeOperation = "source-over";
      const shine = ctx.createRadialGradient(R * 0.6, R * 0.4, 0, R * 0.6, R * 0.4, R * 0.95);
      shine.addColorStop(0, "rgba(255,255,255,.2)");
      shine.addColorStop(0.4, "rgba(255,255,255,.04)");
      shine.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, size, size);
      const rim = ctx.createRadialGradient(R, R, R * 0.78, R, R, R);
      rim.addColorStop(0, "rgba(4,3,12,0)");
      rim.addColorStop(1, "rgba(4,3,12,.5)");
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();

      const edge = ctx.createLinearGradient(0, 0, 0, size);
      edge.addColorStop(0, "rgba(255,255,255,.5)");
      edge.addColorStop(0.5, "rgba(200,180,255,.12)");
      edge.addColorStop(1, "rgba(140,220,255,.32)");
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
      spin += dt * now.speed * 0.35;
      draw(dt);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    if (still) {
      time = 4; phase = 0.8; spin = 0.6;
      draw(1);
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
