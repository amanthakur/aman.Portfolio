/* Neev charts and answer cards. Every chart is plain SVG drawn from its data, labelled for screen
   readers, with the numbers also available as text. The data is sample data. */
import { useState } from "react";
import { K, type Item } from "./k";

const C1 = "var(--accent)", C2 = "#e0447c", C3 = "#1f8a8a";

/* ---------- Bar list ---------- */
function BarList() {
  const d: [string, number][] = [["Case studies", 1840], ["Skills and tools", 920], ["Career", 610], ["Outside work", 340], ["Contact", 120]];
  const max = d[0][1];
  return (
    <div className="nv-card nv-chart">
      <div className="nv-plan-h"><b>Where visitors go</b><span className="nv-small">Last 30 days</span></div>
      <ul className="nv-barlist">
        {d.map(([n, v]) => <li key={n}><span className="nv-barlist-bar" style={{ width: `${(v / max) * 100}%` }}><span>{n}</span></span><span className="nv-num">{v.toLocaleString("en-IN")}</span></li>)}
      </ul>
    </div>
  );
}

/* ---------- Area chart with a readout ---------- */
const WEEKS = ["Oct 6", "Oct 13", "Oct 20", "Oct 27", "Nov 3", "Nov 10", "Nov 17", "Nov 24", "Dec 1", "Dec 8", "Dec 15"];
const VIS = [310, 280, 360, 420, 390, 470, 520, 480, 610, 590, 680];
const ASK = [90, 85, 110, 140, 120, 160, 190, 170, 230, 220, 260];
function AreaChart() {
  const [at, setAt] = useState(VIS.length - 1);
  const W = 320, H = 140, max = 700;
  const x = (i: number) => (i / (VIS.length - 1)) * W, y = (v: number) => H - (v / max) * H;
  const line = (d: number[]) => d.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join("");
  return (
    <div className="nv-card nv-chart">
      <div className="nv-plan-h"><b>Visitors and questions</b><span className="nv-small">Weekly</span></div>
      <p className="nv-readout" aria-live="polite"><span>{WEEKS[at]}</span><span><i style={{ background: C1 }} />Visitors <b className="nv-num">{VIS[at]}</b></span><span><i style={{ background: C2 }} />Questions <b className="nv-num">{ASK[at]}</b></span></p>
      <svg className="nv-area" viewBox={`0 0 ${W} ${H + 18}`} role="img" aria-label={`Visitors rose from ${VIS[0]} to ${VIS[VIS.length - 1]} a week, questions from ${ASK[0]} to ${ASK[ASK.length - 1]}.`}
        onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.round(((e.clientX - r.left) / r.width) * (VIS.length - 1))); }}>
        {[0, 1, 2, 3].map(g => <line key={g} x1={0} x2={W} y1={(H / 3) * g} y2={(H / 3) * g} className="nv-grid" />)}
        <path d={`${line(VIS)}L${W} ${H}L0 ${H}Z`} style={{ fill: C1 }} className="nv-fill" />
        <path d={line(VIS)} style={{ stroke: C1 }} className="nv-line" />
        <path d={line(ASK)} style={{ stroke: C2 }} className="nv-line" />
        <line x1={x(at)} x2={x(at)} y1={0} y2={H} className="nv-cursor" />
        <circle cx={x(at)} cy={y(VIS[at])} r={4} style={{ fill: C1 }} className="nv-dot" />
        <circle cx={x(at)} cy={y(ASK[at])} r={4} style={{ fill: C2 }} className="nv-dot" />
        {[0, 5, 10].map(i => <text key={i} x={x(i)} y={H + 14} textAnchor={i === 0 ? "start" : i === 10 ? "end" : "middle"}>{WEEKS[i]}</text>)}
      </svg>
      <input type="range" className="nv-range nv-chart-scrub" min={0} max={VIS.length - 1} value={at} onChange={e => setAt(+e.target.value)} aria-label="Week" aria-valuetext={`${WEEKS[at]}: ${VIS[at]} visitors, ${ASK[at]} questions`}
        style={{ "--p": `${(at / (VIS.length - 1)) * 100}%` } as React.CSSProperties} />
    </div>
  );
}

/* ---------- Contributions ---------- */
function Contributions() {
  /* A steady pseudo-random year so the picture is the same on every load. */
  const cells = Array.from({ length: 26 * 7 }, (_, i) => { const s = Math.sin(i * 12.9898) * 43758.5453; const r = s - Math.floor(s); return i % 7 > 4 ? Math.floor(r * 2) : Math.floor(r * 5); });
  const total = cells.reduce((a, b) => a + b, 0);
  return (
    <div className="nv-card nv-chart">
      <div className="nv-plan-h"><b>Design commits</b><span className="nv-small nv-num">{total} in 6 months</span></div>
      <div className="nv-contrib" role="img" aria-label={`${total} commits over 26 weeks, busiest on weekdays`}>
        {cells.map((c, i) => <i key={i} data-l={c} />)}
      </div>
      <p className="nv-legend-scale nv-small" aria-hidden="true">Less {[0, 1, 2, 3, 4].map(l => <i key={l} data-l={l} />)} More</p>
    </div>
  );
}

/* ---------- Activity rings ---------- */
function Rings() {
  const r: [string, number, string, string][] = [["Research", .82, C1, "41 of 50 hours"], ["Design", .64, C2, "32 of 50 hours"], ["Review", .45, C3, "9 of 20 sessions"]];
  return (
    <div className="nv-card nv-chart nv-rings-card">
      <svg viewBox="0 0 120 120" className="nv-rings" role="img" aria-label={r.map(([n, p]) => `${n} ${Math.round(p * 100)}%`).join(", ")}>
        {r.map(([n, p, c], i) => {
          const rad = 50 - i * 14, len = 2 * Math.PI * rad;
          return (
            <g key={n} style={{ color: c }}>
              <circle cx="60" cy="60" r={rad} className="nv-ring-bg" />
              <circle cx="60" cy="60" r={rad} className="nv-ring-fg" style={{ strokeDasharray: len, strokeDashoffset: len * (1 - p) }} />
            </g>
          );
        })}
      </svg>
      <ul className="nv-legend nv-legend-col">{r.map(([n, p, c, d]) => <li key={n}><i style={{ background: c }} /><span><b>{n}</b> <span className="nv-num">{Math.round(p * 100)}%</span><span className="nv-small">{d}</span></span></li>)}</ul>
    </div>
  );
}

/* ---------- Funnel ---------- */
function Funnel() {
  const d: [string, number][] = [["Opened the site", 4212], ["Asked a question", 1086], ["Opened a case study", 642], ["Wrote to me", 58]];
  return (
    <div className="nv-card nv-chart">
      <div className="nv-plan-h"><b>From visit to message</b><span className="nv-small">December</span></div>
      <ol className="nv-funnel">
        {d.map(([n, v], i) => (
          <li key={n}>
            <span className="nv-funnel-bar" style={{ width: `${Math.max(6, (v / d[0][1]) * 100)}%` }} />
            <span><b>{n}</b><span className="nv-num">{v.toLocaleString("en-IN")}</span>{i > 0 && <span className="nv-small nv-num">{Math.round((v / d[i - 1][1]) * 100)}% of the step before</span>}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Combo: bars and a line ---------- */
function Combo() {
  const m = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], bars = [12, 18, 15, 22, 26, 31], rate = [3.1, 3.4, 2.9, 3.8, 4.2, 4.6];
  const W = 300, H = 120;
  const bw = W / bars.length;
  return (
    <div className="nv-card nv-chart">
      <div className="nv-plan-h"><b>Interviews and reply rate</b></div>
      <ul className="nv-legend"><li><i style={{ background: C1 }} />Interviews</li><li><i style={{ background: C2 }} />Reply rate, %</li></ul>
      <svg className="nv-area" viewBox={`0 0 ${W} ${H + 18}`} role="img" aria-label={m.map((x, i) => `${x}: ${bars[i]} interviews, ${rate[i]}% replies`).join("; ")}>
        {bars.map((b, i) => <rect key={i} x={i * bw + bw * .2} width={bw * .6} y={H - (b / 35) * H} height={(b / 35) * H} rx={4} style={{ fill: C1 }} className="nv-barfill" />)}
        <path d={rate.map((r, i) => `${i ? "L" : "M"}${i * bw + bw / 2} ${H - (r / 5) * H}`).join("")} style={{ stroke: C2 }} className="nv-line" />
        {rate.map((r, i) => <circle key={i} cx={i * bw + bw / 2} cy={H - (r / 5) * H} r={3.5} style={{ fill: C2 }} className="nv-dot" />)}
        {m.map((x, i) => <text key={x} x={i * bw + bw / 2} y={H + 14} textAnchor="middle">{x}</text>)}
      </svg>
    </div>
  );
}

/* ---------- Answer cards: weather and a stock ---------- */
export function WeatherCard() {
  const days: [string, string, number, number][] = [["Fri", "sunny", 21, 9], ["Sat", "sunny", 22, 10], ["Sun", "cloud", 19, 9], ["Mon", "rain", 16, 8], ["Tue", "cloud", 18, 8]];
  return (
    <section className="nv-gen nv-weather" aria-label="Weather in Chandigarh, sample">
      <div className="nv-weather-now">
        <K n="sunny" />
        <div><b className="nv-num">21°</b><span>Clear, light haze</span></div>
        <div className="nv-weather-meta"><span>Chandigarh</span><span className="nv-small">Feels like 19°. Wind 6 km/h</span></div>
      </div>
      <ol className="nv-weather-days">{days.map(([d, ic, h, l]) => <li key={d} aria-label={`${d}: high ${h}, low ${l}`}><span>{d}</span><K n={ic as "sunny"} /><b className="nv-num">{h}°</b><span className="nv-num">{l}°</span></li>)}</ol>
      <p className="nv-gen-src">Sample data</p>
    </section>
  );
}
export function StockCard() {
  const d = [212, 214, 211, 216, 219, 218, 222, 225, 223, 228, 231, 229, 234];
  const W = 260, H = 60, min = 208, max = 236;
  const pts = d.map((v, i) => `${(i / (d.length - 1)) * W},${H - ((v - min) / (max - min)) * H}`).join(" ");
  return (
    <section className="nv-gen nv-stock" aria-label="Sample stock answer card">
      <div className="nv-plan-h"><span><b>NEEV</b> <span className="nv-small">Sample Design Co.</span></span><span className="nv-delta" data-up="true"><K n="trendUp" />+2.4%</span></div>
      <b className="nv-stat-v nv-num">₹234.10</b>
      <svg viewBox={`0 0 ${W} ${H}`} className="nv-spark nv-spark-l" role="img" aria-label="Up from 212 to 234 over two weeks"><polyline points={pts} style={{ stroke: C3 }} /><polygon points={`0,${H} ${pts} ${W},${H}`} style={{ fill: C3 }} /></svg>
      <dl className="nv-stock-dl"><div><dt>Open</dt><dd className="nv-num">231.20</dd></div><div><dt>High</dt><dd className="nv-num">235.00</dd></div><div><dt>Low</dt><dd className="nv-num">229.80</dd></div></dl>
      <p className="nv-gen-src">Sample data, not a real company</p>
    </section>
  );
}

export const CHARTS: Item[] = [
  { id: "bar-list", name: "Bar list", desc: "Ranked items with a bar behind each label. The fastest chart to read when order matters.", demo: () => <BarList /> },
  { id: "area-chart", name: "Area chart", desc: "Change over time. Point or use the slider under it to read any week.", demo: () => <AreaChart /> },
  { id: "combo-chart", name: "Combo chart", desc: "A count as bars and a rate as a line, when both share the same months.", demo: () => <Combo /> },
  { id: "funnel", name: "Funnel", desc: "How many people reach each step, and what share of the step before.", demo: () => <Funnel /> },
  { id: "contributions", name: "Contributions", desc: "Activity by day across months, five steps of one colour.", demo: () => <Contributions /> },
  { id: "activity-rings", name: "Activity rings", desc: "Progress toward up to three goals, nested, each with its own colour and a written value.", demo: () => <Rings /> },
  { id: "weather", name: "Weather answer", desc: "An answer the assistant draws instead of writing: now, and the days ahead.", demo: () => <WeatherCard /> },
  { id: "stock", name: "Stock answer", desc: "A price, its change and its recent shape, as an answer card.", demo: () => <StockCard /> }
];
