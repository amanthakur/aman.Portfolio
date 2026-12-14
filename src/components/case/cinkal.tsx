/* Cinkal, redrawn: the app's screens rebuilt as live HTML from the 2020 Adobe XD frames.
   No photographs of real people: the star is a fictional creator (the case study's own persona),
   shown as a drawn portrait. Every size is in container units, so one screen works as a tile
   thumbnail, a hero phone and the clickable prototype. */
import { useState, type CSSProperties, type ReactNode } from "react";
import { CK } from "../../data/content";
import { Icon } from "../../lib/icons";

export type CkKey = "welcome" | "signup" | "otp" | "profile" | "away" | "request" | "checkout" | "pay" | "done";

const Logo = ({ small }: { small?: boolean }) => (
  <span className={small ? "ck-logo small" : "ck-logo"} aria-hidden="true">
    <svg viewBox="0 0 40 40"><path d="M31 9.5A15 15 0 1 0 33 28" fill="none" stroke="#f0315f" strokeWidth="6.5" strokeLinecap="round" /><path d="M31 9.5A15 15 0 0 0 9 12" fill="none" stroke="#ff8a4c" strokeWidth="6.5" strokeLinecap="round" /><path d="M16 13.5 27 20 16 26.5Z" fill="#ff8a4c" /></svg>
    <b>cinkal</b>
  </span>
);

/* A drawn portrait in place of a photo: warm light, a head-and-shoulders shape, a play mark */
const Portrait = ({ play, tone = 0 }: { play?: boolean; tone?: number }) => (
  <span className={`ck-portrait t${tone}`} aria-hidden="true">
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice"><circle cx="50" cy="40" r="17" /><path d="M14 104c2-24 18-36 36-36s34 12 36 36Z" /></svg>
    {play && <i className="ck-play" />}
  </span>
);

const Status = ({ dark }: { dark?: boolean }) => (
  <div className={dark ? "ck-status dark" : "ck-status"} aria-hidden="true"><span>9:41</span><span className="ck-bars"><i /><i /><i /><i /></span></div>
);

const Tabs = ({ at = 0 }: { at?: number }) => (
  <nav className="ck-tabs" aria-hidden="true">
    {["Home", "Explore", "Events", "Profile"].map((t, i) => (
      <span key={t} className={i === at ? "on" : ""}>
        <svg viewBox="0 0 24 24">{[
          <path key="h" d="M4 11 12 4l8 7v9H4Z" />,
          <g key="e"><circle cx="7.5" cy="13" r="3.5" /><circle cx="16.5" cy="13" r="3.5" /><path d="M11 13h2" /></g>,
          <path key="s" d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z" />,
          <g key="p"><circle cx="12" cy="8.5" r="3.8" /><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6" /></g>
        ][i]}</svg>{t}
      </span>
    ))}
  </nav>
);

const Bar = ({ title, onBack }: { title: string; onBack?: () => void }) => (
  <div className="ck-bar">
    {onBack ? <button type="button" className="ck-back" onClick={onBack} aria-label="Back"><Icon name="left" /></button> : <span className="ck-back" aria-hidden="true"><Icon name="left" /></span>}
    <b>{title}</b>
  </div>
);

type Act = { go?: (k: CkKey) => void; live?: boolean };

function Profile({ away, go, live }: Act & { away?: boolean }) {
  return (
    <>
      <Status />
      <Bar title="Jas Gill" />
      <div className="ck-scroll">
        <Portrait play tone={0} />
        <div className="ck-row">
          <span className="ck-btn pink sm">+ Follow</span>
          <span className="ck-tags"><i>Pollywood stars</i><i>YouTubers</i><i>TikTok</i></span>
        </div>
        <div className="ck-row ck-meta">
          <span><Icon name="pin" />Mohali, India</span>
          {away ? <span className="ck-away"><b>In Active</b><span className="ck-btn pink xs">Notify Me</span></span> : <span className="ck-active"><i />Active</span>}
        </div>
        <div className="ck-about"><b>About</b><p>Actor and YouTuber from Punjab. Comedy sketches, two web series and a lot of birthday wishes.</p></div>
        <div className={away ? "ck-book off" : "ck-book"}>
          <div>{live && !away ? <button type="button" className="ck-btn pink" onClick={() => go?.("request")}>Book a video</button> : <span className="ck-btn pink">Book a video</span>}<small>Rs. 499</small></div>
          <div><span className="ck-btn amber">Book other services <svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7 10 5 5 5-5" /></svg></span><small>Starts at Rs. 499</small></div>
        </div>
        <div className="ck-top"><b>Top videos</b>
          <div className="ck-grid">{["200", "2k", "12", "100"].map((v, i) => <span key={v}><Portrait tone={i + 1} /><em>▶ {v}</em></span>)}</div>
        </div>
      </div>
      <Tabs />
    </>
  );
}

function Request({ go, live }: Act) {
  const [who, setWho] = useState<"me" | "others">("others");
  const [code, setCode] = useState("");
  const codeOk = /^wish10$/i.test(code.trim());
  return (
    <>
      <Status />
      <Bar title="Your request" onBack={live ? () => go?.("profile") : undefined} />
      <div className="ck-scroll ck-form">
        <p className="ck-q">This request is for?</p>
        <div className="ck-who" role={live ? "radiogroup" : undefined} aria-label={live ? "This request is for" : undefined}>
          {(["me", "others"] as const).map(k => live
            ? <button key={k} type="button" role="radio" aria-checked={who === k} className={who === k ? "on" : ""} onClick={() => setWho(k)}><Icon name={k === "me" ? "user" : "users"} />{k === "me" ? "Me" : "Others"}</button>
            : <span key={k} className={who === k ? "on" : ""}><Icon name={k === "me" ? "user" : "users"} />{k === "me" ? "Me" : "Others"}</span>)}
        </div>
        <p className="ck-q">What is your message?</p>
        <label className="ck-field"><span>My name is</span><b>Simran</b></label>
        {who === "others" && <label className="ck-field"><span>Their name is</span><b>Harleen</b></label>}
        <label className="ck-field"><span>Instructions (be specific)</span><b className="ck-long">Wish her a happy 21st and mention our trip to Shimla!</b></label>
        <label className="ck-field">
          <span>Coupon code</span>
          {live ? <input value={code} onChange={e => setCode(e.target.value)} placeholder="Try WISH10" aria-describedby="ck-coupon" /> : <b className="ck-ph">Coupon code</b>}
        </label>
        {live && code && <p id="ck-coupon" className={codeOk ? "ck-note ok" : "ck-note bad"}><i />{codeOk ? "WISH10 applied: Rs. 50 off" : "Invalid coupon"}</p>}
        <div className="ck-center">{live ? <button type="button" className="ck-btn pink wide" onClick={() => go?.("checkout")}>Book now</button> : <span className="ck-btn pink wide">Book now</span>}</div>
      </div>
      <Tabs />
    </>
  );
}

function Checkout({ go, live }: Act) {
  return (
    <>
      <Status dark />
      <div className="ck-head">{live && <button type="button" className="ck-x" onClick={() => go?.("request")} aria-label="Close checkout">×</button>}<Logo small /><b className="ck-amt">Rs. 699</b></div>
      <div className="ck-scroll ck-form">
        <label className="ck-field"><span>Phone with country code</span><b><em className="ck-flag" aria-hidden="true" />+91 98140 00000</b></label>
        <label className="ck-field"><span>Email</span><b>simran@example.com</b></label>
        <p className="ck-secure"><Icon name="lock" />This payment is secured by Razorpay.</p>
        <div className="ck-center">{live ? <button type="button" className="ck-btn pink wide" onClick={() => go?.("pay")}>Proceed</button> : <span className="ck-btn pink wide">Proceed</span>}</div>
      </div>
    </>
  );
}

function Pay({ go, live }: Act) {
  const [m, setM] = useState(3);
  const opts = [["Card", "Visa, MasterCard, RuPay and more"], ["Netbanking", "All Indian banks"], ["Wallet", "Freecharge and PayZapp"], ["UPI", "Instant payment using a UPI app"], ["EMI", "EMI on credit and debit cards"]];
  return (
    <>
      <Status />
      <Bar title="Payment" onBack={live ? () => go?.("checkout") : undefined} />
      <div className="ck-scroll ck-form">
        <div className="ck-who-row"><Portrait tone={0} /><b>Jas Gill</b></div>
        <p className="ck-q caps">Select an option to pay</p>
        <div className="ck-opts" role={live ? "radiogroup" : undefined} aria-label={live ? "Payment method" : undefined}>
          {opts.map(([t, d], i) => live
            ? <button key={t} type="button" role="radio" aria-checked={m === i} className={m === i ? "on" : ""} onClick={() => setM(i)}><i /><span><b>{t}</b><small>{d}</small></span></button>
            : <span key={t} className={m === i ? "on" : ""}><i /><span><b>{t}</b><small>{d}</small></span></span>)}
        </div>
        <div className="ck-center">{live ? <button type="button" className="ck-btn pink wide" onClick={() => go?.("done")}>Pay Rs. 699</button> : <span className="ck-btn pink wide">Pay Rs. 699</span>}</div>
      </div>
    </>
  );
}

function Done({ go, live }: Act) {
  return (
    <>
      <Status />
      <div className="ck-scroll ck-done-body">
        <b className="ck-done-t">Request submitted successfully</b>
        <span className="ck-tick" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" /><path d="m17 27 6 6 12-13" /></svg></span>
        <p>We received your request. Someone from our team will be in touch soon.</p>
        {live && <button type="button" className="ck-btn line" onClick={() => go?.("profile")}>Book another wish</button>}
      </div>
      <Tabs />
    </>
  );
}

function Welcome() {
  return (
    <div className="ck-wel">
      <div className="ck-mosaic" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <Portrait key={i} tone={(i % 4) + 1} />)}</div>
      <Status dark />
      <div className="ck-welcome-mid"><Logo /><p>Celebrity Wishes, Ab Haqeeqat Mein</p></div>
      <div className="ck-welcome-foot"><span>Login</span><span className="on">Sign up</span></div>
    </div>
  );
}

function SignUp() {
  return (
    <>
      <Status dark />
      <div className="ck-head tall"><Logo /><b>Sign up to cinkal</b></div>
      <div className="ck-scroll ck-form">
        <label className="ck-field"><span>Mobile number</span><b><em className="ck-flag" aria-hidden="true" />+91 Enter mobile number</b></label>
        <div className="ck-center"><span className="ck-btn pink wide">Submit</span></div>
        <p className="ck-fine">By signing up you agree to the <u>Terms</u> and <u>Privacy Policy</u>.</p>
        <p className="ck-or">or</p>
        <span className="ck-social dark"><Icon name="mail" />Sign up with Email</span>
        <span className="ck-social"><b className="ck-g">G</b>Sign up with Google</span>
        <span className="ck-social fb"><b>f</b>Sign up with Facebook</span>
      </div>
    </>
  );
}

function Otp() {
  return (
    <>
      <Status />
      <div className="ck-scroll ck-otp-body">
        <b>Mobile verification in progress</b>
        <span className="ck-auto"><i className="ck-spin" aria-hidden="true" />Auto-verification in 56 sec</span>
        <div className="ck-code">{["6", "2", "0", "8"].map((d, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{d}</span>)}</div>
        <span className="ck-btn pink wide">Submit</span>
        <small>Didn’t receive the OTP? <u>Resend code</u></small>
      </div>
    </>
  );
}

export function CkScreen({ k, go, live }: { k: CkKey } & Act) {
  const body: Record<CkKey, ReactNode> = {
    welcome: <Welcome />, signup: <SignUp />, otp: <Otp />,
    profile: <Profile go={go} live={live} />, away: <Profile away />,
    request: <Request go={go} live={live} />, checkout: <Checkout go={go} live={live} />,
    pay: <Pay go={go} live={live} />, done: <Done go={go} live={live} />
  };
  return <div className={`ck ck-${k}`}>{body[k]}</div>;
}

/* A phone frame around one screen, for heroes, tiles and pairs */
export const CkPhone = ({ k, label, depth }: { k: CkKey; label?: string; depth?: number }) => (
  <div className="phone ck-phone" data-depth={depth} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    <CkScreen k={k} />
  </div>
);

/* The booking flow as a working prototype: the steps on one side, the phone on the other */
const ORDER: CkKey[] = ["profile", "request", "checkout", "pay", "done"];

export function BookingFlow() {
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (k: CkKey) => {
    const n = ORDER.indexOf(k);
    setDir(n >= at ? 1 : -1);
    setAt(n);
  };
  const step = CK.flow[at];
  return (
    <div className="ck-flow">
      <ol className="ck-steps" aria-label="Booking steps">
        {CK.flow.map(([k, t, note], n) => (
          <li key={k} className={n === at ? "on" : n < at ? "done" : ""}>
            <button type="button" aria-current={n === at ? "step" : undefined} onClick={() => go(ORDER[n])}>
              <span className="ck-n" aria-hidden="true">{n < at ? <Icon name="check" /> : n + 1}</span>
              <span><b>{t}</b>{n === at && <small>{note}</small>}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="ck-device">
        <div className="phone ck-phone big" role="group" aria-roledescription="prototype" aria-label={`Cinkal prototype, step ${at + 1} of ${ORDER.length}: ${step[1]}`}>
          <div className="ck-slide" key={at} style={{ "--dir": dir } as CSSProperties}>
            <CkScreen k={ORDER[at]} go={go} live />
          </div>
        </div>
        <p className="small muted ck-hint" aria-live="polite">{at < ORDER.length - 1 ? "Use the buttons on the phone, or pick a step." : "That is the whole booking. Book another wish to start again."}</p>
      </div>
    </div>
  );
}
