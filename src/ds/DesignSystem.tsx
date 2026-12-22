/* =========================================================
   Neev Design System: the documentation page.
   Every demo is the real component, styled by the site's own CSS. Token values are read from the
   stylesheets (see tokens.ts) and measurements are taken from the rendered page.
   ========================================================= */
import { Orb, type OrbState } from "../components/orb";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CONFIG, PROJECTS } from "../data/content";
import { IMG } from "../data/images";
import { BRAND_NAMES, ICON_NAMES, Icon } from "../lib/icons";
import { matchQuestion } from "../lib/answer";
import { CHIP } from "../components/topics";
import { ThemeButton, useIndicator } from "../components/shell";
import { applyTheme, useTheme, type Theme } from "../lib/theme";
import { DotField } from "../components/ui";
import {
  AiShowcase, AiTools, ContactForm, Education, Hero, Hobbies, Industries, ProcessLanes, Skills, StoryDemo, Tiles, Timeline
} from "../components/blocks";
import { JourneyCard } from "../components/journey";
import { ComponentDoc, Curve, Demo, Swatch, Table, useSpy, type Doc } from "./parts";
import { Kit, KIT_INDEX } from "./kit/Kit";
import { NvBrand, NvCharacters } from "../components/case/neev";
import { AI_PANELS, DD, HERO_TINTS, PROJECT, ROOT, contrast, ratio } from "./tokens";

const L = ROOT.light, D = ROOT.dark;
const VERSION = "2.0";
const UPDATED = "December 2026";

/* ---------- Index ---------- */
const INDEX: [string, [string, string][]][] = [
  ["Start", [["overview", "Overview"], ["principles", "Principles"]]],
  ["Foundations", [["brand", "Logo and characters"], ["colour", "Colour"], ["type", "Typography"], ["layout", "Spacing and layout"], ["shape", "Shape and elevation"], ["icons", "Icons"], ["motion", "Motion"], ["themes", "Light and dark"]]],
  ["Components", [["c-button", "Buttons"], ["c-iconbtn", "Icon and send buttons"], ["c-chip", "Chips"], ["c-hl", "Inline links"], ["c-nav", "Menu item"], ["c-seg", "Segmented control"], ["c-tabs", "Tabs"], ["c-composer", "Composer"], ["c-search", "Search and filters"], ["c-field", "Form fields"], ["c-tags", "Tags"], ["c-list", "Lists"], ["c-card", "Cards"], ["c-shead", "Section head"], ["c-note", "Notes and quotes"], ["c-status", "Status and feedback"], ["c-chat", "Conversation"]]],
  ["Modules", [["m-hero", "Hero statement"], ["m-tile", "Work tile"], ["m-career", "Career"], ["m-journey", "Journey"], ["m-ai", "AI rules panels"], ["m-dd", "Double diamond"], ["m-orbit", "AI tools orbit"], ["m-finder", "Skills finder"], ["m-brain", "Outside work brain"], ["m-story", "Story chart"], ["m-contact", "Contact"], ["m-field", "Dot field"]]],
  ...KIT_INDEX,
  ["Next version", [["ai-orb", "AI orb"]]],
  ["Guidelines", [["voice", "Voice and writing"], ["a11y", "Accessibility"], ["changelog", "Changelog"]]]
];
const ALL_IDS = INDEX.flatMap(([, items]) => items.map(([id]) => id));

export function DesignSystem() {
  const on = useSpy(ALL_IDS);
  const [menu, setMenu] = useState(false);
  /* The page is drawn after load, so a link to #something has to be followed once it exists. */
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 120);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="ds">
      <a className="skip" href="#overview">Skip to content</a>
      <aside className={menu ? "ds-side open" : "ds-side"} aria-label="Design system contents">
        <a className="ds-brand" href="#overview">
          <img className="ds-logo" src="/neev/app-icon.svg" alt="" width="36" height="36" />
          <span><strong><span className="neev-ink">Neev</span> Design System</strong><span>Version {VERSION}</span></span>
        </a>
        <nav>
          {INDEX.map(([group, items]) => (
            <div className="ds-group" key={group}>
              <p>{group}</p>
              {items.map(([id, label]) => (
                <a key={id} href={`#${id}`} aria-current={on === id ? "true" : undefined} onClick={() => setMenu(false)}>{label}</a>
              ))}
            </div>
          ))}
        </nav>
        <div className="ds-side-foot">
          <ThemeSwitch />
          <a className="ds-back" href="/"><Icon name="left" />Back to the portfolio</a>
        </div>
      </aside>
      <button type="button" className="ds-menu icon-btn" aria-label={menu ? "Close contents" : "Open contents"} aria-expanded={menu} onClick={() => setMenu(m => !m)}>
        <Icon name={menu ? "close" : "menu"} />
      </button>
      <main className="ds-main">
        <Overview />
        <Principles />
        <Brand />
        <Colour />
        <Type />
        <Layout />
        <Shape />
        <Icons />
        <Motion />
        <Themes />
        <Components />
        <Modules />
        <Kit />
        <AiOrb />
        <Voice />
        <Access />
        <Changelog />
        <footer className="ds-foot">
          <p>Neev Design System {VERSION}, {UPDATED}. Built with the portfolio’s own React components and CSS.</p>
          <a href="/">amanux.online</a>
        </footer>
      </main>
    </div>
  );
}

function Section({ id, title, lede, note, children }: { id: string; title: string; lede?: string; note?: string; children: ReactNode }) {
  return (
    <section className="ds-sec" id={id} aria-labelledby={`${id}-t`}>
      <header className="ds-head">
        <h2 id={`${id}-t`}>{title}</h2>
        {note && <p className="note ds-margin" aria-hidden="true">{note}</p>}
        {lede && <p className="ds-lede">{lede}</p>}
      </header>
      {children}
    </section>
  );
}

/* =========================================================
   Start
   ========================================================= */
/* The name, laid like bricks on a foundation: four letters drop in, then the site's colours drift
   through them. Screen readers hear the word once. */
function Neev() {
  return (
    <span className="neev"><span className="sr-only">Neev</span>
      <span className="neev-word" aria-hidden="true">{[..."Neev"].map((c, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{c}</span>)}</span>
    </span>
  );
}

function Overview() {
  return (
    <section className="ds-cover" id="overview" aria-labelledby="overview-t">
      <div className="ds-cover-text">
        <p className="ds-kicker">Version {VERSION}, {UPDATED}</p>
        <h1 id="overview-t"><Neev /> Design System</h1>
        <div className="ds-letter">
          <p>I built my portfolio the way I build products: one set of decisions, used everywhere. This page writes those decisions down. The colours, the type, the spacing, how things move, and every component, each with the reason it looks and behaves the way it does.</p>
          <p>I call it Neev, the Hindi word for foundation, because everything on the site stands on it.</p>
          <p>Nothing here is a mock-up. Each example is the component the site runs, and each value is read from the site’s own stylesheets. If I change a colour tomorrow, this page changes with it.</p>
        </div>
        <p className="note ds-sign">Aman</p>
      </div>
      <figure className="ds-cover-art">
        <div className="ds-cover-field"><DotField shape="door" tone="brand" label="Scattered dots gather into the Neev mark, an arch with a doorway." /></div>
        <figcaption className="note">the mark, in the site’s own dots</figcaption>
      </figure>
      <div className="ds-read">
        <div><h3>What it covers</h3><p>A portfolio you can ask questions, as a chat or as one long page, in light and dark, from a 320 px phone to a wide desktop.</p></div>
        <div><h3>How it is built</h3><p>React 19 and plain CSS. Tokens are custom properties on <code>:root</code>; components size themselves with container queries, so a module looks right in a chat answer and on the full page.</p></div>
        <div><h3>How to read it</h3><p>Foundations, then components, then the larger modules. Under each live example, the values your browser actually drew.</p></div>
      </div>
    </section>
  );
}

function Principles() {
  const P: [string, string, string][] = [
    ["Show the work", "The portfolio says I design AI that shows its work, so the site does the same. Answers are written in advance and labelled that way, links say where they go, and nothing pretends to be live when it isn’t.", "Ask Aman’s top bar: “Pre-written answers. Not live chat or AI.”"],
    ["One loud thing per screen", "Each section gets one signature moment: the dot “a”, the double diamond, the brain. Everything around it stays neutral grey on near-white, so the moment is easy to find.", "The hero spends its colour on four tinted phrases and the dot field; the rest is ink."],
    ["Structure carries meaning", "Hairlines start chapters. Numbers appear only on real sequences. Tints mean “this is a link”. Mono type means a number, a year or a display line, never body text.", "The 01–04 numbers exist only on the four double diamond steps."],
    ["Motion explains a change", "Things move to show where something came from or went: a pill slides to the choice, a panel rises in the direction you moved. Ambient motion is slow, pausable and off when people ask for less.", "The career pill slides to the chosen role; the panel enters from the direction of travel."],
    ["Same in both modes, at every size", "Every token has a dark value. Every module is checked at 320, 390 and 1440 px wide. Touch targets grow on coarse pointers.", "Chips are 40 px tall with a mouse and 44 px on touch."]
  ];
  return (
    <Section id="principles" title="Principles" note="when two disagree, the first one wins" lede="Five decisions every part of the site follows.">
      <ol className="ds-principles">
        {P.map(([t, d, e]) => (
          <li key={t}><h3>{t}</h3><p>{d}</p><p className="ds-eg">{e}</p></li>
        ))}
      </ol>
    </Section>
  );
}

/* =========================================================
   Foundations
   ========================================================= */
/* =========================================================
   Logo and characters
   ========================================================= */
function Brand() {
  return (
    <Section id="brand" title="Logo and characters" note="a doorway for a name"
      lede="Neev means foundation, so the mark is the first thing you build on: an arch with a lit doorway. Its eyes are the two e’s of the wordmark, so the logo and the name are made of the same parts.">
      <NvBrand />
      <h3 className="ds-h3">Using the logo</h3>
      <Table head={["Rule", "Why"]} rows={[
        ["Black on light, white on dark", "Use mark-black.svg on light backgrounds and mark-white.svg on dark ones. The door stays lavender in both."],
        ["The app icon is the only boxed version", "Use the rounded square for app icons, profile pictures and the corner of this page; everywhere else the mark stands on its own."],
        ["Small sizes use the favicon", "Below 32 px the e’s lose their crossbars, so use favicon.svg, which draws them as plain dots."],
        ["Keep the parts", "Don’t stretch it, outline it, add a shadow or recolour the door. The door is the one bit of colour, and it means the way in."],
        ["Wordmark in lower case only", "“neev” as drawn. In running text, write Neev with a capital N."]
      ]} />
      <h3 className="ds-h3">Brand colours</h3>
      <ul className="ds-brandsw">
        {([["Ink", "#121214", "The mark, the app icon, the round character"], ["Paper", "#ffffff", "Eyes, and the mark on dark backgrounds"], ["Door", "#b6a2fa", "The lit doorway. The only colour in the logo"], ["Orange", "#ee802f", "The pointed character"], ["Pink", "#e54167", "The cusped character"], ["Teal", "#00837e", "The stepped character"]] as const).map(([n, hex, use]) => (
          <li key={n}><span style={{ background: hex }} /><b>{n}</b><code>{hex}</code><small>{use}</small></li>
        ))}
      </ul>
      <h3 className="ds-h3">Four characters, one doorway</h3>
      <p className="ds-p">The characters carry the brand where a logo would be too stiff: empty states, loading screens, the docs and the film. They share one body, two eyes and a lit door; only the roof and the colour change. Each stands on the light from its own doorway.</p>
      <NvCharacters />
      <Table head={["Rule", "Why"]} rows={[
        ["One character per screen", "A crowd turns a friendly moment into decoration. The film is the one place all four meet."],
        ["For moments, not controls", "Use them on empty states, loading and errors. Never as a button, an icon or a status, where their meaning would have to be learned."],
        ["Change the roof and colour, keep the rest", "A new character keeps the body, the eyes and the door, so it is still recognisably Neev."],
        ["Always with words", "A character sits beside a line that says what happened and what to do next. Screen readers get that line, and the picture is marked as decoration."]
      ]} />
    </Section>
  );
}

function Colour() {
  const core: [string, string, [string, string]?][] = [
    ["--bg", "Page background. The ground everything sits on."],
    ["--surface", "Cards, panels, the composer. One step up from the page.", [L["--ink"], D["--ink"]]],
    ["--surface-2", "Tracks, quiet fills, the side menu’s neighbours."],
    ["--ink", "Body text, headings, icons beside text.", [L["--bg"], D["--bg"]]],
    ["--ink-2", "Secondary text: ledes, captions, meta.", [L["--bg"], D["--bg"]]],
    ["--line", "Hairlines and 1 px rings on cards."],
    ["--control-line", "Borders on inputs and secondary buttons, which need 3:1 against the page.", [L["--bg"], D["--bg"]]],
    ["--accent", "Links, focus rings, selection, live states. The only saturated colour in the interface.", [L["--bg"], D["--bg"]]],
    ["--fill", "Primary buttons, selected pills, user messages.", [L["--fill-ink"], D["--fill-ink"]]],
    ["--accent-soft", "Background behind accent text: the Now badge, AI icon tiles."],
    ["--danger", "Form errors only.", [L["--bg"], D["--bg"]]],
    ["--side-bg", "The side menu."]
  ];
  const tints: [string, string][] = [["--hl-grey", "Company names"], ["--hl-lav", "Primary links in the statement"], ["--hl-pink", "Work links"], ["--hl-yel", "Contact and company"]];
  const notes: [string, string][] = [["--note-y", "Yellow note"], ["--note-l", "Lavender note"], ["--note-s", "Pink note"], ["--mint", "Pink wash"], ["--peri", "Lavender wash"]];
  return (
    <Section id="colour" title="Colour" note="one purple, on purpose" lede="Neutral greys from the Microsoft Design palette carry the interface; one purple marks what you can act on. Values below are read live from base.css.">
      <PaletteStrip />
      <h3 className="ds-h3">Core tokens</h3>
      <p className="ds-p">Contrast is the token against the page (or, for fills, against the text placed on them), light then dark. Body text needs 4.5:1, large text and control borders need 3:1.</p>
      <div className="ds-swatches">
        {core.map(([k, role, on]) => <Swatch key={k} name={k} light={L[k]} dark={D[k]} role={role} on={on} />)}
      </div>
      <h3 className="ds-h3">Phrase tints</h3>
      <p className="ds-p">Only the hero statement uses these. A tint always means the phrase is a link, and the four tints rotate so neighbours never match. Text on every tint is <code>--ink</code>.</p>
      <div className="ds-swatches ds-swatches-sm">
        {tints.map(([k, role]) => <Swatch key={k} name={k} light={HERO_TINTS.light[k]} dark={HERO_TINTS.dark[k]} role={role} on={[L["--ink"], D["--ink"]]} />)}
      </div>
      <h3 className="ds-h3">Notes and washes</h3>
      <div className="ds-swatches ds-swatches-sm">
        {notes.map(([k, role]) => <Swatch key={k} name={k} light={L[k]} dark={D[k]} role={role} />)}
      </div>
      <h3 className="ds-h3">Illustration colours</h3>
      <p className="ds-p">Used inside drawings only, never for text or controls. The double diamond’s two ends, and the gradient stops of the four AI rules panels.</p>
      <div className="ds-swatches ds-swatches-sm">
        <Swatch name="--dd-a" light={DD.light["--dd-a"]} dark={DD.dark["--dd-a"]} role="Threads, step numbers, the Shipped pin" />
        <Swatch name="--dd-b" light={DD.light["--dd-b"]} dark={DD.dark["--dd-b"]} role="AI sparks, thread ends" />
      </div>
      <div className="ds-grads">
        {Object.entries(AI_PANELS).map(([n, v]) => (
          <div key={n} className="ds-grad" style={{ background: `radial-gradient(70% 55% at 80% 90%,${v["--g4"]} 0%,transparent 70%),linear-gradient(165deg,${v["--g1"]} 0%,${v["--g2"]} 55%,${v["--g3"]} 100%)` }}>
            <b>{n}</b><span>{[v["--g1"], v["--g2"], v["--g3"], v["--g4"]].join("  ")}</span><span>White text {ratio("#ffffff", v["--g2"])}</span>
          </div>
        ))}
      </div>
      <h3 className="ds-h3">Project themes</h3>
      <p className="ds-p">Each case study takes its colours from its own product screens, set on the tile and the case page with one class.</p>
      <div className="ds-themes">
        {Object.entries(PROJECT).map(([n, v]) => (
          <div key={n} style={{ background: v["--p-bg"], color: v["--p-ink"] }}>
            <b>{n}</b>
            <span style={{ color: v["--p-accent"] }}>Accent {v["--p-accent"]}</span>
            <span style={{ color: v["--p-ink2"] }}>Secondary text {v["--p-ink2"]}, {ratio(v["--p-ink2"], v["--p-bg"])}</span>
            <code style={{ color: v["--p-ink2"] }}>{v["--p-bg"]} / {v["--p-bg2"]}</code>
          </div>
        ))}
      </div>
      <Table head={["Rule", "Why"]} rows={[
        ["Purple is for action and state", "If a thing is purple, you can press it, it is selected, or it is live. Decoration uses grey or the illustration colours."],
        ["No colour on its own", "Selection also changes weight or fill; errors also show text; the brain’s chosen hub also gets a label."],
        ["Dark mode is its own palette", `Dark values are chosen, not inverted: the accent lightens to ${D["--accent"]} so it keeps ${ratio(D["--accent"], D["--bg"])} on ${D["--bg"]}.`],
        ["More contrast on request", "With prefers-contrast: more, --ink-2 becomes --ink and hairlines become control lines."]
      ]} />
    </Section>
  );
}

function Type() {
  const scale: [string, string, CSSProperties, string][] = [
    ["Display", "Splash word", { font: "800 5rem/1 var(--mono)", letterSpacing: "-.06em" }, "Hello"],
    ["Section title", "shead h2, mono 800, clamp(1.9rem, 3.8cqi, 2.75rem)", { font: "800 2.75rem/1.05 var(--mono)", letterSpacing: "-.05em" }, "Selected work"],
    ["Statement", "Hero lines, mono 500, clamp(1.35rem, 3cqi, 2.2rem)", { font: "500 2.2rem/1.45 var(--mono)", letterSpacing: "-.04em" }, "The next interface is an agent."],
    ["Title 1", "Module titles and case names, mono 800", { font: "800 2.1rem/1.12 var(--mono)", letterSpacing: "-.035em" }, "Principal UX engineer"],
    ["Title 2", "h2 in answers, mono 700, clamp(1.4rem, 2.4vw, 1.9rem)", { font: "700 1.9rem/1.2 var(--mono)", letterSpacing: "-.035em" }, "How I design with AI"],
    ["Title 3", "h3, mono 700, 18 px", { font: "700 1.125rem/1.2 var(--mono)", letterSpacing: "-.02em" }, "Education"],
    ["Title 4", "h4, mono 700, 15 px", { font: "700 .9375rem/1.2 var(--mono)", letterSpacing: "-.01em" }, "What I do"],
    ["Lede", "Section ledes, Body 16 px / 1.55, ink-2", { font: "400 1rem/1.55 var(--sans)", color: "var(--ink-2)" }, "Three products I led from research to release."],
    ["Body", "Paragraphs, Body 16 px / 1.6", { font: "400 1rem/1.6 var(--sans)" }, "I work between design and code, so what we decide in Figma is what ships."],
    ["Input", "Composer and search, Body 17 px / 1.5", { font: "400 1.0625rem/1.5 var(--sans)" }, "Ask about my work"],
    ["Control", "Buttons, menu, 15 px semibold", { font: "600 .9375rem/1.3 var(--sans)" }, "Open case study"],
    ["Small", "Meta and captions, Body 13–14 px", { font: "400 .875rem/1.5 var(--sans)", color: "var(--ink-2)" }, "Principal UX engineer at OneCounsel"],
    ["Label", "Numbers, years and counts, mono 600, 11–12 px, tabular", { font: "600 .75rem/1 var(--mono)", fontVariantNumeric: "tabular-nums" }, "2013  2016  2019  2022  2026"],
    ["Note", "Margin notes, Newsreader italic 21 px", { font: "italic 400 1.3rem/1 var(--serif)" }, "noise → signal"]
  ];
  return (
    <Section id="type" title="Typography" note="mono talks, sans explains" lede="Three families, each with one job. Geist Mono speaks, the Segoe UI body explains, Newsreader italic whispers in the margin.">
      <div className="ds-families">
        <div><span style={{ font: "800 3rem/1 var(--mono)", letterSpacing: "-.05em" }}>Aa</span><h3>Geist Mono</h3><p>Display, titles, numbers and years. Weights 500 to 800, always tight tracking (−0.02 to −0.06 em). Every character the same width, so the decoding text and counters never shift.</p><code>--mono</code></div>
        <div><span style={{ font: "600 3rem/1 var(--sans)" }}>Aa</span><h3>Segoe UI, then Selawik</h3><p>Body text and every control. Uses the visitor’s Segoe UI on Windows; elsewhere Selawik, Microsoft’s open metric match, so line breaks hold. Weights 400 and 600.</p><code>--sans</code></div>
        <div><span style={{ font: "italic 400 3rem/1 var(--serif)" }}>Aa</span><h3>Newsreader italic</h3><p>Hand-written margin notes only, like “noise → signal”. Never for a sentence that has to be read to use the page.</p><code>--serif</code></div>
      </div>
      <h3 className="ds-h3">Scale</h3>
      <div className="ds-scale">
        {scale.map(([n, d, st, s]) => (
          <div key={n} className="ds-scale-row">
            <div className="ds-scale-meta"><b>{n}</b><span>{d}</span></div>
            <div className="ds-scale-sample" style={st}>{s}</div>
          </div>
        ))}
      </div>
      <Demo probes={[
        { label: "Section title", sel: ".shead h2", show: ["font", "size", "weight", "leading", "tracking"] },
        { label: "Lede", sel: ".slede", show: ["font", "size", "weight", "leading", "color"] }
      ]} note="Measured from a live section head at this width.">
        <div className="shead" style={{ marginBottom: 0 }}><h2>Skills and tools</h2><p className="slede">The methods I use with teams, and the tools I open every day.</p></div>
      </Demo>
      <Table head={["Rule", "Detail"]} rows={[
        ["Mono never sets paragraphs", "Long mono text tires the eye. It carries headings, the hero statement (three short lines) and numbers."],
        ["Headings balance, body is pretty", "text-wrap: balance on headings; text-wrap: pretty on paragraphs, so no line ends on a single word."],
        ["Line length", "Body 38–40 rem at most (about 70 characters); the statement 36 ch."],
        ["Numbers line up", "Years, counts and step numbers use tabular figures so columns and counters stay still."],
        ["Fluid, not stepped", "Display sizes use clamp() against the container width (cqi), so a module sized for the page also fits in a chat answer."]
      ]} />
    </Section>
  );
}

function Layout() {
  const sp = ["--space-xs", "--space-s", "--space-m", "--space-l", "--space-xl", "--space-2xl"];
  return (
    <Section id="layout" title="Spacing and layout" note="eight, and its friends" lede="Six steps on an 8 px rhythm, one card padding that scales with its container, and a shell with three fixed pieces.">
      <div className="ds-space">
        {sp.map(k => (
          <div key={k}><code>{k}</code><span className="ds-mono">{L[k]}</span><i style={{ width: L[k] }} /></div>
        ))}
        <div><code>--pad-card</code><span className="ds-mono">{L["--pad-card"]}</span><i style={{ width: "32px", opacity: .5 }} /></div>
      </div>
      <Table head={["Use", "Step"]} rows={[
        ["Icon to label, chip to chip", "--space-xs, 8 px (6 px inside dense pill rows)"],
        ["Items in a list, label to field", "--space-s 12 px to --space-m 16 px"],
        ["Blocks inside a section, card gaps", "--space-l 24 px"],
        ["Sub-sections, a section head to its content", "--space-xl 32 px and --space-2xl 48 px"],
        ["Between sections on the full page", "clamp(4rem, 11vh, 7rem), so short screens stay dense and tall ones breathe"],
        ["Inside every card and module", "--pad-card, 20 px at 571 px wide up to 32 px at 914 px and more"]
      ]} />
      <h3 className="ds-h3">The shell</h3>
      <div className="ds-shell" aria-hidden="true">
        <div className="ds-shell-side"><i /><i /><i /><i /><i /><span>Menu<br />16.5 rem, or 4.25 rem rail</span></div>
        <div className="ds-shell-main">
          <div className="ds-shell-top">Top bar, 4.25 rem, frosted</div>
          <div className="ds-shell-col"><span>Content column, up to 64 rem, centred</span><span>Side padding clamp(1 rem, 4 vw, 3.5 rem)</span></div>
          <div className="ds-shell-dock">Composer dock, 6 rem, chat view only</div>
        </div>
      </div>
      <Table head={["Width", "What changes"]} rows={[
        ["901 px and up", "Menu can collapse to a 68 px rail that opens over the page on hover or keyboard focus."],
        ["900 px and below", "Menu becomes a drawer behind the menu button, with a scrim; top bar tightens."],
        ["600 px and below", "View switch drops its icons; the answer header hides its label."],
        ["420 px and below", "Top bar keeps only the title; a small notice explains the pre-written answers."],
        ["Container 46 rem", "Hero stacks: dot field above the statement."],
        ["Container 44 rem", "Section head and the education and industries pair stack."],
        ["Container 40 rem", "Most modules switch to one column: tiles, career (index becomes swipeable chips), AI panels, double diamond (2 × 2 steps), orbit, contact."],
        ["Container 34 rem", "The brain hides its floating labels and runs wider than the card padding."]
      ]} />
    </Section>
  );
}

function Shape() {
  const radii: [string, string][] = [
    ["2 px", "Phrase tints"], ["10 px", "Social links, chart bar tops"], ["12 px", "Menu items, small icon tiles"], ["14 px", "Form fields, mobile step cards"],
    ["16 px", "Career pill, icon badges, the Now card"], ["18 px", "AI rule windows"], ["20 px", "Double diamond detail cards"], ["22 px", "Cards, career index and panel"],
    ["24 px", "Skills finder, What I do cards"], ["28 px", "Composer, modules (AI panels, diamond, orbit, brain), portrait"], ["32 px", "Work tiles, contact panel"], ["999 px", "Buttons, chips, tags, segmented controls"]
  ];
  const levels: [string, string, string, string][] = [
    ["--e1", "Rest", "On the page, not interactive", "Cards, research notes, the problem map, outcome and flow cards, team cards, persona story cards"],
    ["--e2", "Raised", "Selected, open or pressable", "The selected segment, the open tab panel, the persona panel, the composer, work tiles"],
    ["--e3", "Lifted", "Answering a mouse or focus", "Work tiles and the next-project card on hover, the composer while you type"],
    ["--e4", "Overlay", "Above everything else", "The menu rail when it opens over the page, drawers and menus"]
  ];
  return (
    <Section id="shape" title="Shape and elevation" note="bigger thing, rounder corner" lede="Radius grows with the size of the thing. Depth comes from four elevation steps, each a 1 px ring for the edge and two soft shadows for the lift; blur is kept for the two bars that float over content.">
      <div className="ds-radii">
        {radii.map(([r, u]) => <div key={r}><i style={{ borderRadius: r === "999 px" ? "999px" : r.replace(" ", "") }} /><b>{r}</b><span>{u}</span></div>)}
      </div>
      <p className="ds-p"><b>Nested corners are concentric.</b> An inner radius is the outer radius minus the padding between them: the career index is 22 px with 6 px padding, so its sliding pill is 16 px.</p>
      <h3 className="ds-h3">Elevation</h3>
      <p className="ds-p">Four steps, and a surface only ever moves one step when its state changes. The stair below is live: switch the theme in the sidebar to see the dark versions, where each step adds a faint light ring and top edge because a shadow alone disappears on a dark page.</p>
      <div className="ds-stairs" role="list">
        {levels.map(([n, name, when], k) => (
          <div role="listitem" key={n} style={{ "--k": k } as CSSProperties}>
            <i style={{ boxShadow: `var(${n})` }}><b>{name}</b><small>{n}</small></i>
            <span>{when}</span>
          </div>
        ))}
      </div>
      <Table head={["Token", "Step", "Used for", "Value (light)"]} rows={levels.map(([n, name, , used]) => [n, name, used, L[n]])} />
      <h3 className="ds-h3">Rules for shadows</h3>
      <Table head={["Do", "Because"]} rows={[
        ["Move one step per change of state: e1 to e3 on hover, e2 to e3 on focus", "A jump of two steps reads as a new layer, not the same thing reacting"],
        ["Let the ring draw the edge; drop the grey border on anything with a shadow", "A border and a shadow together look heavy and double the edge"],
        ["Keep borders on controls: chips, fields, secondary buttons, dashed ideas", "Their border shows state (hover, focus, disabled), which a shadow cannot"],
        ["Use the tokens, never a one-off shadow", "Light and dark versions come with the token, so nothing breaks when the theme changes"],
        ["Transition box-shadow only with transform, on hover or focus, at 250 ms", "Shadows that change on scroll or on every frame cost paint and draw the eye for nothing"],
        ["Never shadow text, icons or the flat tints inside a card", "Depth belongs to surfaces; on glyphs it only blurs them"]
      ]} />
      <Table head={["Material", "Where and how"]} rows={[
        ["Glass", "Only the top bar and the case study bar: --glass with saturate(1.6) blur(18px). With prefers-reduced-transparency it becomes the solid page colour."],
        ["Grain", "Only the AI rules panels, as an SVG noise layer over the gradient, so the gradients do not band."],
        ["Screenshots", "Every product screenshot gets a 1 px outline at 10% black (10% white in dark) so white UI never melts into a light card."]
      ]} />
    </Section>
  );
}

function Icons() {
  const [copied, setCopied] = useState("");
  const copy = (n: string) => { navigator.clipboard?.writeText(n).then(() => { setCopied(n); setTimeout(() => setCopied(""), 1400); }, () => {}); };
  return (
    <Section id="icons" title="Icons" note="drawn for this site" lede="One family drawn for this portfolio on a 24 px grid, round caps and joins, colour from currentColor. Click an icon to copy its name.">
      <div className="ds-icons">
        {ICON_NAMES.map(n => (
          <button key={n} type="button" onClick={() => copy(n)} aria-label={`Copy icon name ${n}`}>
            <Icon name={n} /><span>{copied === n ? "Copied" : n}</span>
          </button>
        ))}
      </div>
      <h3 className="ds-h3">Profile marks</h3>
      <p className="ds-p">The only icons not drawn here: Bootstrap Icons (MIT) for the profile links, filled on a 16 px grid, in ink until hover.</p>
      <div className="ds-icons ds-icons-brand">
        {BRAND_NAMES.map(n => <span key={n}><Icon name={n} /><span>{n}</span></span>)}
      </div>
      <Table head={["Rule", "Value"]} rows={[
        ["Stroke", "1.5 px beside regular text; 2 px beside semibold labels (buttons, selected menu items, send)"],
        ["Sizes", "20 px default; 18 px in buttons; 15–16 px in chips, tags and pills; 24 px in badges"],
        ["Colour", "--ink-2 at rest, --ink when selected; never a second colour inside one icon"],
        ["Labels", "Icons beside text are hidden from screen readers. Icon-only buttons carry an aria-label and a tooltip title."],
        ["Missing name", "An unknown name draws the spark icon rather than nothing, so a typo shows up in review."]
      ]} />
    </Section>
  );
}

function Motion() {
  const curves: [string, string, string, number][] = [
    ["--ease", L["--ease"], "The default. Fast start, long gentle stop: content entering, lifts, presses, the career pill.", 600],
    ["--emph", L["--emph"], "Strong ease-in-out for things travelling across the screen: the sliding selection pills.", 300],
    ["--emph-in", L["--emph-in"], "Strong ease-out for things arriving: a new view, a tab panel, the send button, every press.", 260],
    ["--emph-out", L["--emph-out"], "The same ease-out, shorter, for things leaving. Nothing in the interface eases in, so nothing waits to move.", 160],
    ["Glide", "cubic-bezier(.65,0,.25,1)", "Ease in and out for travel between two resting places: the double diamond window, the marker sweep.", 750],
    ["Draw", "cubic-bezier(.33,0,.15,1)", "Lines drawing themselves: the double diamond threads.", 1600],
    ["Overshoot", "cubic-bezier(.34,1.4,.64,1)", "A small spring for one tiny thing growing: the active AI spark.", 500]
  ];
  const patterns: [string, string, string, string][] = [
    ["Press", "Every button, chip, tab and pill", "160 ms", "Scales to 0.97 while held, back on release. The only press feedback: no ink, no glow"],
    ["Hover colour", "Chips, tags, menu items", "150–250 ms", "Background and border only; nothing moves"],
    ["Sliding pill", "Menu, view switch, career index", "300 ms", "The selection travels to the new item instead of jumping"],
    ["Shared axis", "Chat ↔ Full page", "160 ms out, 280 ms in", "Old view slides 16 px out, new one 16 px in from the side you chose (View Transitions)"],
    ["Fade through", "New chat", "120 ms out, 240 ms in", "Fade out, then fade in from 98% scale"],
    ["Answer stagger", "Each chat answer", "320 ms, 45 ms apart", "Pieces rise 6 px in reading order"],
    ["Marker sweep", "Hero phrases", "700 ms, 120 ms apart", "Tints fill left to right once on load"],
    ["Panel entrance", "Career panel, brain detail, diamond detail", "400–450 ms", "Fades up 6–10 px; the career panel enters from the direction of travel"],
    ["Rise in order", "AI rule windows", "600–700 ms, 90 ms apart", "Once, the first time the panels are seen"],
    ["Lift", "Work tiles, with a mouse only", "250 ms; art 300 ms", "Tile rises 4 px from --e2 to --e3; the window inside straightens. Touch screens get no hover state"],
    ["Draw", "Double diamond threads", "1.6 s, 45 ms apart", "Once, from the centre thread out"],
    ["Glide", "Double diamond window", "750 ms", "Highlight travels between steps"],
    ["Flow", "Double diamond signal", "2.4 s loop", "Points of light run along the lit threads"],
    ["Progress", "Double diamond steps", "5.2 s per step", "Bar fills; pauses on hover and focus; stops after the last step or a click"],
    ["Orbit", "AI tools", "34 s and 48 s loops", "Two rings turn in opposite directions; labels stay upright; pauses on hover, has a Pause button"],
    ["Settle", "Dot field, splash, journey years", "About 1.3 s", "Scattered dots ease into a letter or a year"],
    ["Pulse", "Live dot, thinking dots", "2.4 s / 1 s loops", "A soft ring for “now”, three blinking dots while an answer loads"],
    ["Splash", "First visit per session", "About 2.6 s, skippable", "Greeting settles out of noise, then wipes up (clip-path 700 ms)"]
  ];
  return (
    <Section id="motion" title="Motion" note="if it moves, it explains" lede="Motion here answers what changed and where it went. It is short for frequent things, slower for rare ones, and it stops when people ask for less.">
      <h3 className="ds-h3">Easing</h3>
      <div className="ds-curves">{curves.map(([n, v, u, ms]) => <Curve key={n} name={n} value={v} use={u} ms={ms} />)}</div>
      <h3 className="ds-h3">Durations in use</h3>
      <Table head={["Duration", "For"]} rows={[
        ["150–200 ms", "Hover colour, press, focus. Anything that happens many times a minute."],
        ["350–500 ms", "Selection pills, lifts, small panels changing."],
        ["600–750 ms", "Content arriving, glides between places, the marker sweep."],
        ["1.3–1.6 s", "One-time drawings: dots settling, threads drawing. Never on something people repeat."],
        ["30 s and more", "Ambient loops (the orbit). Always pausable."]
      ]} />
      <h3 className="ds-h3">Patterns</h3>
      <div className="ds-table-wrap">
        <table className="ds-table ds-table-4">
          <thead><tr><th scope="col">Pattern</th><th scope="col">Where</th><th scope="col">Timing</th><th scope="col">What happens</th></tr></thead>
          <tbody>{patterns.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td className="ds-mono">{r[2]}</td><td>{r[3]}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 className="ds-h3">Try them</h3>
      <MotionLab />
      <h3 className="ds-h3">Reduced motion</h3>
      <Table head={["With prefers-reduced-motion", "What people get"]} rows={[
        ["Splash", "A plain fade instead of the wipe; the greeting appears without noise"],
        ["Views and answers", "Instant swaps; no stagger; scroll jumps instead of gliding"],
        ["Press and pills", "No scale; selection pills move instantly"],
        ["Canvases (dots, brain, journey)", "Drawn once in their final state"],
        ["Double diamond", "Threads drawn, no flow, no auto-play"],
        ["Orbit", "Still, with the Pause button hidden"],
        ["Marker sweep", "Tints are simply there"]
      ]} />
    </Section>
  );
}

function MotionLab() {
  const [n, setN] = useState(0);
  const [hot, setHot] = useState(0);
  const seg = useRef<HTMLDivElement>(null), pill = useRef<HTMLSpanElement>(null);
  useIndicator(seg, pill, '[aria-pressed="true"]');
  return (
    <div className="ds-lab">
      <Demo note="Press and hold: it gives a little.">
        <div className="row"><button type="button" className="btn primary">Press me</button><button type="button" className="btn">Or me</button><button type="button" className="chip"><Icon name="spark" />A chip</button></div>
      </Demo>
      <Demo note="The pill travels; it never jumps.">
        <div className="seg" role="group" aria-label="Sliding pill demo" ref={seg} style={{ marginLeft: 0 }}>
          <span className="sel-pill" aria-hidden="true" ref={pill} />
          {["One", "Two", "Three"].map((t, i) => <button key={t} type="button" aria-pressed={hot === i} onClick={() => setHot(i)}>{t}</button>)}
        </div>
      </Demo>
      <Demo note="Answer stagger, replayed.">
        <div className="ds-lab-stagger">
          <button type="button" className="btn" onClick={() => setN(x => x + 1)}><Icon name="play" />Replay</button>
          <div className="answer stagger" key={n}>
            {["Watch Out", "A threat-hunting tool for security teams", "Research, flows, the design system"].map((t, i) => <p key={t} style={{ "--i": i } as CSSProperties} className={i === 0 ? "ds-lab-h" : ""}>{t}</p>)}
          </div>
        </div>
      </Demo>
      <Demo note="Marker sweep, replayed.">
        <MarkerSweep key={`m${n}`} />
      </Demo>
    </div>
  );
}

function MarkerSweep() {
  const [on, setOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true))); return () => cancelAnimationFrame(r); }, []);
  return (
    <div className={on ? "hero in" : "hero"} style={{ display: "block", padding: 0 }}>
      <p className="statement" style={{ fontSize: "1.375rem" }}>
        I <a href="#c-hl" className="hl hl-lav" style={{ "--n": 0 } as CSSProperties}>build the system</a> and <a href="#c-hl" className="hl hl-pink" style={{ "--n": 1 } as CSSProperties}>ship the product</a>.
      </p>
    </div>
  );
}

/* =========================================================
   Components
   ========================================================= */
function Components() {
  return (
    <section className="ds-sec" id="components" aria-labelledby="components-t">
      <header className="ds-head"><h2 id="components-t">Components</h2><p className="note ds-margin" aria-hidden="true">small parts, used everywhere</p><p className="ds-lede">The reusable controls. Each one is live, measured in your browser, and written up with its states and rules.</p></header>
      {COMPONENTS.map(d => <ComponentDoc key={d.id} d={d} />)}
    </section>
  );
}

function SegDemo() {
  const [v, setV] = useState("chat");
  const seg = useRef<HTMLDivElement>(null), pill = useRef<HTMLSpanElement>(null);
  useIndicator(seg, pill, '[aria-pressed="true"]');
  return (
    <div className="seg" role="group" aria-label="View" ref={seg} style={{ marginLeft: 0 }}>
      <span className="sel-pill" aria-hidden="true" ref={pill} />
      <button type="button" aria-pressed={v === "chat"} onClick={() => setV("chat")}><Icon name="chat" />Chat</button>
      <button type="button" aria-pressed={v === "page"} onClick={() => setV("page")}><Icon name="rows" />Full page</button>
    </div>
  );
}

function NavDemo() {
  const [v, setV] = useState("about");
  const nav = useRef<HTMLElement>(null), pill = useRef<HTMLSpanElement>(null);
  useIndicator(nav, pill, '[aria-current="true"]');
  const items: [string, string, string][] = [["about", "user", "About me"], ["work", "work", "Selected work"], ["experience", "path", "Experience"], ["skills", "sliders", "Skills and tools"]];
  return (
    <div className="ds-navdemo">
      <nav aria-label="Menu demo" ref={nav}>
        <span className="sel-pill" aria-hidden="true" ref={pill} />
        {items.map(([id, ic, label]) => (
          <button key={id} type="button" className="nav-item" aria-current={v === id} onClick={() => setV(id)}><Icon name={ic} /><span className="lbl">{label}</span></button>
        ))}
      </nav>
    </div>
  );
}

function ComposerDemo() {
  const [text, setText] = useState("");
  const hint = text.trim() ? matchQuestion(text) : null;
  return (
    <form className="composer ds-composer" onSubmit={e => { e.preventDefault(); setText(""); }}>
      <label className="sr-only" htmlFor="ds-prompt">Ask a question</label>
      <textarea id="ds-prompt" rows={1} placeholder="Try: Have you worked in health care?" value={text} onChange={e => setText(e.target.value)} aria-describedby="ds-hint" />
      <p className="hint" id="ds-hint" aria-live="polite">
        {hint?.id === "unknown" && <><Icon name="alert" /><span>No written answer matches yet. Send it and you can email the question to me.</span></>}
        {hint && hint.id !== "unknown" && <><Icon name="check" /><span>Enter shows <b>{hint.label || CHIP[hint.id]?.[1] || "an answer"}</b></span></>}
      </p>
      <div className="bar">
        <div className="chips" role="group" aria-label="Suggested questions">
          {["work", "experience", "skills", "contact"].map(id => <button key={id} type="button" className="chip" onClick={() => setText(CHIP[id][1])}><Icon name={CHIP[id][0]} />{CHIP[id][1]}</button>)}
        </div>
        <button className="send" type="submit" aria-label="Send" disabled={!text.trim()}><Icon name="send" /></button>
      </div>
    </form>
  );
}

function ToggleDemo() {
  const [v, setV] = useState(0);
  return (
    <div className="toggle" role="group" aria-label="Chart view">
      {["Data dump", "Story"].map((t, i) => <button key={t} type="button" aria-pressed={v === i} onClick={() => setV(i)}>{t}</button>)}
    </div>
  );
}

const COMPONENTS: Doc[] = [
  {
    id: "c-button", name: "Buttons", what: "Pill buttons for the few actions on each screen. One primary per group, and its label says exactly what happens.",
    demo: (
      <Demo probes={[{ label: "Primary", sel: ".btn.primary" }, { label: "Secondary", sel: ".btn:not(.primary):not(.ghost)", show: ["background", "color", "height", "padding", "radius"] }]}>
        <div className="row">
          <button type="button" className="btn primary"><Icon name="work" />See the work</button>
          <button type="button" className="btn"><Icon name="mail" />Write to me</button>
          <a className="btn" href={CONFIG.resume} target="_blank" rel="noopener"><Icon name="download" />Download resume</a>
          <button type="button" className="btn ghost"><Icon name="copy" />Copy email</button>
        </div>
      </Demo>
    ),
    anatomy: ["Pill container, 999 px radius", "Optional leading icon, 18 px, 2 px stroke", "Label in Body 15 px semibold, sentence case"],
    specs: [["Height", "2.85 rem (45.6 px) minimum"], ["Padding", "0.4 rem 1.2 rem; 0.55 rem icon gap"], ["Primary", "--fill background, --fill-ink text"], ["Secondary", "--surface background, 1 px --control-line border"], ["Ghost", "No border or fill until hover"]],
    states: [["Hover", "Secondary: border and text turn --accent. Primary: background deepens to --fill-hover. Ghost: --hover wash"], ["Pressed", "Scale 0.97"], ["Focus", "3 px --accent ring, 2 px offset"]],
    behaviour: ["A link that looks like a button stays an <a> (Download resume opens the PDF in a new tab).", "Buttons that ask a question in chat carry data-ask so tests and analytics can find them."],
    a11y: ["Label is the accessible name; icons are aria-hidden.", "45.6 px tall, above the 44 px touch minimum."],
    use: ["The one or two actions that end a section", "Open case study, Send message, Download resume"],
    avoid: ["Two primary buttons side by side", "Labels like “Submit”, “Click here” or “Learn more”"],
    code: `<button class="btn primary"><svg class="i">…</svg>See the work</button>\n<button class="btn"><svg class="i">…</svg>Write to me</button>`
  },
  {
    id: "c-iconbtn", name: "Icon and send buttons", what: "Round buttons for actions people already recognise by their icon: open the menu, close, send.",
    demo: (
      <Demo probes={[{ label: "Icon button", sel: ".icon-btn", show: ["width", "height", "radius"] }, { label: "Send", sel: ".send", show: ["width", "height", "background", "color"] }]}>
        <div className="row">
          <button type="button" className="icon-btn" aria-label="Open menu" title="Open menu"><Icon name="menu" /></button>
          <button type="button" className="icon-btn" aria-label="Close" title="Close"><Icon name="close" /></button>
          <button type="button" className="icon-btn" aria-label="Collapse menu" title="Collapse menu"><Icon name="panel" /></button>
          <button type="button" className="send" aria-label="Send"><Icon name="send" /></button>
          <button type="button" className="send" aria-label="Send" disabled><Icon name="send" /></button>
        </div>
      </Demo>
    ),
    specs: [["Icon button", "44 × 44 px circle, no fill until hover (--surface-2)"], ["Send", "40 px circle, 44 px on touch; --fill with --fill-ink arrow"], ["Send, disabled", "--surface-2 with --ink-2 arrow, no pointer"]],
    behaviour: ["Send stays disabled until there is text, then grows in from 70% (350 ms, --emph-in) so people notice it is ready."],
    a11y: ["Every icon-only button has aria-label and a matching title tooltip.", "The menu button reports aria-expanded and aria-controls."],
    avoid: ["An icon nobody can name without the tooltip; use a labelled button instead"]
  },
  {
    id: "c-chip", name: "Chips", what: "Suggested questions. A chip asks something on your behalf, so its label is the question in short.",
    demo: (
      <Demo probes={[{ label: "Chip", sel: ".chip", show: ["font", "size", "height", "padding", "radius", "gap"] }]}>
        <div className="row">
          {["work", "experience", "skills", "hobbies", "contact"].map(id => <button key={id} type="button" className="chip"><Icon name={CHIP[id][0]} />{CHIP[id][1]}</button>)}
        </div>
      </Demo>
    ),
    specs: [["Height", "2.5 rem; 2.75 rem on touch"], ["Padding", "0 0.85 rem, 0.4 rem icon gap"], ["Text", "Body 13 px, --ink; icon 15 px, --ink-2"], ["Border", "1 px --line, --surface fill"]],
    states: [["Hover", "--hover wash, border becomes --control-line"], ["Pressed", "Scale 0.97"]],
    behaviour: ["In the composer the row scrolls sideways and fades out at the right edge instead of wrapping.", "After each answer the chips change to the next likely questions."],
    use: ["Next questions under the composer", "Quick questions inside answers"], avoid: ["Filters or toggles; those are pressed buttons with aria-pressed"]
  },
  {
    id: "c-hl", name: "Inline links", what: "Tinted phrases inside a sentence. The tint says “this goes somewhere” without breaking the sentence into buttons.",
    demo: (
      <Demo probes={[{ label: "Phrase", sel: ".hl", show: ["font", "size", "padding", "radius"] }]}>
        <div className="hero in" style={{ display: "block", padding: 0 }}>
          <p className="statement" style={{ fontSize: "1.5rem" }}>Principal UX engineer at <a href="#c-hl" className="hl hl-yel">OneCounsel</a>. I <a href="#c-hl" className="hl hl-lav">build the system</a> and <a href="#c-hl" className="hl hl-pink">ship the product</a>. See <a href="#c-hl" className="hl hl-grey">the work</a>.</p>
        </div>
      </Demo>
    ),
    anatomy: ["The phrase, inheriting the sentence’s type", "Tint behind it, cloned onto every line it wraps to", "Dashed 1.5 px underline, 0.2 em below"],
    specs: [["Padding", "0 0.14 em"], ["Radius", "2 px"], ["Tints", "--hl-grey, --hl-lav, --hl-pink, --hl-yel"], ["Underline", "Dashed, --ink at 55%"]],
    states: [["Hover", "Tint deepens slightly; underline turns solid --ink"], ["Pressed", "Tint darkens"], ["Focus", "2 px --ink ring"], ["Load", "Tints sweep in left to right, 120 ms apart"]],
    behaviour: ["Built as an <a role=\"button\"> so long phrases wrap inside the line like text; Enter and Space both activate it.", "Each phrase has a title saying where it goes."],
    a11y: ["Tint is never the only cue: the dashed underline marks the link for people who cannot see the colour.", "--ink on every tint is above 9:1 in light and dark."],
    use: ["The hero statement, where the sentence itself is the navigation"], avoid: ["Body paragraphs; use an ordinary link", "More than four tinted phrases in one paragraph"]
  },
  {
    id: "c-nav", name: "Menu item", what: "Rows in the side menu. Each one either scrolls the full page to its section or answers in the chat.",
    demo: <Demo probes={[{ label: "Item", sel: ".nav-item", show: ["font", "size", "height", "padding", "radius"] }]}><NavDemo /></Demo>,
    specs: [["Height", "2.75 rem (44 px)"], ["Padding", "0 0.75 rem, 0.75 rem icon gap"], ["Radius", "12 px"], ["Text", "Body 15 px; semibold when current"]],
    states: [["Hover", "--hover wash"], ["Current", "A --selected pill slides under it (500 ms, --emph); icon turns --ink with a 2 px stroke"]],
    behaviour: ["The current item follows the section in view on the full page.", "In the 68 px rail only icons show; hovering or tabbing in opens the menu over the page after 120 ms."],
    a11y: ["aria-current=\"true\" on the current item.", "On phones the menu is a dialog with focus moved to Close."]
  },
  {
    id: "c-seg", name: "Segmented control", what: "Two or three views of the same content. The top bar uses it to switch between Chat and Full page.",
    demo: <Demo probes={[{ label: "Segment", sel: ".seg button", show: ["font", "size", "height", "padding", "radius"] }, { label: "Track", sel: ".seg", show: ["background", "padding", "radius"] }]} note="Left: the view switch from the top bar. Right: the same pattern as a toggle, from the workshop chart."><div className="row" style={{ gap: 24 }}><SegDemo /><ToggleDemo /></div></Demo>,
    specs: [["Track", "--surface-2, 3 px padding, pill"], ["Segment", "2.5 rem high, Body 14 px, 16 px icon"], ["Selected", "--seg-on pill with --e2, semibold"], ["Toggle", "Same track; 1 rem side padding, no icons"]],
    behaviour: ["The selected pill slides to the new segment.", "Switching views runs the shared-axis transition in the direction of the segment."],
    a11y: ["role=\"group\" with an aria-label; segments are buttons with aria-pressed."],
    use: ["Mutually exclusive views"], avoid: ["More than three segments; use tabs"]
  },
  {
    id: "c-tabs", name: "Tabs", what: "Two tab patterns: an index with a detail panel (Career), and steps aligned to a drawing (Double diamond).",
    demo: (
      <Demo pad={false} probes={[{ label: "Index row", sel: ".cr-index button", show: ["height", "padding", "radius"] }, { label: "Year", sel: ".cr-year", show: ["font", "size", "weight"] }]}>
        <div className="ds-pad"><Timeline /></div>
      </Demo>
    ),
    specs: [["Index", "6 px padding, 22 px radius, --ink at 3%"], ["Row", "52 px; year in mono 12 px, name Body 15 px"], ["Pill", "16 px radius, --bg with a ring, slides 350 ms"], ["Panel", "22 px radius, --pad-card, enters 420 ms from the direction of travel"]],
    behaviour: ["Arrow keys move between tabs; Home and End jump to the ends.", "Under 40 rem the index becomes a row of swipeable chips and the selected chip fills with --fill."],
    a11y: ["role=\"tablist\", role=\"tab\" with aria-selected, role=\"tabpanel\" labelled by its tab.", "Only the selected tab is in the tab order (roving tabindex)."]
  },
  {
    id: "c-composer", name: "Composer", what: "Where people ask. It says which written answer Enter will show before they send, so nothing feels like a guess.",
    demo: <Demo tone="bg" probes={[{ label: "Card", sel: ".composer", show: ["padding", "radius"] }, { label: "Input", sel: ".composer textarea", show: ["font", "size", "leading"] }]}><ComposerDemo /></Demo>,
    anatomy: ["Card, 28 px radius, --e2 (--e3 while typing)", "Text field that grows with the question", "Hint line: what Enter will show", "Chip row and the send button"],
    specs: [["Padding", "0.85 rem 0.6 rem 0.6 rem 1.1 rem"], ["Input", "Body 17 px / 1.5, up to 8 rem tall"], ["Hint", "Body 13 px, --ink-2, answer name in semibold --ink"]],
    states: [["Focus", "Border turns --control-line, plus a 2 px --accent outline for keyboard focus"], ["Typing", "Hint updates 250 ms after the last key"], ["No match", "Alert icon and a way to email the question"]],
    behaviour: ["Enter sends, Shift+Enter adds a line.", "The placeholder cycles through real questions every 3.8 s while the field is empty and unfocused."],
    a11y: ["Visually hidden label on the field.", "The hint is an aria-live region linked with aria-describedby."]
  },
  {
    id: "c-search", name: "Search and filters", what: "A search field with filter pills, used by the skills finder. Results highlight the match.",
    demo: <Demo pad={false} probes={[{ label: "Field", sel: ".fd-search input", show: ["font", "size", "weight", "height"] }, { label: "Filter", sel: ".fd-filters button", show: ["height", "padding", "radius"] }]}><Skills /></Demo>,
    specs: [["Field", "60 px tall, Body 17 px medium, 18 px search icon"], ["Focus", "2 px --accent line along the bottom"], ["Filter", "34 px pill, count in mono 11 px"], ["Selected filter", "--fill background, --fill-ink text"], ["Match", "--accent at 26% behind the matched letters"]],
    behaviour: ["Results filter as you type; a clear button appears when there is text.", "No results shows what was searched and a way to reset."],
    a11y: ["Filters are buttons with aria-pressed; the result count is announced."]
  },
  {
    id: "c-field", name: "Form fields", what: "Label above, field below, error under it. Used by the contact form.",
    demo: <Demo probes={[{ label: "Input", sel: ".field input", show: ["font", "size", "height", "padding", "radius"] }, { label: "Label", sel: ".field label", show: ["size", "weight"] }]}><ContactForm /></Demo>,
    specs: [["Label", "Body 14 px semibold"], ["Field", "3 rem minimum, 0.65 rem 0.9 rem padding, 14 px radius, 1 px --control-line, --bg fill"], ["Message", "7.5 rem minimum, resizes vertically"], ["Error", "2 px --danger border and a 13 px --danger message that says how to fix it"]],
    behaviour: ["Checks the fields when the form is sent, not while people type; an error clears as soon as its field changes.", "“Open email draft” opens the visitor’s mail app with the message filled in. Nothing is sent from the page, and the form says so.", "If no mail app opens, a Copy message button appears."],
    a11y: ["Every field has a visible label; errors use aria-invalid and are linked with aria-describedby.", "Focus moves to the first field with an error."]
  },
  {
    id: "c-tags", name: "Tags", what: "Static labels: industries, tools, skills. They describe; they do not act.",
    demo: (
      <Demo probes={[{ label: "Industry tag", sel: ".industries li", show: ["size", "weight", "height", "padding", "radius"] }]}>
        <Industries />
        <ul className="tags" style={{ marginTop: 16 }}><li>Figma</li><li>React</li><li className="hit">Design systems</li><li>Usability testing</li></ul>
      </Demo>
    ),
    specs: [["Industry tag", "38 px, 1 px ring, 16 px icon, Body 14 px medium"], ["Small tag", "0.35 rem 0.75 rem padding, --surface-2, 13 px"], ["Highlighted", "--accent-soft with a 1 px --accent ring, for the tag a question is about"]],
    avoid: ["Making tags clickable; a clickable pill is a chip or a filter"]
  },
  {
    id: "c-list", name: "Lists", what: "Plain rows between hairlines, for facts that are read in order: education, quick facts.",
    demo: <Demo probes={[{ label: "Row", sel: ".edu li", show: ["padding", "gap"] }, { label: "Title", sel: ".edu strong", show: ["size", "weight"] }]}><Education /></Demo>,
    specs: [["Rows", "14 px top and bottom, 1 px --line between and above"], ["Title", "Body 15 px semibold"], ["Detail", "Body 14 px --ink-2"]],
    use: ["Facts with one or two lines each"], avoid: ["Cards for each fact; a list reads faster"]
  },
  {
    id: "c-card", name: "Cards", what: "Surfaces that group related content. A ring, not a border, and radius by size.",
    demo: (
      <Demo tone="bg">
        <div className="duo">
          <div className="card stack"><span className="badge"><Icon name="compass" /></span><h4>Research</h4><p className="muted small">Interviews, task analysis and testing with the people who do the work.</p></div>
          <div className="card stack"><span className="badge"><Icon name="layers" /></span><h4>Systems</h4><p className="muted small">Tokens, components and the documentation that keeps them consistent.</p></div>
        </div>
      </Demo>
    ),
    specs: [["Card", "--surface, --e1 elevation (ring, no border), 22 px radius, 24 px padding"], ["Badge", "48 px, 16 px radius, --e2, 24 px icon"]],
    avoid: ["A card inside a card; use a hairline or spacing instead", "Shadows on cards that do not move"]
  },
  {
    id: "c-shead", name: "Section head", what: "Opens every chapter of the full page: the title, and one line on why the section is there.",
    demo: <Demo><div className="shead" style={{ marginBottom: 0 }}><h2>Experience</h2><p className="slede">Nine roles, from my first internship in 2013 to leading design for AI products today.</p></div></Demo>,
    specs: [["Layout", "Two columns (1 : 1.1), bottom aligned, 40 px gap; one column under 44 rem"], ["Rule", "1 px --line on top, 24 px above the title"], ["Title", "Mono 800, clamp(1.9 rem, 3.8 cqi, 2.75 rem), −0.05 em"], ["Lede", "Body 16 px / 1.55, --ink-2, up to 30 rem, right aligned"], ["Below", "48 px to the content"]],
    behaviour: ["Where the browser supports scroll-driven animation, the hairline draws across and the text rises 14 px as the head enters the screen."]
  },
  {
    id: "c-note", name: "Notes and quotes", what: "Two voices outside the body text: a hand-written margin note, and a pulled quote with an accent bar.",
    demo: (
      <Demo>
        <div className="ds-row-split">
          <span className="note">noise → signal</span>
          <blockquote>A model can sound sure and still be wrong.</blockquote>
        </div>
      </Demo>
    ),
    specs: [["Note", "Newsreader italic 21 px, --ink-2, one line"], ["Quote", "Mono 600, clamp(1.15 rem, 3 cqi, 1.55 rem) / 1.5; 48 × 6 px --accent bar above"]],
    use: ["A note beside a drawing, saying what it means"], avoid: ["Notes that carry information people need"]
  },
  {
    id: "c-status", name: "Status and feedback", what: "Small signals: a badge for the current role, a live dot, the thinking dots, and the toast.",
    demo: (
      <Demo>
        <div className="row" style={{ gap: 24 }}>
          <span className="r-now">Now</span>
          <span className="ds-nowcard"><span className="now-card"><span className="dot" aria-hidden="true" /><span><b>Now</b>Principal UX engineer at OneCounsel</span></span></span>
          <span className="thinking"><span className="dots" aria-hidden="true"><i /><i /><i /></span>Finding the answer</span>
          <p className="toast ds-toast-static">Email copied</p>
        </div>
      </Demo>
    ),
    specs: [["Now badge", "22 px pill, 11 px bold, --accent on --accent-soft"], ["Live dot", "10 px green #1f9d55 with a 2.4 s ring"], ["Thinking", "Three 6 px dots blinking 150 ms apart"], ["Now card", "16 px radius card on the portrait, label in mono 12 px --accent"], ["Toast", "--ink pill with --bg text, 14 px, above the composer, 2.6 s"]],
    a11y: ["The toast itself is hidden from screen readers; the same words go to a polite status region, so nothing is announced twice."]
  },
  {
    id: "c-chat", name: "Conversation", what: "How a question and its answer look in the chat view.",
    demo: (
      <Demo tone="bg">
        <div className="turn" style={{ paddingTop: 0 }}>
          <div className="user"><p>Have you worked in health care?</p></div>
          <div className="bot">
            <div className="who"><img src={IMG.avatar} alt="" /><span className="label">Aman, written answer</span></div>
            <div className="answer"><p>Yes. {PROJECTS[2].name}: {PROJECTS[2].blurb.charAt(0).toLowerCase() + PROJECTS[2].blurb.slice(1)} And {PROJECTS[1].name}: {PROJECTS[1].blurb.charAt(0).toLowerCase() + PROJECTS[1].blurb.slice(1)}</p></div>
          </div>
        </div>
      </Demo>
    ),
    specs: [["Question", "--fill bubble, 22 22 6 22 px radius (the tail points at the sender), up to 85% wide"], ["Answer header", "28 px avatar, 13 px --ink-2 label"], ["Answer", "Pieces 24 px apart, text up to 40 rem wide, staggered in"]],
    a11y: ["Focus moves to each new answer’s heading so screen readers read it.", "Answers are labelled as written answers, not AI."]
  }
];

/* =========================================================
   Modules
   ========================================================= */
function Modules() {
  const M: Doc[] = [
    {
      id: "m-hero", name: "Hero statement", what: "The opening: three short lines in mono, with tinted phrases that lead to the rest of the site, and the dot “a” beside them.",
      demo: <Demo><Hero level={2} /></Demo>,
      anatomy: ["Greeting chip: photo, name, role", "Statement, line 1: the claim (the heading)", "Line 2: the proof", "Line 3 in --ink-2: the invitation", "Dot field with the “noise → signal” note"],
      specs: [["Grid", "1.25 : 0.75, 32 px gap; stacks under 46 rem with the dots on top"], ["Statement", "Mono 500, clamp(1.35 rem, 3 cqi, 2.2 rem) / 1.45, up to 36 ch"]],
      behaviour: ["Tints sweep in after the splash; the dot field settles into the letter.", "Phrases scroll the full page or answer in the chat, depending on the view."]
    },
    {
      id: "m-tile", name: "Work tile", what: "One case study as a card in the project’s own colours, with its product art.",
      demo: <Demo pad={false} probes={[{ label: "Tile", sel: ".tile", show: ["radius", "background", "color"] }, { label: "Open", sel: ".tile-open", show: ["height", "padding", "radius"] }]}><div className="ds-pad"><Tiles only="watchout" /></div></Demo>,
      specs: [["Tile", "32 px radius (26 px on phones), project theme colours, dotted texture fading from the top left"], ["Title", "Mono, clamp(1.5 rem, 4.6 cqi, 2.2 rem)"], ["Open button", "44 px pill in --p-ink with a 32 px arrow disc"], ["Wide tile", "Text and art side by side (0.85 : 1.15), at least 23 rem tall"]],
      states: [["Hover", "With a mouse: lifts 4 px from --e2 to --e3, the window straightens, the arrow turns 45°"], ["Focus", "3 px --accent ring around the whole tile"]],
      a11y: ["The whole tile is clickable through the button’s stretched hit area, so there is one tab stop, named “Open case study: Watch Out”."]
    },
    {
      id: "m-career", name: "Career", what: "Nine roles as an index and a detail panel. Covered under Tabs; the panel holds the role, the organisation, dates, length and what I did.",
      demo: <Demo note="The same component as under Tabs. The Now badge and live dot mark the current role."><p className="muted small">See <a href="#c-tabs">Tabs</a> for the live module.</p></Demo>
    },
    {
      id: "m-journey", name: "Journey", what: "The career as a story: a dark card with a timeline that opens a full-screen, chapter-by-chapter journey.",
      demo: <Demo pad={false}><div className="ds-pad"><JourneyCard /></div></Demo>,
      specs: [["Card", "--fill background with a purple glow, --pad-card"], ["Timeline", "Dotted line that fills with --accent up to the chapter in view; 12 px stops, the current one at 1.55×"], ["Year", "Drawn in dots on a canvas, re-forming for each chapter"]],
      behaviour: ["Clicking a stop opens the full journey at that chapter. The journey snaps one chapter per scroll, wheel notch or swipe.", "Escape or Back closes it and returns focus to the card."]
    },
    {
      id: "m-ai", name: "AI rules panels", what: "Four rules I hold AI features to, each on a gradient panel with the interface that shows it.",
      demo: <Demo pad={false}><div className="ds-pad"><AiShowcase /></div></Demo>,
      specs: [["Panel", "28 px radius, 440 px minimum, gradient plus a soft fold and grain"], ["Rule", "Mono 800 in white, with a 14 px description"], ["Window", "18 px radius, its own light and dark colours so it reads the same on every panel"]],
      behaviour: ["The windows rise in, in order, the first time the panels are seen."],
      a11y: [`White text keeps at least ${Math.min(...Object.values(AI_PANELS).map(v => contrast("#ffffff", v["--g2"]) ?? 0)).toFixed(1)}:1 on the middle stop of every gradient (see Colour).`]
    },
    {
      id: "m-dd", name: "Double diamond", what: "From question to shipped. Thirteen idea threads form the two lenses; a window glides to the step you choose.",
      demo: <Demo pad={false}><ProcessLanes /></Demo>,
      anatomy: ["Title and one-line description", "Four steps aligned to the four quarters of the drawing, each with a progress bar", "Threads, the gliding window and band, AI sparks, Question and Shipped pins", "Legend", "Detail: What I do, and Where AI helps"],
      specs: [["Steps", "Number in mono 11 px --dd-a when selected, name in mono 800, verb in 12 px"], ["Drawing", "1000 × 320 viewBox; cropped to the lenses on cards under 560 px"], ["Detail", "Two 20 px cards; the AI card tinted with --dd-a at 6%"]],
      behaviour: ["Plays each step for 5.2 s once it is in view; hover or focus pauses it; a click ends the tour.", "Clicking a quarter of the drawing picks that step."],
      a11y: ["Steps are a tablist with arrow keys. The drawing is decorative; the words carry the content."]
    },
    {
      id: "m-orbit", name: "AI tools orbit", what: "The AI tools in my workflow, circling my photo, with what each one is for.",
      demo: <Demo pad={false}><AiTools /></Demo>,
      specs: [["Rings", "60% dashed in --accent at 40%, 90% solid at 10% ink"], ["Chips", "34 px, upright while their arm turns"], ["Speed", "Inner ring 34 s, outer 48 s, opposite directions"]],
      behaviour: ["Hovering a chip or its list row lights both and pauses the orbit.", "A Pause button stops it; with reduced motion it starts still."],
      a11y: ["The list is the content; the orbit is aria-hidden decoration."]
    },
    {
      id: "m-finder", name: "Skills finder", what: "Every skill and tool, searchable and filterable. Documented under Search and filters.",
      demo: <Demo note="Live module above, under Search and filters."><p className="muted small">See <a href="#c-search">Search and filters</a>.</p></Demo>
    },
    {
      id: "m-brain", name: "Outside work brain", what: "Six interests as hubs in a dotted brain. Pick one to light up its region.",
      demo: <Demo pad={false}><Hobbies /></Demo>,
      specs: [["Stage", "Up to 60 rem wide, 16 : 10"], ["Chosen hub", "Glow, swelling purple dots, a ripple, and a dark label"], ["Detail", "52 px icon tile, mono title, 15 px text"], ["Buttons", "36 px pills, chosen one filled with --fill"]],
      behaviour: ["Pointing near a hub picks it; dots under the pointer lift a little.", "Pink pulses with short tails travel between hubs."],
      a11y: ["The six buttons are the accessible way in; the canvas is decorative."]
    },
    {
      id: "m-story", name: "Story chart", what: "The workshop demo: the same week of data as raw numbers, then as a story with one bar that matters.",
      demo: <Demo><StoryDemo /></Demo>,
      behaviour: ["The toggle recolours the bars over 500 ms: everything grey, the baseline in --control-line, the one bar that matters in --fill."],
      a11y: ["The toggle is two buttons with aria-pressed; the heading changes to say what the chart now shows."]
    },
    {
      id: "m-contact", name: "Contact", what: "Email address with a copy button on one side, a short form on the other. Documented under Form fields.",
      demo: <Demo note="Live module above, under Form fields."><p className="muted small">See <a href="#c-field">Form fields</a>.</p></Demo>
    },
    {
      id: "m-field", name: "Dot field", what: "The signature: scattered dots in the brand’s purples and pink settle into a lowercase “a”.",
      demo: <Demo><div className="ds-field"><DotField shape="letter" tone="brand" label="Scattered dots gather into a lowercase letter a." /></div></Demo>,
      specs: [["Palette", "Ink, --accent and lavender, with pink at the edge"], ["Motion", "About 1.3 s settle; follows the pointer gently"]],
      a11y: ["role=\"img\" with a description; drawn still under reduced motion."]
    }
  ];
  return (
    <section className="ds-sec" id="modules" aria-labelledby="modules-t">
      <header className="ds-head"><h2 id="modules-t">Modules</h2><p className="note ds-margin" aria-hidden="true">where the components meet</p><p className="ds-lede">The larger pieces of the portfolio, built from the components above. Most respond to clicks here as they do on the site.</p></header>
      {M.map(d => <ComponentDoc key={d.id} d={d} />)}
    </section>
  );
}

/* =========================================================
   Guidelines
   ========================================================= */
function Voice() {
  return (
    <Section id="voice" title="Voice and writing" note="say it like a person" lede="Words are part of the design. They say what something is or does, in my voice, without selling.">
      <Table head={["Rule", "Example"]} rows={[
        ["First person, plain verbs", "“I design the part of AI that people actually touch.”"],
        ["Labels say what happens", "“Open case study”, “Download resume”, “Copy email”. Never “Submit” or “Learn more”."],
        ["Sentence case everywhere", "“Skills and tools”, not “Skills And Tools”; no all-caps labels."],
        ["Specific over impressive", "“Nine roles, from my first internship in 2013” instead of “a decade of experience across industries”."],
        ["Honest about what it is", "“Pre-written answers. Not live chat or AI.”"],
        ["Errors explain and fix", "“No written answer matches yet. Send it and you can email the question to me.”"],
        ["Numbers as digits", "“11 years”, “5.2 s”, “44 px”"]
      ]} />
      <div className="ds-dodont ds-dodont-wide">
        <div className="ds-do"><h4>Write</h4><ul><li><Icon name="check" />“Three products I led from research to release.”</li><li><Icon name="check" />“Open email draft”</li><li><Icon name="check" />“What I do when I’m away from the screen.”</li></ul></div>
        <div className="ds-dont"><h4>Not</h4><ul><li><Icon name="close" />“Passionate about crafting delightful experiences.”</li><li><Icon name="close" />“Let’s go!”</li><li><Icon name="close" />“Unlock the power of AI-driven innovation.”</li></ul></div>
      </div>
    </Section>
  );
}

function Access() {
  return (
    <Section id="a11y" title="Accessibility" note="the floor, not the ceiling" lede="The floor every component meets. Checked by automated contrast, overflow and keyboard tests before each release.">
      <Table head={["Area", "Standard"]} rows={[
        ["Contrast", `Body text 4.5:1 or more in both modes; large text and control borders 3:1. --ink-2 is ${ratio(L["--ink-2"], L["--bg"])} on the light page and ${ratio(D["--ink-2"], D["--bg"])} on the dark one.`],
        ["Focus", "A visible ring on every control: 3 px --accent by default, 2 px --ink on custom controls where purple would clash."],
        ["Targets", "44 px on touch screens; 40 px minimum with a mouse."],
        ["Keyboard", "Skip link first. Tabs and steps move with arrow keys. The menu drawer and the journey take focus when they open, close with Escape, and hand focus back."],
        ["Screen readers", "Real headings in order; icon-only buttons labelled; canvases either described (role=\"img\") or hidden with the same content in text; answers and hints announced through live regions."],
        ["Preferences", "Reduced motion, reduced transparency and increased contrast each have their own styles."],
        ["Sizes", "Every page and module is checked at 320, 390 and 1440 px for overflow, in light and dark."],
        ["Language", "lang=\"en\" on every page, and plain words over jargon."]
      ]} />
    </Section>
  );
}

/* =========================================================
   Next version: the AI orb
   ========================================================= */
function AiOrb() {
  const [state, setState] = useState<OrbState>("thinking");
  const states: [OrbState, string, string, string][] = [
    ["idle", "Ready", "Waiting for you. Nothing is happening on your behalf.", "Drifts: the arms turn once every 40 seconds or so; the core barely breathes"],
    ["listening", "Listening", "Taking in what you type or say.", "The core and the whole galaxy breathe in and out, about once a second; the halo brightens"],
    ["thinking", "Thinking", "Working on an answer or a task.", "Turns six times faster and the arms wind tighter, as if pulling the thought in; the halo warms to pink"],
    ["speaking", "Answering", "Replying, or acting and reporting back.", "The core pulses with each beat and pushes the inner stars outward; the halo pulses with it"]
  ];
  const now = states.find(([k]) => k === state)!;
  return (
    <Section id="ai-orb" title="AI orb" note="the agent, in one glance" lede="A preview for version 2.0. The orb is the face of an AI assistant: a small galaxy inside a glass sphere. It shows what the assistant is doing right now, so people can watch it, wait for it or step in. Pick a state to see it move.">
      <div className="ds-orb-stage">
        <Orb size={260} state={state} />
        <div className="ds-orb-states" role="group" aria-label="Orb state">
          {states.map(([k, name]) => (
            <button key={k} type="button" aria-pressed={k === state} onClick={() => setState(k)}>{name}</button>
          ))}
        </div>
        <p className="ds-orb-status" aria-live="polite"><b>{now[1]}.</b> {now[2]}</p>
      </div>

      <h3 className="ds-h3">Sizes</h3>
      <div className="ds-orb-sizes">
        {([[24, "Inline status", "Beside a line of text, such as ‘Thinking…’"], [40, "Composer", "In the message field while the assistant works"], [72, "Message", "Beside each of the assistant’s answers"], [160, "Empty state", "Alone on a new conversation"]] as const).map(([px, name, use]) => (
          <figure key={px}><Orb size={px} state="idle" label={`AI orb at ${px} pixels`} /><figcaption><b>{name}, {px} px</b><span>{use}</span></figcaption></figure>
        ))}
      </div>

      <h3 className="ds-h3">Anatomy</h3>
      <Table head={["Layer", "What it is"]} rows={[
        ["Space", "A deep violet sphere, the same in light and dark, so the orb always reads as one object"],
        ["Arms", "Three spiral arms of soft stars on a gently tilted disc. Inner stars turn faster than outer ones, as in a real galaxy, and a lens curve carries them out to the glass so the sphere is full"],
        ["Star field and nebulae", "A field of stars that turns slowly in 3D around a leaning axis, nearer stars larger and brighter, and three clouds (violet, aqua, pink) that drift through the whole sphere. Every star twinkles at its own pace"],
        ["Core", "A warm white centre. It is where the assistant’s activity shows: it breathes, brightens and pulses"],
        ["Glass", "A highlight up and to the left, a darker rim and a thin light edge, so the circle reads as a sphere"],
        ["Halo", "A soft glow outside the circle that follows the state: brighter while listening, pink while thinking, pulsing while answering"]
      ]} />

      <h3 className="ds-h3">States</h3>
      <Table head={["State", "What it tells people", "How it moves"]} rows={states.map(([, name, what, how]) => [name, what, how])} />

      <h3 className="ds-h3">Rules for the orb</h3>
      <Table head={["Do", "Because"]} rows={[
        ["Use the orb only for the assistant, and only to show its state", "If it decorates, people stop reading it as a signal"],
        ["Always pair it with words: ‘Thinking…’, ‘Answering’", "Motion alone cannot carry meaning; screen readers hear the label, everyone else reads the line"],
        ["Show one orb per screen, at the size that fits the place", "Two orbs suggest two assistants"],
        ["Ease between states, never jump", "A sudden change reads as an error. Every value eases out toward the new state over about half a second, at the same speed on any screen, and a new state can interrupt the old one mid-way"],
        ["Keep the sphere a perfect circle and the space dark in both themes", "It is an object with its own light, not a surface that follows the page"],
        ["With reduced motion, show a still galaxy and let the words carry the state", "The orb stays recognisable without moving"]
      ]} />
    </Section>
  );
}

function Changelog() {
  return (
    <Section id="changelog" title="Changelog">
      <Table head={["Version", "Changes"]} rows={[
        ["2.0, December 2026", "A full component library: 43 base components, 15 AI blocks, six charts, two answer cards and the AI chat template, all built on Neev tokens and checked for keyboard and screen reader use."],
        ["2.0 preview, December 2026", "The AI orb: a galaxy in a glass sphere that shows what the assistant is doing, with idle, listening, thinking and answering states. Elevation steps and the Neev name."],
        ["1.0, December 2026", "First published version: Microsoft Design colour palette, Geist Mono headings, the hero statement with inline links, the threads double diamond, the larger brain, and the Outside work section."]
      ]} />
    </Section>
  );
}

/* =========================================================
   Colour, at a glance: the palette in the proportions the site uses it
   ========================================================= */
function PaletteStrip() {
  const parts: [string, number][] = [["--bg", 30], ["--surface", 19], ["--surface-2", 11], ["--side-bg", 7], ["--line", 3], ["--ink-2", 9], ["--ink", 12], ["--accent", 7], ["--accent-soft", 2]];
  const strip = (v: Record<string, string>, label: string) => (
    <div className="ds-strip" aria-label={`${label} palette`} role="img">
      {parts.map(([k, w]) => (
        <span key={k} style={{ flexGrow: w, background: v[k] }} title={`${k} ${v[k]}`}>
          {w >= 5 && <i style={{ color: k === "--ink" || k === "--ink-2" || k === "--accent" ? v["--bg"] : v["--ink"] }}>{k.replace("--", "")}</i>}
        </span>
      ))}
    </div>
  );
  return (
    <figure className="ds-strips">
      {strip(L, "Light")}
      {strip(D, "Dark")}
      <figcaption>Widths follow how much of the screen each colour covers on a typical page. Mostly page and surface, a little ink, a sliver of purple.</figcaption>
    </figure>
  );
}

/* =========================================================
   Light and dark
   ========================================================= */
export function ThemeSwitch() {
  const { theme } = useTheme();
  const opts: [Theme, string, string][] = [["system", "auto", "Device"], ["light", "sun", "Light"], ["dark", "moon", "Dark"]];
  return (
    <div className="toggle ds-theme-switch" role="group" aria-label="Theme">
      {opts.map(([t, ic, label]) => (
        <button key={t} type="button" aria-pressed={theme === t} onClick={() => applyTheme(t)}><Icon name={ic} />{label}</button>
      ))}
    </div>
  );
}

function ThemePreview({ mode }: { mode: "light" | "dark" }) {
  return (
    <div className="ds-preview" data-theme={mode}>
      <p className="ds-preview-tag">{mode === "light" ? "Light" : "Dark"}</p>
      <div className="ds-preview-top">
        <p className="hi"><img src={IMG.avatar} alt="" /><span><b>Namaste, I’m Aman</b><span>Product designer for AI</span></span></p>
        <div className="ds-preview-field"><DotField shape="letter" tone="brand" /></div>
      </div>
      <div className="hero in" style={{ display: "block", padding: 0 }}>
        <p className="statement" style={{ fontSize: "1.25rem", maxWidth: "none" }}>I <a href="#themes" className="hl hl-lav">build the system</a> and <a href="#themes" className="hl hl-pink">ship the product</a>.</p>
      </div>
      <div className="row">
        <button type="button" className="btn primary"><Icon name="work" />See the work</button>
        <button type="button" className="btn"><Icon name="mail" />Write to me</button>
      </div>
      <div className="row">
        <span className="r-now">Now</span>
        <button type="button" className="chip"><Icon name="sliders" />Skills and tools</button>
        <button type="button" className="chip"><Icon name="coffee" />Outside work</button>
      </div>
      <div className="card ds-preview-card">
        <span className="badge"><Icon name="layers" /></span>
        <div><h4>Design systems</h4><p className="muted small">Tokens, components and the docs that keep them honest.</p></div>
      </div>
    </div>
  );
}

function Themes() {
  return (
    <Section id="themes" title="Light and dark" note="dark is designed, not inverted" lede="The site follows the device until someone picks a theme with the sun or moon button in the top bar. The choice is remembered in that browser. Both previews below are live and use the same components.">
      <div className="ds-pair">
        <ThemePreview mode="light" />
        <ThemePreview mode="dark" />
      </div>
      <h3 className="ds-h3">The switch</h3>
      <div className="ds-switches">
        <div><ThemeButton className="icon-btn theme-btn ds-theme-btn" /><p>In the portfolio’s top bar. One press flips the theme; the icon shows where it will take you.</p></div>
        <div><ThemeSwitch /><p>Here and in the docs: three choices, including going back to the device setting.</p></div>
      </div>
      <h3 className="ds-h3">How the dark palette is chosen</h3>
      <Table rows={[
        ["Surfaces rise lighter", `Page ${D["--bg"]}, cards ${D["--surface"]}, tracks ${D["--surface-2"]}. In the dark, closer means lighter, the way light falls.`],
        ["Ink is never pure white", `Text is ${D["--ink"]} (${ratio(D["--ink"], D["--bg"])}); secondary text ${D["--ink-2"]} (${ratio(D["--ink-2"], D["--bg"])}). Pure white on near-black vibrates.`],
        ["Purple becomes lavender", `${L["--accent"]} would sink into the dark page, so the accent lifts to ${D["--accent"]} (${ratio(D["--accent"], D["--bg"])}).`],
        ["Tints deepen, they don’t glow", "Highlight tints and notes drop to dark, low-saturation versions so the text on them stays the brightest thing."],
        ["Shadows get heavier", "On a dark page a soft shadow disappears, so every elevation step is darker and adds a faint light ring and top edge."],
        ["Pictures get an edge", "Screenshots carry a 1 px outline at 10% white so white product screens don’t glare out of the page."],
        ["Project colours stay", "Case study themes are already dark brand colours and read the same in both."]
      ]} />
      <h3 className="ds-h3">How it works</h3>
      <Table rows={[
        ["One attribute", "The choice is data-theme=\"light\" or \"dark\" on <html>; no attribute means follow the device."],
        ["Written once", "Dark rules are written once, inside @media (prefers-color-scheme: dark). The build copies each one so it also answers to data-theme, and to a dark area inside a light page, which is how the previews above work."],
        ["No flash", "A two-line script in the page head applies the saved choice before anything is drawn."],
        ["Everything follows", "Canvases (the dot mark, the brain, the journey years) redraw in the new palette, and the browser’s own toolbar colour changes too."],
        ["A quiet change", "The window cross-fades, out in 280 ms and in over 360 ms. With reduced motion it switches at once."]
      ]} />
    </Section>
  );
}
