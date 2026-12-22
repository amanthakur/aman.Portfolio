/* =========================================================
   The five case studies. Words and data live in data/content.ts;
   this file arranges them into sections.
   ========================================================= */
import type { CSSProperties, ReactNode } from "react";
import { CK, NV, QC, TM, WO } from "../../data/content";
import { BookingFlow, CkPhone } from "./cinkal";
import { NvBrand, NvCharacters, NvCrew, NvFilm, NvGroups, NvInstall } from "./neev";
import { Icon } from "../../lib/icons";
import { Pic } from "../ui";
import {
  CaseHero, ChallengeExplorer, ChipsLine, Ending, Features, Film, Lead, Outcomes, Personas, ProblemMap, Research, Sec, Showcase, SignupStepper, Tldr, Tour, type Chapter
} from "./parts";

export type CaseDef = { chapters: Chapter[]; render: () => ReactNode };

const Float = ({ k, cls, depth }: { k: string; cls: string; depth: number }) => (
  <div className={`float ${cls}`} data-depth={depth} aria-hidden="true"><Pic k={k} /></div>
);

/* ---------- Watch Out ---------- */
const watchout = () => (
  <>
    <CaseHero theme="t-wo" kind={["shield", "Cybersecurity web portal"]} title="Watch Out"
      sum="An enterprise portal that surfaces the highest-risk issues first, so security teams can respond without drowning in alerts."
      field="gauge" fieldLabel="Dots gather into a risk gauge." meta={WO.meta}>
      <div className="wrap stage stage-wo">
        <div className="win"><Pic k="wo_dash" alt="Watch Out dashboard with a current risk level, threat counters and overdue actions." /></div>
        <Float k="wo_risk" cls="a" depth={-.16} /><Float k="wo_stat2" cls="b" depth={-.26} /><Float k="wo_stat3" cls="c" depth={-.1} />
      </div>
    </CaseHero>
    <Sec id="overview"><Lead title="The project in 30 seconds" text="The problem, my part, what I designed and what it changes." /><Tldr items={WO.tldr} /></Sec>
    <Sec id="problem">
      <Lead title="Too many alerts, too many tools" text="Security operations teams pivoted across SIEM, EDR, threat feeds and ticketing, with inconsistent data and no clear handoff path. Switch between Before and With Watch Out to compare." />
      <ProblemMap />
      <ul className="pains">{WO.pains.map(([i, t]) => <li key={t}><Icon name={i} />{t}</li>)}</ul>
      <div className="goal"><span><Icon name="target" />Design goal</span><p>One portal that new analysts learn quickly. It puts the highest-risk issues first, lets analysts investigate without switching tools, and keeps evidence ready for audits.</p></div>
    </Sec>
    <Sec id="research"><Lead title="UX research" text={`What I needed to learn, how I learned it, and what each finding changed. ${WO.research.note}.`} /><Research data={WO.research} /></Sec>
    <Sec id="personas"><Lead title="Who it is for" text={`Pick a person to read their story, from what gets in their way to how they will know it worked. ${WO.personas.note}`} /><Personas list={WO.personas.list} theme="t-wo" id="wo" /></Sec>
    <Sec id="team">
      <Lead title="The team and my role" text="I led the design end to end. On the left, the people who run security; on the right, the people who built the product with me." />
      <div className="team">
        <div className="side-list from"><h4>Stakeholders</h4>{WO.stakeholders.map(([i, t]) => <div className="person" key={t}><Icon name={i} />{t}</div>)}</div>
        <div className="core"><div className="face"><Pic k="avatar" /></div><div><strong>Me</strong><br /><span className="small muted">Lead product designer</span></div></div>
        <div className="side-list with"><h4>Built with</h4>{WO.builders.map(([i, t]) => <div className="person" key={t}><Icon name={i} />{t}</div>)}</div>
      </div>
      <ChipsLine items={WO.tools} />
    </Sec>
    <Sec id="process">
      <Lead title="How the work was done" text="Four phases from research to design system, then the analyst’s loop, the menu structure and the main path through the product." />
      <div className="js-draw"><ol className="phases">{WO.phases.map(([i, t, a]) => (
        <li key={t}><span className="badge"><Icon name={i} /></span><h3>{t}</h3><ul>{a.map(x => <li key={x}>{x}</li>)}</ul></li>
      ))}</ol></div>
      <div className="loopbox js-draw">
        <div className="loop" role="img" aria-label="A loop: alert, investigate, resolve, report.">
          <div className="orbit" /><div className="loop-core">The analyst<br />loop</div>
          {([["bell", "Alert", 50, 11], ["search", "Investigate", 89, 50], ["check", "Resolve", 50, 89], ["doc", "Report", 11, 50]] as const).map(([i, t, x, y]) => (
            <div className="stop" key={t} style={{ left: `${x}%`, top: `${y}%` }}><Icon name={i} />{t}</div>
          ))}
        </div>
        <div className="stack"><h3>Built around the analyst’s path</h3><p className="muted">I mapped the path from alert to report and wrote Jobs-to-be-Done statements for each analyst level.</p>
          <ul className="levels"><li><b>L1</b><span>Triage the queue</span></li><li><b>L2</b><span>Investigate incidents</span></li><li><b>L3</b><span>Hunt for threats</span></li></ul></div>
      </div>
      <div className="sub-h"><h3>Information architecture</h3><p className="muted">How the portal’s menu is organised: five sections, each with the pages inside it.</p></div>
      <ul className="ia">{WO.ia.map(([i, t, a]) => <li key={t}><div className="head"><Icon name={i} />{t}</div>{a.map(x => <div className="leaf" key={x}>{x}</div>)}</li>)}</ul>
      <div className="sub-h"><h3>North-star flow</h3><p className="muted">The main path an analyst follows, from the first alert to a closed case.</p></div>
      <ol className="flow">
        <li><Icon name="rows" /><h4>Triage board</h4><p className="small muted">A worklist sorted by risk, with bulk actions and SLA badges.</p></li><li className="arrow" aria-hidden="true"><Icon name="right" /></li>
        <li><Icon name="search" /><h4>Incident workspace</h4><p className="small muted">Entities, evidence, timeline and actions together.</p></li><li className="arrow" aria-hidden="true"><Icon name="right" /></li>
        <li><Icon name="doc" /><h4>Case management</h4><p className="small muted">An audit trail, attachments and approval gates.</p></li>
      </ol>
    </Sec>
    <Sec id="challenges"><Lead title="Five design challenges" text="Pick a challenge on the left to see the problem and how the design answered it." /><ChallengeExplorer /></Sec>
    <Sec id="solution">
      <Lead title="The product, screen by screen" text="Switch screens with the buttons, then select a number on the screen to see why that part is there. The full feature list follows." />
      <Showcase set="wo" label="Screen" />
      <Features items={WO.features} />
    </Sec>
    <Sec id="outcome"><Lead title="Outcome" text="What changes for the security team with Watch Out." /><Outcomes items={WO.outcomes} /><Ending name="Watch Out" nextId="qclear" /></Sec>
  </>
);

/* ---------- Q-Clear ---------- */
const qclear = () => (
  <>
    <CaseHero theme="t-qc" kind={["qr", "Health passport app"]} title="Q-Clear"
      sum="Your personal health passport: contactless QR check-ins that keep health data private and in your control."
      field="code" fieldLabel="Dots gather into a check-in code pattern." meta={QC.meta}>
      <div className="wrap stage stage-qc">
        {([["qc_create", "Create account screen", .06], ["qc_home", "Dashboard screen with a personal QR code", -.1], ["qc_verify", "Verification screen", .12]] as const).map(([k, alt, d]) => (
          <div className="phone" data-depth={d} key={k}><Pic k={k} alt={alt} /></div>
        ))}
      </div>
    </CaseHero>
    <Sec id="overview"><Lead title="The project in 30 seconds" text="The problem, my part, what I designed and where it got to." /><Tldr items={QC.tldr} /></Sec>
    <Sec id="problem">
      <Lead title="Safe entry, without giving up privacy" text="Covid-19 made health status part of walking through a door. The system had to work for both sides of that door." />
      <div className="bridge js-draw">
        <div className="card"><Icon name="user" /><h3>People</h3><p className="muted">Need a reliable way to verify their health status when entering public spaces.</p></div>
        <div className="beacon" aria-hidden="true"><Icon name="qr" /></div>
        <div className="card"><Icon name="building" /><h3>Businesses</h3><p className="muted">Need to manage customer entry safely without compromising privacy.</p></div>
      </div>
      <div className="goal"><span><Icon name="compass" />Design approach</span><p>Each screen handles one task, from registration to daily check-ins, with the same colours and controls throughout.</p></div>
    </Sec>
    <Sec id="research"><Lead title="UX research" text={`What I needed to learn, how I learned it, and what each finding changed. ${QC.research.note}.`} /><Research data={QC.research} /></Sec>
    <Sec id="personas"><Lead title="Who it is for" text={`Pick a person to read their story, from what gets in their way to how they will know it worked. ${QC.personas.note}`} /><Personas list={QC.personas.list} theme="t-qc" id="qc" product="app" /></Sec>
    <Sec id="flow"><Lead title="Sign-up, step by step" text="Five screens from first open to a protected account. Use the arrows to move through them." /><Film /></Sec>
    <Sec id="home"><Lead title="The home screen" text="Everything important on one screen. Scroll the phone, or pick a part from the list to jump to it." /><Tour /></Sec>
    <Sec id="privacy">
      <Lead title="Privacy people can see" text="Two screens where people decide what the app shares and what it tells them, and the two challenges behind them." />
      <div className="pair">
        <figure><figcaption><h3>Sharing is asked for, not assumed</h3><p className="muted small">The digital diary is shared only after an alert or a contact tracer’s call.</p></figcaption><div className="phone"><Pic k="qc_diary" alt="Share my diary screen explaining when to complete it." /></div></figure>
        <figure><figcaption><h3>Alerts you control</h3><p className="muted small">Each kind of notification has its own switch.</p></figcaption><div className="phone"><Pic k="qc_settings" alt="Notification settings with separate switches." /></div></figure>
      </div>
      <div className="duo">
        <div className="card stack"><span className="badge"><Icon name="lock" /></span><h3>Challenge: trust</h3><p className="small muted">The app holds personal and health data, so people needed to see when it is shared and with whom.</p></div>
        <div className="card stack"><span className="badge"><Icon name="users" /></span><h3>Challenge: everyone</h3><p className="small muted">Anyone should be able to use it without training, including people who rarely use apps.</p></div>
      </div>
    </Sec>
    <Sec id="solution"><Lead title="What’s in the app" text="The five features of Q-Clear, in one place." /><Features items={QC.features} /></Sec>
    <Sec id="outcome">
      <Lead title="Outcome" text="Q-Clear reached a fully prototyped design. If built, it could give:" />
      <Outcomes items={[["building", "Safer operations", "Businesses can manage entry with more confidence."], ["pulse", "Peace of mind", "People can see and show their own status."], ["path", "Simpler tracing", "Verification and contact tracing take fewer steps."]]} />
      <Ending name="Q-Clear" nextId="tmlite" />
    </Sec>
  </>
);

/* ---------- TM-Lite ---------- */
const tmlite = () => (
  <>
    <CaseHero theme="t-tm" kind={["pulse", "Organ transplant web portal"]} title="TM-Lite"
      sum="One portal that takes doctors and patients through the transplant process, step by step, on a single patient record."
      field="beat" fieldLabel="Dots gather into a heartbeat line." meta={TM.meta}>
      <div className="wrap stage stage-tm">
        <div className="win"><Pic k="tm_dash" alt="TMS Lite doctor dashboard with counters, upcoming appointments, recent patients, quick actions and referred patients." /></div>
        <Float k="tm_quick" cls="a" depth={-.16} /><Float k="tm_stats" cls="b" depth={-.24} /><Float k="tm_recent" cls="c" depth={-.1} />
      </div>
    </CaseHero>
    <Sec id="overview"><Lead title="The project in 30 seconds" text="The problem, who it serves, what I designed and the idea behind it." /><Tldr items={TM.tldr} /></Sec>
    <Sec id="problem">
      <Lead title="A long process, passed between many hands" text="A transplant runs for months. Every step adds to what the next person needs to know." />
      <ol className="ppath js-draw" aria-label="The patient’s path">{TM.journey.map(([i, t], n) => (
        <li key={t} style={{ "--d": n } as CSSProperties}><span className="badge"><Icon name={i} /></span>{t}</li>
      ))}</ol>
      <div className="goal"><span><Icon name="target" />Design goal</span><p>One record that follows the patient through every step, with each person shown only the part of it they act on.</p></div>
    </Sec>
    <Sec id="research"><Lead title="UX research" text={`What I needed to learn, how I learned it, and what each finding changed. ${TM.research.note}.`} /><Research data={TM.research} /></Sec>
    <Sec id="personas"><Lead title="Who it is for" text={`Pick a person to read their story, from what gets in their way to how they will know it worked. ${TM.personas.note}`} /><Personas list={TM.personas.list} theme="t-tm" id="tm" /></Sec>
    <Sec id="signup">
      <Lead title="Doctor sign-up and verification" text="Doctors sign in, or sign up and are verified in four steps before they see a patient. Pick a step to see its form, redrawn from the Figma frames." />
      <div className="signup">
        <figure className="login"><div className="win"><Pic k="tm_login" alt="TMS Lite sign-in page: a teal panel with an illustration of a doctor and a patient, and an email and password form with a Login button." /></div><figcaption className="small muted">Sign in. The tagline tells a new doctor what the portal is for.</figcaption></figure>
        <SignupStepper />
      </div>
    </Sec>
    <Sec id="dashboard"><Lead title="The doctor’s dashboard" text="The day on one screen. Switch screens with the buttons, then select a number to see why that part is there." /><Showcase set="tmd" label="Dashboard screen" /></Sec>
    <Sec id="record"><Lead title="The patient record" text="One record per patient. Pick a tab to see it; every tab shares the same patient banner, so nobody loses their place." /><Showcase set="tmr" label="Patient record tab" /></Sec>
    <Sec id="solution"><Lead title="What’s in the portal" text="Every feature of TM-Lite, in one place." /><Features items={TM.features} /></Sec>
    <Sec id="outcome">
      <Lead title="Outcome" text="What changes for doctors, nurses and patients, and what I would fix next." /><Outcomes items={TM.outcomes} />
      <h3 className="next-h">What I would change next</h3><Outcomes items={TM.next} quiet />
      <Ending name="TM-Lite" nextId="cinkal" />
    </Sec>
  </>
);

/* ---------- Cinkal ---------- */
const cinkal = () => (
  <>
    <CaseHero theme="t-ck" kind={["play", "Celebrity video wishes app"]} title="Cinkal"
      sum="Book a personal video wish from a Punjabi film star or creator, for yourself or as a gift, and pay in a few taps."
      field="play" fieldLabel="Dots gather into a play button." meta={CK.meta}>
      <div className="wrap stage stage-qc">
        <CkPhone k="welcome" depth={.06} label="Cinkal welcome screen: the logo, the line Celebrity Wishes, Ab Haqeeqat Mein, and Login and Sign up." />
        <CkPhone k="profile" depth={-.1} label="A star’s profile with Follow, tags, Active status, Book a video for Rs. 499 and top videos." />
        <CkPhone k="pay" depth={.12} label="Payment options: card, net banking, wallet, UPI and EMI." />
      </div>
    </CaseHero>
    <Sec id="overview"><Lead title="The project in 30 seconds" text="The problem, my part, what I designed and where it got to." /><Tldr items={CK.tldr} /></Sec>
    <Sec id="problem">
      <Lead title="A personal moment, without the guesswork" text="A video from a favourite star makes a gift no shop can sell. Asking for one meant messages that rarely got an answer, and no way to pay for it." />
      <div className="bridge js-draw">
        <div className="card"><Icon name="users" /><h3>Fans</h3><p className="muted">Want a wish for themselves or someone they love, and need to know it will arrive and what it costs.</p></div>
        <div className="beacon" aria-hidden="true"><Icon name="play" /></div>
        <div className="card"><Icon name="user" /><h3>Stars</h3><p className="muted">Want to say yes when they have time, with clear instructions, and be paid without sorting through messages.</p></div>
      </div>
      <div className="goal"><span><Icon name="target" />Design goal</span><p>From a star’s profile to a paid request in four screens, with the price, the person it is for and the star’s availability clear at every step.</p></div>
    </Sec>
    <Sec id="research"><Lead title="UX research" text={`What I needed to learn, how I learned it, and what each finding changed. ${CK.research.note}.`} /><Research data={CK.research} /></Sec>
    <Sec id="personas"><Lead title="Who it is for" text={`Pick a person to read their story, from what gets in their way to how they will know it worked. ${CK.personas.note}`} /><Personas list={CK.personas.list} theme="t-ck" id="ck" product="app" /></Sec>
    <Sec id="signin">
      <Lead title="Sign up with a phone number" text="Most people sign in with their mobile, so it comes first. The code is checked automatically; email, Google and Facebook are there for everyone else." />
      <div className="ck-pair">
        <figure><CkPhone k="signup" label="Sign up screen: mobile number with the India code, Submit, then Email, Google and Facebook." /><figcaption><h3>Phone first</h3><p className="small muted">One field and one button. The alternatives sit below, not in the way.</p></figcaption></figure>
        <figure><CkPhone k="otp" label="Mobile verification in progress, auto-verification in 56 seconds, a four-digit code and Submit." /><figcaption><h3>Verified for you</h3><p className="small muted">The app reads the code from the message and counts down while it waits, so most people never type it.</p></figcaption></figure>
      </div>
    </Sec>
    <Sec id="flow"><Lead title="Book a wish, step by step" text="A working prototype of the booking, rebuilt from the Adobe XD frames. Tap the buttons on the phone, or pick a step; try ‘Others’ and the coupon WISH10." /><BookingFlow /></Sec>
    <Sec id="states">
      <Lead title="When a star is away" text="Stars are not always taking requests. Rather than hide them, the profile says so and offers the next best thing." />
      <div className="ck-pair">
        <figure><CkPhone k="profile" label="Profile of an active star: a green Active dot and pink booking buttons." /><figcaption><h3>Taking requests</h3><p className="small muted">A green dot and the two booking buttons, each with its price underneath.</p></figcaption></figure>
        <figure><CkPhone k="away" label="Profile of a star who is away: the status reads In Active, a Notify Me button appears, and the booking buttons are greyed out." /><figcaption><h3>Away for now</h3><p className="small muted">Booking is paused, not removed, and Notify me lets fans hear when the star is back.</p></figcaption></figure>
      </div>
    </Sec>
    <Sec id="solution"><Lead title="What’s in the app" text="Every part of the fan side of Cinkal, in one place." /><Features items={CK.features} /></Sec>
    <Sec id="outcome">
      <Lead title="Outcome" text="Cinkal reached a complete, clickable prototype in 2020. Looking at it again today, here is what holds up and what I would change." />
      <Outcomes items={[["play", "Four screens to a wish", "Profile, request, checkout and payment, with nothing in between."], ["users", "Gifts made simple", "One question, for me or for someone else, shapes the whole form."], ["coins", "Payment people know", "Razorpay with UPI, wallets, cards, net banking and EMI."]]} />
      <h3 className="next-h">What I would change next</h3><Outcomes items={CK.next} quiet />
      <Ending name="Cinkal" nextId="neev" />
    </Sec>
  </>
);

/* ---------- Neev ---------- */
const neev = () => (
  <>
    <CaseHero theme="t-nv" kind={["layers", "React design system"]} title="Neev"
      sum="A free React design system for dashboards and AI products. The name is Hindi for foundation."
      field="door" fieldLabel="Dots gather into the Neev mark, an arch with a doorway." meta={NV.meta}>
      <div className="wrap stage stage-nv"><NvCrew /></div>
    </CaseHero>
    <Sec id="overview"><Lead title="The project in 30 seconds" text="The problem, my part, what I made and where it got to." /><Tldr items={NV.tldr} /></Sec>
    <Sec id="problem">
      <Lead title="The parts AI products need, missing from the kit" text="Neev grew out of the design system behind this portfolio. Building AI screens, I kept making the same things by hand: a trace of what the assistant is thinking, the sources it used, a step that asks before it acts." />
      <div className="bridge js-draw">
        <div className="card"><Icon name="code" /><h3>Engineers</h3><p className="muted">Need parts that already work by keyboard and screen reader, and that they can restyle without a fight.</p></div>
        <div className="beacon" aria-hidden="true"><Icon name="layers" /></div>
        <div className="card"><Icon name="spark" /><h3>AI product teams</h3><p className="muted">Need patterns that show what the AI did and let people stop it, built the same way on every screen.</p></div>
      </div>
      <div className="goal"><span><Icon name="target" />Design goal</span><p>One foundation for both: every component with a live demo, its code and accessibility notes, in light and dark, with the AI patterns built in.</p></div>
    </Sec>
    <Sec id="research"><Lead title="UX research" text={`What I needed to learn, how I learned it, and what each finding changed. ${NV.research.note}.`} /><Research data={NV.research} /></Sec>
    <Sec id="personas"><Lead title="Who it is for" text={`Pick a person to read their story, from what gets in their way to how they will know it worked. ${NV.personas.note}`} /><Personas list={NV.personas.list} theme="t-nv" id="nv" product="system" /></Sec>
    <Sec id="brand">
      <Lead title="A doorway for a name" text="Neev means foundation, so the mark is the first thing you build on: an arch with a lit doorway. Every brand file is drawn from the same four shapes." />
      <NvBrand />
      <h3 className="next-h">Four characters, one doorway</h3>
      <p className="muted nvc-p">The characters carry the brand where a logo would be too stiff: empty states, the docs, the film. They share one body and one lit door; only the roof and the colour change.</p>
      <NvCharacters />
    </Sec>
    <Sec id="film"><Lead title="The film" text="Eighteen seconds to say what Neev is without a word: four houses, four doorways, one foundation. It waits for you to press play, because it has music." /><NvFilm /></Sec>
    <Sec id="scope"><Lead title="What’s inside" text="194 component pages in 12 groups, plus 13 foundation pages for tokens, colour, type, spacing, motion, accessibility and writing." /><NvGroups /></Sec>
    <Sec id="solution"><Lead title="How it is made" text="The decisions that make it usable by a team that didn’t write it." /><Features items={NV.features} /></Sec>
    <Sec id="install"><Lead title="Use it" text="Install it from GitHub, import the styles once, and use the components." /><NvInstall /></Sec>
    <Sec id="outcome">
      <Lead title="Outcome" text="Neev is public and free. Here is what it does today, and what I would do next." />
      <Outcomes items={[["layers", "194 pages, 12 groups", "Each with a live demo, its code and accessibility notes."], ["spark", "61 AI pages", "Chat, agents, voice, approvals, sources and thinking traces."], ["check", "AA in both themes", "Text meets WCAG AA contrast in light and dark; every component is tested with axe."]]} />
      <h3 className="next-h">What I would do next</h3><Outcomes items={NV.next} quiet />
      <Ending name="Neev" nextId="watchout" />
    </Sec>
  </>
);

export const CASES: Record<string, CaseDef> = {
  watchout: { chapters: [["overview", "Overview"], ["problem", "Problem"], ["research", "Research"], ["personas", "Personas"], ["team", "Team"], ["process", "Process"], ["challenges", "Challenges"], ["solution", "Solution"], ["outcome", "Outcome"]], render: watchout },
  qclear: { chapters: [["overview", "Overview"], ["problem", "Problem"], ["research", "Research"], ["personas", "Personas"], ["flow", "Sign up"], ["home", "Dashboard"], ["privacy", "Privacy"], ["solution", "Solution"], ["outcome", "Outcome"]], render: qclear },
  cinkal: { chapters: [["overview", "Overview"], ["problem", "Problem"], ["research", "Research"], ["personas", "Personas"], ["signin", "Sign up"], ["flow", "Booking"], ["states", "Availability"], ["solution", "Solution"], ["outcome", "Outcome"]], render: cinkal },
  neev: { chapters: [["overview", "Overview"], ["problem", "Problem"], ["research", "Research"], ["personas", "Personas"], ["brand", "Brand"], ["film", "Film"], ["scope", "Inside"], ["solution", "How it is made"], ["install", "Use it"], ["outcome", "Outcome"]], render: neev },
  tmlite: { chapters: [["overview", "Overview"], ["problem", "Problem"], ["research", "Research"], ["personas", "Personas"], ["signup", "Sign up"], ["dashboard", "Dashboard"], ["record", "Patient record"], ["solution", "Solution"], ["outcome", "Outcome"]], render: tmlite }
};
