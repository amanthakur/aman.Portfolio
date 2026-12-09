/* One set of dots that re-forms into a new word whenever the label changes.
   An empty label scatters the dots: noise, before the first signal. */

type P = { x: number; y: number; tx: number; ty: number; d: number; c: string; s: number };
export type MorphApi = { show(label: string): void; stop(): void };

/* rows: how many dots fit in the canvas height. Fewer rows, bigger dots. */
export function dotMorph(canvas: HTMLCanvasElement, labels: string[], palette: string[], calm: boolean, rows = 34): MorphApi {
  const ctx = canvas.getContext("2d")!;
  const off = document.createElement("canvas");
  const oc = off.getContext("2d", { willReadFrequently: true })!;
  let W = 0, H = 0, dpr = 1, raf = 0, current = "";
  let targets: Record<string, [number, number][]> = {};
  let dots: P[] = [];

  /* Where the dots sit for each label, sampled on a grid from the text drawn in Geist Mono. */
  const sample = (label: string, step: number) => {
    off.width = W; off.height = H;
    oc.clearRect(0, 0, W, H);
    oc.fillStyle = "#000";
    let size = H * .78;
    oc.font = `800 ${size}px "Geist Mono", ui-monospace, monospace`;
    const w = oc.measureText(label).width;
    if (w > W * .96) { size *= W * .96 / w; oc.font = `800 ${size}px "Geist Mono", ui-monospace, monospace`; }
    oc.textAlign = "center";
    oc.textBaseline = "middle";
    oc.fillText(label, W / 2, H / 2 + size * .04);
    const data = oc.getImageData(0, 0, W, H).data, pts: [number, number][] = [];
    for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) if (data[((y | 0) * W + (x | 0)) * 4 + 3] > 128) pts.push([x, y]);
    return pts;
  };

  const scatter = () => [Math.random() * W, Math.random() * H] as [number, number];
  /* Noise with a soft edge: dense in the middle, thinning out, never a hard box. */
  const cloud = () => {
    const a = Math.random() * Math.PI * 2, r = Math.pow(Math.random(), .7);
    return [W / 2 + Math.cos(a) * r * W * .42, H / 2 + Math.sin(a) * r * H * .46] as [number, number];
  };

  const build = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    canvas.width = W * dpr; canvas.height = H * dpr;
    const step = Math.max(5, Math.round(H / rows));
    targets = {};
    labels.forEach(l => { if (l) targets[l] = sample(l, step); });
    const n = Math.max(80, ...Object.values(targets).map(t => t.length));
    const radius = step * .36;
    dots = Array.from({ length: n }, (_, i) => {
      const [x, y] = scatter();
      return { x, y, tx: x, ty: y, d: Math.random() * .35, c: palette[i % palette.length], s: radius * (.75 + Math.random() * .5) };
    });
    aim(current, true);
  };

  /* Give every dot a place in the new label; spare dots share places so nothing is left floating. */
  const aim = (label: string, jump = false) => {
    const t = targets[label];
    const order = [...dots.keys()].sort(() => Math.random() - .5);
    order.forEach((i, k) => {
      const p = dots[i];
      const [tx, ty] = t && t.length ? t[k % t.length] : cloud();
      p.tx = tx; p.ty = ty; p.d = Math.random() * .3;
      if (jump || calm) { p.x = tx; p.y = ty; }
    });
    start = performance.now();
    kick();
  };

  let start = 0;
  const draw = (now: number) => {
    raf = 0;
    const t = Math.min(1.4, (now - start) / 900);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let moving = false;
    for (const p of dots) {
      const k = Math.max(0, Math.min(1, (t - p.d) / .9));
      const e = k < 1 ? .14 + .1 * k : 1;
      p.x += (p.tx - p.x) * e; p.y += (p.ty - p.y) * e;
      if (Math.abs(p.tx - p.x) > .3 || Math.abs(p.ty - p.y) > .3) moving = true;
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill();
    }
    if (moving) kick();
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

  const sizes = new ResizeObserver(() => build());
  sizes.observe(canvas);
  build();

  return {
    show(label: string) { if (label !== current) { current = label; aim(label); } },
    stop() { sizes.disconnect(); if (raf) cancelAnimationFrame(raf); }
  };
}
