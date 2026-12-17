/* Neev base components, I to T. */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Icon } from "../../lib/icons";
import { PROJECTS } from "../../data/content";
import { K, roveKeys, useDismiss, type Item } from "./k";

/* ---------- Input ---------- */
function Input() {
  const [v, setV] = useState("aman@");
  const ok = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v);
  return (
    <div className="nv-grid2">
      <div className="nv-field">
        <label htmlFor="nv-in1">Work email</label>
        <div className="nv-input"><Icon name="mail" /><input id="nv-in1" type="email" value={v} aria-invalid={!ok} aria-describedby="nv-in1-h" onChange={e => setV(e.target.value)} />{ok && <Icon name="check" />}</div>
        <p className={ok ? "nv-hint" : "nv-hint nv-err"} id="nv-in1-h">{ok ? "Looks right." : "Add the part after the @, like amanux.online"}</p>
      </div>
      <div className="nv-field">
        <label htmlFor="nv-in2">Portfolio address</label>
        <div className="nv-input"><span className="nv-affix">https://</span><input id="nv-in2" defaultValue="amanux.online" /></div>
        <p className="nv-hint">Without www</p>
      </div>
      <div className="nv-field">
        <label htmlFor="nv-in3">Team</label>
        <div className="nv-input" data-disabled="true"><input id="nv-in3" defaultValue="Design" disabled /><Icon name="lock" /></div>
        <p className="nv-hint">Set by your admin</p>
      </div>
      <div className="nv-field">
        <label htmlFor="nv-in4">Search projects</label>
        <div className="nv-input"><Icon name="search" /><input id="nv-in4" type="search" placeholder="Health care, security…" /><kbd>/</kbd></div>
      </div>
    </div>
  );
}

/* ---------- Input OTP ---------- */
function InputOTP() {
  const N = 6;
  const [d, setD] = useState<string[]>(Array(N).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const code = d.join("");
  const set = (i: number, s: string) => {
    const digits = s.replace(/\D/g, "").slice(0, N - i).split("");
    if (!digits.length) return;
    setD(o => { const n = [...o]; digits.forEach((c, j) => { n[i + j] = c; }); return n; });
    refs.current[Math.min(N - 1, i + digits.length)]?.focus();
  };
  return (
    <div className="nv-field">
      <span className="nv-label" id="nv-otp-l">Code sent to +91 98•••• 4210</span>
      <div className="nv-otp" role="group" aria-labelledby="nv-otp-l" data-done={code.length === N}>
        {d.map((c, i) => (
          <input key={i} ref={el => { refs.current[i] = el; }} inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"} maxLength={N} value={c}
            aria-label={`Digit ${i + 1} of ${N}`}
            onChange={e => set(i, e.target.value)}
            onPaste={e => { e.preventDefault(); set(i, e.clipboardData.getData("text")); }}
            onKeyDown={e => {
              if (e.key === "Backspace" && !c && i > 0) { e.preventDefault(); setD(o => o.map((x, j) => (j === i - 1 ? "" : x))); refs.current[i - 1]?.focus(); }
              else if (e.key === "Backspace") setD(o => o.map((x, j) => (j === i ? "" : x)));
              else if (e.key === "ArrowLeft") refs.current[i - 1]?.focus();
              else if (e.key === "ArrowRight") refs.current[i + 1]?.focus();
            }} />
        ))}
      </div>
      <p className="nv-hint" role="status">{code.length === N ? "Checking the code…" : "Paste works too. Resend in 0:24"}</p>
    </div>
  );
}

/* ---------- Link button ---------- */
function LinkButton() {
  return (
    <div className="nv-stack-y">
      <p>Read the <a className="nv-link" href="#k-link-button">Watch Out case study</a> for the full research.</p>
      <div className="nv-row">
        <button type="button" className="nv-linkbtn">Show all 12 answers</button>
        <a className="nv-linkbtn" href="https://www.behance.net" target="_blank" rel="noreferrer">Behance<Icon name="out" /><span className="sr-only">(opens in a new tab)</span></a>
        <button type="button" className="nv-linkbtn nv-danger">Remove from shortlist</button>
      </div>
    </div>
  );
}

/* ---------- Meter ---------- */
function Meter() {
  const parts: [string, number, string][] = [["Case studies", 41, "var(--accent)"], ["Images", 23, "#e0447c"], ["Video", 12, "#1f8a8a"]];
  const used = parts.reduce((a, [, n]) => a + n, 0);
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <div className="nv-meter-h"><b>Storage</b><span className="nv-num">{used} of 100 GB</span></div>
      <div className="nv-meter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={used} aria-valuetext={`${used} of 100 gigabytes used`}>
        {parts.map(([n, v, c]) => <i key={n} style={{ width: `${v}%`, background: c }} />)}
      </div>
      <ul className="nv-legend">{parts.map(([n, v, c]) => <li key={n}><i style={{ background: c }} />{n}<span className="nv-num">{v} GB</span></li>)}</ul>
      <div className="nv-meter-h"><b>Password strength</b><span>Strong</span></div>
      <div className="nv-meter nv-meter-steps" role="meter" aria-label="Password strength" aria-valuemin={0} aria-valuemax={4} aria-valuenow={3} aria-valuetext="Strong">
        {[1, 2, 3, 4].map(s => <i key={s} data-on={s <= 3} />)}
      </div>
    </div>
  );
}

/* ---------- Modal ---------- */
function Modal() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [res, setRes] = useState("");
  return (
    <div className="nv-stack-y">
      <button type="button" className="btn" onClick={() => dlg.current?.showModal()}><K n="trash" />Delete conversation</button>
      {res && <p className="nv-small" role="status">{res}</p>}
      <dialog ref={dlg} className="nv-dialog nv-modal" aria-labelledby="nv-modal-t" aria-describedby="nv-modal-d" onClose={() => setRes(r => r || "Kept the conversation.")}
        onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <h4 id="nv-modal-t">Delete this conversation?</h4>
        <p id="nv-modal-d">The 14 messages and two shared files go with it. This can’t be undone.</p>
        <div className="nv-modal-foot">
          <button type="button" className="btn" autoFocus onClick={() => { setRes("Kept the conversation."); dlg.current?.close(); }}>Keep it</button>
          <button type="button" className="btn nv-btn-danger" onClick={() => { setRes("Conversation deleted."); dlg.current?.close(); }}>Delete</button>
        </div>
      </dialog>
    </div>
  );
}

/* ---------- Notification ---------- */
function Notification() {
  const rows: [string, string, string, string, string?][] = [
    ["info", "info", "New answer style", "Answers now cite the case study they come from.", "See an example"],
    ["ok", "check", "CV sent", "aman-thakur-cv.pdf went to priya@studio.in."],
    ["warn", "warn", "Your session ends in 5 minutes", "Save the draft or it will be lost.", "Save draft"],
    ["err", "alert", "The upload failed", "persona-board.fig is over 25 MB. Export a smaller file and try again.", "Try again"]
  ];
  const [gone, setGone] = useState<string[]>([]);
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      {rows.filter(r => !gone.includes(r[2])).map(([tone, ic, t, d, a]) => (
        <div key={t} className={`nv-note nv-note-${tone}`} role={tone === "err" ? "alert" : "status"}>
          <span className="nv-note-ic">{ic === "warn" || ic === "info" ? <K n={ic} /> : <Icon name={ic} />}</span>
          <div><b>{t}</b><p>{d}</p>{a && <button type="button" className="nv-linkbtn">{a}</button>}</div>
          <button type="button" className="nv-x nv-x-s" aria-label={`Dismiss: ${t}`} onClick={() => setGone(g => [...g, t])}><Icon name="close" /></button>
        </div>
      ))}
      {gone.length > 0 && <button type="button" className="btn ghost" onClick={() => setGone([])}>Show all again</button>}
    </div>
  );
}

/* ---------- Number field ---------- */
function NumberField() {
  const [n, setN] = useState(3);
  const min = 1, max = 12;
  const clamp = (v: number) => Math.max(min, Math.min(max, v));
  return (
    <div className="nv-field">
      <label htmlFor="nv-num">Seats</label>
      <div className="nv-numfield">
        <button type="button" aria-label="One fewer seat" disabled={n <= min} onClick={() => setN(v => clamp(v - 1))}><K n="minus" /></button>
        <input id="nv-num" className="nv-num" inputMode="numeric" value={n} aria-describedby="nv-num-h"
          onChange={e => { const v = parseInt(e.target.value, 10); if (!Number.isNaN(v)) setN(clamp(v)); }}
          onKeyDown={e => { if (e.key === "ArrowUp") { e.preventDefault(); setN(v => clamp(v + 1)); } if (e.key === "ArrowDown") { e.preventDefault(); setN(v => clamp(v - 1)); } }} />
        <button type="button" aria-label="One more seat" disabled={n >= max} onClick={() => setN(v => clamp(v + 1))}><Icon name="plus" /></button>
      </div>
      <p className="nv-hint" id="nv-num-h">{min} to {max}. ₹{(n * 499).toLocaleString("en-IN")} a month</p>
    </div>
  );
}

/* ---------- Pagination ---------- */
function Pagination() {
  const total = 24;
  const [p, setP] = useState(7);
  const pages = [...new Set([1, p - 1, p, p + 1, total].filter(x => x >= 1 && x <= total))].sort((a, b) => a - b);
  const out: (number | string)[] = [];
  pages.forEach((x, i) => { if (i && x - pages[i - 1] > 1) out.push(`gap${i}`); out.push(x); });
  return (
    <nav className="nv-pages" aria-label="Pages">
      <button type="button" disabled={p === 1} onClick={() => setP(p - 1)} aria-label="Previous page"><K n="chevL" /><span className="nv-pages-word">Previous</span></button>
      <ol>
        {out.map(x => typeof x === "string" ? <li key={x} aria-hidden="true" className="nv-pages-gap">…</li>
          : <li key={x}><button type="button" aria-current={x === p ? "page" : undefined} aria-label={`Page ${x}`} onClick={() => setP(x)}>{x}</button></li>)}
      </ol>
      <button type="button" disabled={p === total} onClick={() => setP(p + 1)} aria-label="Next page"><span className="nv-pages-word">Next</span><K n="chevR" /></button>
    </nav>
  );
}

/* ---------- Popover ---------- */
function Popover() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(open, [wrap], () => setOpen(false));
  return (
    <div className="nv-dd" ref={wrap}>
      <button type="button" className="btn" aria-expanded={open} aria-controls="nv-pop1" onClick={() => setOpen(o => !o)}><Icon name="users" />Share</button>
      {open && (
        <div id="nv-pop1" className="nv-pop nv-popover" role="dialog" aria-label="Share this answer">
          <span className="nv-pop-arrow" aria-hidden="true" />
          <b>Share this answer</b>
          <p className="nv-small">Anyone with the link can read it. They can’t ask follow-ups.</p>
          <div className="nv-input"><input readOnly value="amanux.online/a/7Q2k" aria-label="Link" autoFocus /><button type="button" className="nv-linkbtn" onClick={() => setOpen(false)}>Copy</button></div>
        </div>
      )}
    </div>
  );
}

/* ---------- Progress ---------- */
function Progress() {
  const [p, setP] = useState(36);
  useEffect(() => { const t = setInterval(() => setP(v => (v >= 100 ? 8 : v + 4)), 500); return () => clearInterval(t); }, []);
  const steps = ["Brief", "Research", "Design", "Hand-off"];
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <div className="nv-meter-h"><b>Exporting case study</b><span className="nv-num">{p}%</span></div>
      <div className="nv-bar nv-bar-l" role="progressbar" aria-label="Exporting case study" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${p}%` }} /></div>
      <div className="nv-meter-h"><b>Finding the answer</b><span>Unknown length</span></div>
      <div className="nv-bar nv-bar-l nv-bar-ind" role="progressbar" aria-label="Finding the answer"><i /></div>
      <div className="nv-row">
        <svg className="nv-ring" viewBox="0 0 40 40" role="progressbar" aria-label="Profile complete" aria-valuenow={72}><circle cx="20" cy="20" r="16" /><circle cx="20" cy="20" r="16" style={{ strokeDashoffset: 100.5 * (1 - .72) }} /><text x="20" y="24">72</text></svg>
        <ol className="nv-steps" aria-label="Project stage">
          {steps.map((s, i) => <li key={s} data-state={i < 2 ? "done" : i === 2 ? "now" : "next"} aria-current={i === 2 ? "step" : undefined}><i>{i < 2 ? <Icon name="check" /> : i + 1}</i>{s}</li>)}
        </ol>
      </div>
    </div>
  );
}

/* ---------- Radio ---------- */
function Radio() {
  const plans: [string, string, string][] = [["chat", "Chat", "Ask questions, get written answers"], ["page", "One long page", "Read everything top to bottom"], ["call", "A 20-minute call", "Talk it through with me"]];
  const [v, setV] = useState("chat");
  return (
    <fieldset className="nv-radios">
      <legend>How do you want to see the work?</legend>
      {plans.map(([k, t, d]) => (
        <label key={k} className="nv-radio" data-on={v === k}>
          <input type="radio" name="nv-plan" value={k} checked={v === k} onChange={() => setV(k)} />
          <span><b>{t}</b><span>{d}</span></span>
        </label>
      ))}
    </fieldset>
  );
}

/* ---------- Select ---------- */
const ROLES = ["Product designer", "UX researcher", "Design engineer", "Design manager", "Content designer"];
function Select() {
  const [open, setOpen] = useState(false);
  const [v, setV] = useState(ROLES[0]);
  const [act, setAct] = useState(0);
  const wrap = useRef<HTMLDivElement>(null), btn = useRef<HTMLButtonElement>(null);
  useDismiss(open, [wrap], () => setOpen(false));
  const pick = (i: number) => { setV(ROLES[i]); setOpen(false); btn.current?.focus(); };
  return (
    <div className="nv-field nv-select" ref={wrap}>
      <span className="nv-label" id="nv-sel-l">Role</span>
      <button ref={btn} type="button" className="nv-input nv-input-btn" role="combobox" aria-labelledby="nv-sel-l" aria-haspopup="listbox" aria-expanded={open} aria-controls="nv-sel-list"
        aria-activedescendant={open ? `nv-sel-${act}` : undefined}
        onClick={() => { setAct(ROLES.indexOf(v)); setOpen(o => !o); }}
        onKeyDown={e => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); setAct(ROLES.indexOf(v)); setOpen(true); return; }
          if (!open) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setAct(a => Math.min(ROLES.length - 1, a + 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setAct(a => Math.max(0, a - 1)); }
          else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(act); }
        }}>
        <span>{v}</span><K n="chevD" />
      </button>
      {open && (
        <ul className="nv-list nv-pop" id="nv-sel-list" role="listbox" aria-labelledby="nv-sel-l">
          {ROLES.map((r, i) => <li key={r} id={`nv-sel-${i}`} role="option" aria-selected={r === v} data-act={i === act} onMouseEnter={() => setAct(i)} onMouseDown={e => { e.preventDefault(); pick(i); }}>{r}{r === v && <Icon name="check" />}</li>)}
        </ul>
      )}
    </div>
  );
}

/* ---------- Skeleton ---------- */
function Skeleton() {
  const [ready, setReady] = useState(false);
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <div className="nv-skel-card" aria-busy={!ready} aria-live="polite">
        {ready ? (
          <><span className="nv-skel-av nv-skel-ic"><Icon name="qr" /></span><div><b>Q-Clear</b><p className="nv-small">A health passport with QR check-ins that keeps personal data private.</p></div></>
        ) : (
          <><span className="nv-skel nv-skel-av" /><div className="nv-stack-y nv-skel-lines"><span className="nv-skel" style={{ width: "40%" }} /><span className="nv-skel" /><span className="nv-skel" style={{ width: "75%" }} /></div><span className="sr-only">Loading</span></>
        )}
      </div>
      <button type="button" className="btn ghost" onClick={() => setReady(r => !r)}>{ready ? "Show loading" : "Show content"}</button>
    </div>
  );
}

/* ---------- Slider ---------- */
function Slider() {
  const [v, setV] = useState(60);
  const [t, setT] = useState(2);
  const temps = ["Exact", "Focused", "Balanced", "Creative", "Wild"];
  return (
    <div className="nv-stack-y" style={{ width: "100%" }}>
      <div className="nv-field">
        <div className="nv-meter-h"><label htmlFor="nv-sl1">Answer length</label><span className="nv-num">{v} words</span></div>
        <input id="nv-sl1" type="range" className="nv-range" min={20} max={200} step={10} value={v} style={{ "--p": `${((v - 20) / 180) * 100}%` } as React.CSSProperties} onChange={e => setV(+e.target.value)} />
      </div>
      <div className="nv-field">
        <div className="nv-meter-h"><label htmlFor="nv-sl2">Tone</label><span>{temps[t]}</span></div>
        <input id="nv-sl2" type="range" className="nv-range" min={0} max={4} value={t} aria-valuetext={temps[t]} list="nv-sl2-t" style={{ "--p": `${t * 25}%` } as React.CSSProperties} onChange={e => setT(+e.target.value)} />
        <div className="nv-ticks" aria-hidden="true">{temps.map(x => <span key={x}>{x}</span>)}</div>
      </div>
    </div>
  );
}

/* ---------- Social button ---------- */
function SocialButton() {
  return (
    <div className="nv-stack-y nv-social">
      <button type="button" className="nv-soc"><Icon name="linkedin" />Continue with LinkedIn</button>
      <button type="button" className="nv-soc"><Icon name="github" />Continue with GitHub</button>
      <button type="button" className="nv-soc"><Icon name="mail" />Continue with email</button>
      <div className="nv-row nv-row-tight">
        <button type="button" className="nv-soc nv-soc-icon" aria-label="Continue with LinkedIn"><Icon name="linkedin" /></button>
        <button type="button" className="nv-soc nv-soc-icon" aria-label="Continue with GitHub"><Icon name="github" /></button>
        <button type="button" className="nv-soc nv-soc-icon" aria-label="Continue with Behance"><Icon name="behance" /></button>
      </div>
    </div>
  );
}

/* ---------- Spinner ---------- */
function Spinner() {
  const [busy, setBusy] = useState(false);
  return (
    <div className="nv-row">
      {[16, 24, 32].map(s => <span key={s} className="nv-spin" style={{ width: s, height: s }} role="status" aria-label="Loading" />)}
      <button type="button" className="btn primary" aria-busy={busy} disabled={busy} onClick={() => { setBusy(true); setTimeout(() => setBusy(false), 1800); }}>
        {busy ? <><span className="nv-spin nv-spin-on" aria-hidden="true" />Sending</> : <><Icon name="send" />Send CV</>}
      </button>
    </div>
  );
}

/* ---------- Switch ---------- */
function Sw({ label, hint, on, set, disabled }: { label: string; hint?: string; on: boolean; set?: (v: boolean) => void; disabled?: boolean }) {
  const id = useId();
  return (
    <div className="nv-switch-row">
      <span><b id={`${id}l`}>{label}</b>{hint && <span className="nv-small" id={`${id}h`}>{hint}</span>}</span>
      <button type="button" role="switch" className="nv-switch" aria-checked={on} aria-labelledby={`${id}l`} aria-describedby={hint ? `${id}h` : undefined} disabled={disabled} onClick={() => set?.(!on)}><i /></button>
    </div>
  );
}
function Switch() {
  const [a, setA] = useState(true), [b, setB] = useState(false);
  return (
    <div className="nv-stack-y nv-switches">
      <Sw label="Email me new answers" hint="At most one a week" on={a} set={setA} />
      <Sw label="Reduce motion" hint="Follows your device until you change it" on={b} set={setB} />
      <Sw label="Share usage data" hint="Turned off for this workspace" on={false} disabled />
    </div>
  );
}
export { Sw };

/* ---------- Table ---------- */
function Table() {
  return (
    <div className="nv-table-wrap" tabIndex={0} role="region" aria-label="Case studies">
      <table className="nv-table">
        <caption className="sr-only">Case studies with what they are and how many personas each has</caption>
        <thead><tr><th scope="col">Project</th><th scope="col">What it is</th><th scope="col" className="nv-r">Personas</th></tr></thead>
        <tbody>{PROJECTS.map(p => <tr key={p.id}><th scope="row">{p.name}</th><td>{p.kind[1]}</td><td className="nv-r nv-num">3</td></tr>)}</tbody>
        <tfoot><tr><th scope="row">Total</th><td /><td className="nv-r nv-num">{PROJECTS.length * 3}</td></tr></tfoot>
      </table>
    </div>
  );
}

/* ---------- Textarea ---------- */
function Textarea() {
  const [v, setV] = useState("I’m hiring a product designer for an AI assistant in health care.");
  const max = 280;
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { const t = ref.current; if (t) { t.style.height = "auto"; t.style.height = `${t.scrollHeight + 2}px`; } }, [v]);
  return (
    <div className="nv-field" style={{ width: "100%" }}>
      <label htmlFor="nv-ta">Your message</label>
      <textarea ref={ref} id="nv-ta" className="nv-textarea" rows={3} value={v} maxLength={max} aria-describedby="nv-ta-c" onChange={e => setV(e.target.value)} />
      <p className="nv-hint nv-hint-split"><span>Grows as you type</span><span id="nv-ta-c" className="nv-num" data-low={max - v.length < 30}>{max - v.length} left</span></p>
    </div>
  );
}

/* ---------- Time field ---------- */
function Seg({ v, label, set, max, pad = true }: { v: number; label: string; set: (n: number) => void; max: number; pad?: boolean }) {
  const buf = useRef("");
  return (
    <span role="spinbutton" tabIndex={0} aria-label={label} aria-valuenow={v} aria-valuemin={pad ? 0 : 1} aria-valuemax={max} className="nv-seg-t"
      onKeyDown={e => {
        if (e.key === "ArrowUp") { e.preventDefault(); set(v >= max ? (pad ? 0 : 1) : v + 1); }
        else if (e.key === "ArrowDown") { e.preventDefault(); set(v <= (pad ? 0 : 1) ? max : v - 1); }
        else if (/^\d$/.test(e.key)) { buf.current = (buf.current + e.key).slice(-2); const n = parseInt(buf.current, 10); if (n <= max) set(n); else { buf.current = e.key; set(parseInt(e.key, 10)); } }
      }} onBlur={() => { buf.current = ""; }}>{pad ? String(v).padStart(2, "0") : String(v).padStart(2, "0")}</span>
  );
}
function TimeField() {
  const [h, setH] = useState(10), [m, setM] = useState(30), [pm, setPm] = useState(false);
  return (
    <div className="nv-field">
      <span className="nv-label" id="nv-time-l">Call time, IST</span>
      <div className="nv-input nv-time" role="group" aria-labelledby="nv-time-l">
        <Icon name="clock" />
        <Seg v={h} label="Hour" set={setH} max={12} pad={false} /><span aria-hidden="true">:</span><Seg v={m} label="Minute" set={setM} max={59} />
        <button type="button" className="nv-seg-t" aria-label={`${pm ? "PM" : "AM"}, press to switch`} onClick={() => setPm(p => !p)}>{pm ? "PM" : "AM"}</button>
      </div>
      <p className="nv-hint">Arrow keys or type the numbers</p>
    </div>
  );
}

/* ---------- Toast ---------- */
type T = { id: number; text: string; tone: "ok" | "err"; undo?: boolean };
function Toast() {
  const [ts, setTs] = useState<T[]>([]);
  const n = useRef(0);
  const timers = useRef(new Map<number, number>());
  const drop = (id: number) => { setTs(x => x.filter(t => t.id !== id)); clearTimeout(timers.current.get(id)); };
  const arm = (id: number) => timers.current.set(id, window.setTimeout(() => drop(id), 4000));
  const push = (t: Omit<T, "id">) => { const id = ++n.current; setTs(x => [...x.slice(-2), { ...t, id }]); arm(id); };
  useEffect(() => { const m = timers.current; return () => m.forEach(clearTimeout); }, []);
  return (
    <div className="nv-stack-y">
      <div className="nv-row">
        <button type="button" className="btn" onClick={() => push({ text: "Email copied", tone: "ok" })}>Copy email</button>
        <button type="button" className="btn" onClick={() => push({ text: "Answer removed from saved", tone: "ok", undo: true })}>Remove saved answer</button>
        <button type="button" className="btn" onClick={() => push({ text: "Couldn’t reach the server. Check your connection.", tone: "err" })}>Send while offline</button>
      </div>
      <ol className="nv-toasts" aria-live="polite" aria-label="Notifications"
        onMouseEnter={() => timers.current.forEach(clearTimeout)} onMouseLeave={() => ts.forEach(t => arm(t.id))}>
        {ts.map(t => (
          <li key={t.id} className="nv-toast" data-tone={t.tone}>
            {t.tone === "ok" ? <Icon name="check" /> : <Icon name="alert" />}
            <span>{t.text}</span>
            {t.undo && <button type="button" className="nv-linkbtn" onClick={() => { drop(t.id); push({ text: "Restored", tone: "ok" }); }}>Undo</button>}
            <button type="button" className="nv-x nv-x-s" aria-label="Dismiss" onClick={() => drop(t.id)}><Icon name="close" /></button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Token input ---------- */
function TokenInput() {
  const [toks, setToks] = useState(["priya@studio.in", "dev@cinkal.app"]);
  const [v, setV] = useState("");
  const ok = (s: string) => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(s);
  const add = () => { const s = v.trim().replace(/,$/, ""); if (s && !toks.includes(s)) setToks(t => [...t, s]); setV(""); };
  return (
    <div className="nv-field" style={{ width: "100%" }}>
      <label htmlFor="nv-tok">Send the case study to</label>
      <div className="nv-input nv-tokens" onClick={e => (e.currentTarget.querySelector("input") as HTMLInputElement).focus()}>
        <ul aria-label="Recipients">
          {toks.map(t => (
            <li key={t} className="nv-token" data-bad={!ok(t)}>{t}<button type="button" aria-label={`Remove ${t}`} onClick={() => setToks(x => x.filter(y => y !== t))}><Icon name="close" /></button></li>
          ))}
        </ul>
        <input id="nv-tok" value={v} placeholder={toks.length ? "" : "Add an email"} aria-describedby="nv-tok-h"
          onChange={e => { if (e.target.value.endsWith(",")) { setV(e.target.value); setTimeout(add); } else setV(e.target.value); }}
          onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); add(); } else if (e.key === "Backspace" && !v) setToks(t => t.slice(0, -1)); }}
          onBlur={add} />
      </div>
      <p className="nv-hint" id="nv-tok-h">Enter or a comma adds a person. {toks.some(t => !ok(t)) ? <span className="nv-err">One address looks wrong.</span> : null}</p>
    </div>
  );
}

/* ---------- Tooltip ---------- */
function Tip({ text, children }: { text: string; children: ReactNode }) {
  const [on, setOn] = useState(false);
  const id = useId();
  const t = useRef(0);
  useEffect(() => {
    if (!on) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOn(false); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [on]);
  return (
    <span className="nv-tipwrap" onPointerEnter={() => { t.current = window.setTimeout(() => setOn(true), 400); }} onPointerLeave={() => { clearTimeout(t.current); setOn(false); }}
      onFocus={() => setOn(true)} onBlur={() => setOn(false)} aria-describedby={id}>
      {children}
      <span role="tooltip" id={id} className="nv-tip" data-on={on}>{text}</span>
    </span>
  );
}
export { Tip };
function Tooltip() {
  return (
    <div className="nv-row">
      <Tip text="Copy answer"><button type="button" className="nv-iconbtn" aria-label="Copy answer"><Icon name="copy" /></button></Tip>
      <Tip text="Regenerate"><button type="button" className="nv-iconbtn" aria-label="Regenerate"><K n="refresh" /></button></Tip>
      <Tip text="Download as PDF, 2.4 MB"><button type="button" className="nv-iconbtn" aria-label="Download"><Icon name="download" /></button></Tip>
    </div>
  );
}

/* ---------- Tree view ---------- */
type Node = { n: string; kids?: Node[] };
const TREE: Node[] = [
  { n: "src", kids: [
    { n: "components", kids: [{ n: "blocks.tsx" }, { n: "orb.tsx" }, { n: "case", kids: [{ n: "cases.tsx" }, { n: "parts.tsx" }] }] },
    { n: "ds", kids: [{ n: "DesignSystem.tsx" }, { n: "kit", kids: [{ n: "base1.tsx" }, { n: "chat.tsx" }] }] },
    { n: "styles", kids: [{ n: "base.css" }, { n: "blocks.css" }] }
  ] },
  { n: "package.json" }
];
function TreeView() {
  const [open, setOpen] = useState(new Set(["src", "src/components", "src/ds"]));
  const [sel, setSel] = useState("src/ds/DesignSystem.tsx");
  const root = useRef<HTMLUListElement>(null);
  const tog = (p: string) => setOpen(s => { const n = new Set(s); if (n.has(p)) n.delete(p); else n.add(p); return n; });
  const draw = (ns: Node[], base: string, lvl: number): ReactNode => ns.map(nd => {
    const p = base ? `${base}/${nd.n}` : nd.n, isOpen = open.has(p);
    return (
      <li key={p} role="treeitem" aria-level={lvl} aria-expanded={nd.kids ? isOpen : undefined} aria-selected={sel === p} data-path={p} tabIndex={sel === p ? 0 : -1}
        onClick={e => { e.stopPropagation(); setSel(p); if (nd.kids) tog(p); }}>
        <span className="nv-tree-row" style={{ paddingLeft: `${(lvl - 1) * 1.1 + .4}rem` }}>
          {nd.kids ? <K n={isOpen ? "chevD" : "chevR"} /> : <i className="nv-gap" />}
          <K n={nd.kids ? "folder" : "file"} />{nd.n}
        </span>
        {nd.kids && isOpen && <ul role="group">{draw(nd.kids, p, lvl + 1)}</ul>}
      </li>
    );
  });
  return (
    <ul className="nv-tree" role="tree" aria-label="Project files" ref={root}
      onKeyDown={e => {
        const items = [...root.current!.querySelectorAll<HTMLElement>("[role=treeitem]")];
        const cur = document.activeElement as HTMLElement, p = cur?.dataset.path ?? "";
        const exp = cur?.getAttribute("aria-expanded");
        if (e.key === "ArrowRight" && exp === "false") { e.preventDefault(); tog(p); }
        else if (e.key === "ArrowLeft" && exp === "true") { e.preventDefault(); tog(p); }
        else if (e.key === "ArrowLeft" && p.includes("/")) { e.preventDefault(); const up = p.slice(0, p.lastIndexOf("/")); setSel(up); root.current!.querySelector<HTMLElement>(`[data-path="${up}"]`)?.focus(); }
        else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(p); }
        else { roveKeys(e, items); const f = document.activeElement as HTMLElement; if (f?.dataset.path && f !== cur) { setSel(f.dataset.path); } }
      }}>
      {draw(TREE, "", 1)}
    </ul>
  );
}

export const BASE_B: Item[] = [
  { id: "input", name: "Input", desc: "One line of text, with a label above, a hint or error below, and room for an icon, a prefix or a shortcut.", demo: () => <Input />, wide: true },
  { id: "input-otp", name: "Input OTP", desc: "One box per digit. Typing moves forward, Backspace moves back, and a pasted code fills every box.", demo: () => <InputOTP /> },
  { id: "link-button", name: "Link button", desc: "An action that looks like a link, for quiet actions inside text and cards.", demo: () => <LinkButton /> },
  { id: "meter", name: "Meter", desc: "How full something is: a known amount out of a known total, in parts or in steps.", demo: () => <Meter /> },
  { id: "modal", name: "Modal", desc: "Stops the page for one decision. Used for things that can’t be undone; the safe choice has focus.", demo: () => <Modal /> },
  { id: "notification", name: "Notification", desc: "Inline messages in four tones. Each says what happened and what to do next.", demo: () => <Notification />, wide: true },
  { id: "number-field", name: "Number field", desc: "A number with minus and plus buttons, arrow keys, and limits that disable the buttons at each end.", demo: () => <NumberField /> },
  { id: "pagination", name: "Pagination", desc: "Moves through long lists a page at a time. Keeps the first, last and nearby pages in view.", demo: () => <Pagination /> },
  { id: "popover", name: "Popover", desc: "A small panel tied to a button for a quick task. Closes on Escape or a click outside.", demo: () => <Popover /> },
  { id: "progress", name: "Progress", desc: "How far a task has got: a bar when the end is known, a moving bar when it isn’t, a ring, and steps.", demo: () => <Progress />, wide: true },
  { id: "radio", name: "Radio", desc: "One choice out of a few, all visible at once. Large cards when each choice needs a line of detail.", demo: () => <Radio /> },
  { id: "select", name: "Select", desc: "One choice from a longer list, behind a button. Arrow keys open and move through it.", demo: () => <Select /> },
  { id: "skeleton", name: "Skeleton", desc: "The shape of content that is on its way, so the page doesn’t jump when it arrives.", demo: () => <Skeleton /> },
  { id: "slider", name: "Slider", desc: "A value along a range, dragged or set with the arrow keys. Named stops when the numbers mean little.", demo: () => <Slider /> },
  { id: "social-button", name: "Social button", desc: "Sign in with another account. Full width with the name, or an icon alone when the space is small.", demo: () => <SocialButton /> },
  { id: "spinner", name: "Spinner", desc: "Something is happening and will be quick. Inside a button it replaces the icon and the button keeps its width.", demo: () => <Spinner /> },
  { id: "switch", name: "Switch", desc: "A setting that takes effect at once, on or off, with no Save button.", demo: () => <Switch /> },
  { id: "table", name: "Table", desc: "Rows of facts to compare. Numbers align right and use even-width digits; narrow screens scroll the table, not the page.", demo: () => <Table />, wide: true },
  { id: "textarea", name: "Textarea", desc: "Several lines of text. Grows with its content and counts down when there is a limit.", demo: () => <Textarea /> },
  { id: "time-field", name: "Time field", desc: "Hours and minutes as separate parts you step with the arrow keys or type into.", demo: () => <TimeField /> },
  { id: "toast", name: "Toast", desc: "A short note that something happened. Leaves after four seconds, waits while you point at it, and offers Undo when it can.", demo: () => <Toast />, wide: true },
  { id: "token-input", name: "Token input", desc: "Several values in one field, such as email addresses. Each becomes a chip you can remove.", demo: () => <TokenInput /> },
  { id: "tooltip", name: "Tooltip", desc: "The name of an icon button, shown after a short pause on hover and at once on keyboard focus.", demo: () => <Tooltip /> },
  { id: "tree-view", name: "Tree view", desc: "Nested folders and files. Right opens a folder, Left closes it or goes to its parent.", demo: () => <TreeView /> }
];
