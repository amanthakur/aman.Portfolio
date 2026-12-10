/* =========================================================
   The brain: a side view built from dots, with hubs joined by threads
   that carry small pulses. Pick a hub and the pulses start from it.
   Runs only while on screen; with reduced motion it draws once.
   ========================================================= */

export type BrainApi = { select(i: number): void; point(x: number, y: number): void; run(on: boolean): void; stop(): void };

/* Where the brain sits in its canvas, as fractions. The canvas keeps a 16:10 shape,
   so labels placed with brainSpot line up with the hubs at any size. */
const BOX = { x: 0.10625, w: 0.7875, y: 0.05, h: 0.9 };
export const brainSpot = (u: number, v: number) => ({ left: `${(BOX.x + u * BOX.w) * 100}%`, top: `${(BOX.y + v * BOX.h) * 100}%` });

/* The outline, in a space 1.4 wide and 1 tall: lobes, the cerebellum and the brain stem. */
const LOBES: [number, number, number][] = [[0.34, 0.4, 0.24], [0.55, 0.25, 0.22], [0.85, 0.22, 0.22], [1.1, 0.36, 0.2], [0.75, 0.5, 0.3], [1.0, 0.72, 0.16]];
function inside(x: number, y: number) {
  if (((x - 0.66) / 0.6) ** 2 + ((y - 0.46) / 0.32) ** 2 <= 1) return true;
  if (x > 0.78 && x < 0.88 && y > 0.66 && y < 0.98 - (x - 0.78) * 0.6) return true;
  return LOBES.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r);
}

/* Threads between hubs, by index. */
const LINKS: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 4], [1, 4], [4, 2], [4, 5], [2, 5], [3, 5], [0, 4]];

type Dot = { x: number; y: number; c: string; a: number; ph: number; sp: number; r: number };
type Pulse = { link: number; from: number; t: number; dur: number };

export function brain(canvas: HTMLCanvasElement, hubs: readonly (readonly [number, number])[], palette: string[], calm: boolean): BrainApi {
  const ctx = canvas.getContext("2d")!;
  const [ink, accent, soft, pink] = palette;
  let W = 0, H = 0, dpr = 1;
  let dots: Dot[] = [], edges: [number, number][] = [];
  let hubXY: [number, number][] = [];
  let sel = 0, running = false, raf = 0, last = 0, spawnIn = 0;
  let pulses: Pulse[] = [];
  /* When the hub was picked, for the ripple; where the pointer is, for the lens. */
  let picked = -1e9, mx = -1e4, my = -1e4;

  const px = (u: number, v: number): [number, number] => [(BOX.x + u * BOX.w) * W, (BOX.y + v * BOX.h) * H];

  function build() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* Dots on a jittered grid, kept where they fall inside the outline. */
    const step = 1.4 / Math.max(26, Math.min(64, Math.round(W / 13)));
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    dots = [];
    for (let y = 0; y <= 1; y += step) for (let x = 0; x <= 1.4; x += step) {
      const jx = x + (rnd() - .5) * step * .7, jy = y + (rnd() - .5) * step * .7;
      if (!inside(jx, jy)) continue;
      const [cx, cy] = px(jx / 1.4, jy);
      const k = rnd();
      dots.push({ x: cx, y: cy, c: k < .55 ? soft : k < .85 ? accent : ink, a: .3 + rnd() * .5, ph: rnd() * 6.28, sp: .6 + rnd() * 1.2, r: 1.1 + rnd() * rnd() * 2.2 });
    }
    /* A faint mesh between near neighbours, at most three each. */
    const reach = (step / 1.4) * BOX.w * W * 1.55;
    edges = [];
    dots.forEach((d, i) => {
      let n = 0;
      for (let j = i + 1; j < dots.length && n < 3; j++) {
        const e = dots[j];
        if (Math.abs(e.y - d.y) > reach) continue;
        if ((e.x - d.x) ** 2 + (e.y - d.y) ** 2 < reach * reach) { edges.push([i, j]); n++; }
      }
    });
    hubXY = hubs.map(([u, v]) => px(u, v));
  }

  /* A thread is a gentle curve; this gives a point along it. */
  function along(link: number, t: number, from: number): [number, number] {
    const [a, b] = LINKS[link];
    const [p, q] = from === a ? [hubXY[a], hubXY[b]] : [hubXY[b], hubXY[a]];
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const bend = (from === a ? 1 : -1) * .16;
    const cx = mx - dy * bend, cy = my + dx * bend;
    const u = 1 - t;
    return [u * u * p[0] + 2 * u * t * cx + t * t * q[0], u * u * p[1] + 2 * u * t * cy + t * t * q[1]];
  }

  function draw(time: number) {
    ctx.clearRect(0, 0, W, H);
    const tw = calm ? 0 : time / 1000;
    const [hx, hy] = hubXY[sel] || [W / 2, H / 2];
    /* A soft light sits behind the chosen hub, so the region it belongs to glows. */
    const glow = ctx.createRadialGradient(hx, hy, 0, hx, hy, W * .32);
    glow.addColorStop(0, accent); glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = .16; ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    const reachSel = W * .2, lens = Math.max(60, W * .08);
    ctx.lineWidth = 1;
    ctx.strokeStyle = ink; ctx.globalAlpha = .07;
    ctx.beginPath();
    for (const [i, j] of edges) { ctx.moveTo(dots[i].x, dots[i].y); ctx.lineTo(dots[j].x, dots[j].y); }
    ctx.stroke();
    for (const d of dots) {
      /* Dots near the chosen hub brighten and swell; dots under the pointer lift a little. */
      const ds = Math.hypot(d.x - hx, d.y - hy), boost = Math.max(0, 1 - ds / reachSel);
      const dp = Math.hypot(d.x - mx, d.y - my), lift = Math.max(0, 1 - dp / lens);
      const tw2 = calm ? 1 : .72 + .28 * Math.sin(tw * d.sp + d.ph);
      ctx.globalAlpha = Math.min(1, d.a * tw2 + boost * .45 + lift * .35);
      ctx.fillStyle = boost > .35 ? accent : d.c;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * (1 + boost * .7 + lift * .8), 0, 6.283); ctx.fill();
    }
    /* A ripple runs out from a newly picked hub. */
    const age = (time - picked) / 1100;
    if (!calm && age >= 0 && age < 1) {
      ctx.globalAlpha = (1 - age) * .5; ctx.strokeStyle = accent; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(hx, hy, 12 + age * W * .18, 0, 6.283); ctx.stroke();
    }
    /* Threads: brighter where they touch the chosen hub. */
    LINKS.forEach(([a, b], k) => {
      const on = a === sel || b === sel;
      ctx.globalAlpha = on ? .55 : .16; ctx.strokeStyle = accent; ctx.lineWidth = on ? 1.6 : 1;
      ctx.beginPath();
      for (let s = 0; s <= 24; s++) { const [x, y] = along(k, s / 24, a); if (s) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke();
    });
    for (const p of pulses) {
      const [x, y] = along(p.link, Math.min(1, p.t), p.from);
      ctx.fillStyle = pink;
      /* A short comet tail behind each pulse. */
      for (let k = 1; k <= 6; k++) {
        const t = p.t - k * .025;
        if (t <= 0) break;
        const [tx, ty] = along(p.link, t, p.from);
        ctx.globalAlpha = .5 * (1 - k / 7); ctx.beginPath(); ctx.arc(tx, ty, 2.4 * (1 - k / 8), 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = .18; ctx.beginPath(); ctx.arc(x, y, 7, 0, 6.283); ctx.fill();
      ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 6.283); ctx.fill();
    }
    hubXY.forEach(([x, y], i) => {
      const on = i === sel;
      if (on) { ctx.globalAlpha = .16; ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(x, y, 22 + (calm ? 0 : Math.sin(tw * 2.4) * 2.5), 0, 6.283); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.fillStyle = on ? accent : ink;
      ctx.beginPath(); ctx.arc(x, y, on ? 7 : 4.5, 0, 6.283); ctx.fill();
      ctx.globalAlpha = on ? .9 : .5; ctx.strokeStyle = on ? accent : ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, on ? 11 : 8, 0, 6.283); ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  function frame(now: number) {
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    spawnIn -= dt;
    if (spawnIn <= 0 && pulses.length < 9) {
      const mine = LINKS.map((l, k) => [l, k] as const).filter(([l]) => l[0] === sel || l[1] === sel);
      const pickMine = Math.random() < .75 && mine.length;
      const k = pickMine ? mine[Math.floor(Math.random() * mine.length)][1] : Math.floor(Math.random() * LINKS.length);
      const [a, b] = LINKS[k];
      pulses.push({ link: k, from: pickMine ? sel : Math.random() < .5 ? a : b, t: 0, dur: 900 + Math.random() * 700 });
      spawnIn = 260 + Math.random() * 260;
    }
    pulses.forEach(p => { p.t += dt / p.dur; });
    pulses = pulses.filter(p => p.t < 1);
    draw(now);
    if (running) raf = requestAnimationFrame(frame);
  }

  build();
  draw(0);
  const ro = new ResizeObserver(() => { build(); if (!running) draw(performance.now()); });
  ro.observe(canvas);

  return {
    select(i) { if (i !== sel) picked = performance.now(); sel = i; if (!running) draw(performance.now()); },
    point(x, y) { mx = x; my = y; },
    run(on) {
      if (calm || on === running) return;
      running = on;
      if (on) { last = 0; raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf);
    },
    stop() { running = false; cancelAnimationFrame(raf); ro.disconnect(); }
  };
}
