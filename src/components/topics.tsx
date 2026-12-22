/* =========================================================
   The written answers, the suggestion chips and how typed
   questions are matched to an answer.
   ========================================================= */
import type { ReactNode } from "react";
import { CONFIG, FACTS, ORGS, PROJECTS, ROLES, SKILLS } from "../data/content";
import { orgsIn, toolByName } from "../lib/answer";
import { Icon } from "../lib/icons";
import type { TopicOpts } from "../state";
import {
  About, AiTools, ContactForm, Education, Hobbies, Industries, Shaped, Skills, Tiles, Timeline, WhatIDo, Workshop
} from "./blocks";
import { JourneyCard } from "./journey";
import { AskBtn, ContactBtn, ResumeBtn } from "./ui";

type Ctx = { opts?: TopicOpts; userText: string };
export type Topic = { q: string; next: string[]; render: (ctx: Ctx) => ReactNode };

export const TOPICS: Record<string, Topic> = {
  hello: { q: "Namaste!", next: ["about", "work", "contact"],
    render: () => <><h2>Namaste</h2><p>Good to have you here. Ask me about my work, my career or the data storytelling workshop.</p></> },
  hobbies: { q: "What do you do outside work?", next: ["about", "shaped", "contact"],
    render: () => <><h2>Outside work</h2><p>Coffee, travel, the gym, running, hiking and road trips. Point at the brain to see what each one does for me.</p><Hobbies /></> },
  about: { q: "Tell me about yourself", next: ["whatido", "hobbies", "work"],
    render: () => <><h2>Principal UX engineer, designing AI products</h2><About /></> },
  whatido: { q: "What do you do?", next: ["work", "approach", "skills"],
    render: () => <><h2>Three things, end to end</h2><p>I decide what to build with the team, design it with users, and help ship it. Today most of that work is on AI features.</p><WhatIDo /></> },
  work: { q: "Show me your work", next: ["watchout", "qclear", "tmlite", "cinkal", "neev"],
    render: () => <><h2>Security, health care and consumer apps</h2><Tiles /></> },
  watchout: { q: "Tell me about Watch Out", next: ["qclear", "work", "contact"],
    render: () => <><h2>Watch Out, a cybersecurity portal</h2><Tiles only="watchout" /></> },
  qclear: { q: "Tell me about Q-Clear", next: ["watchout", "work", "contact"],
    render: () => <><h2>Q-Clear, a personal health passport</h2><Tiles only="qclear" /></> },
  tmlite: { q: "Tell me about TM-Lite", next: ["cinkal", "watchout", "work"],
    render: () => <><h2>TM-Lite, an organ transplant system</h2><Tiles only="tmlite" /></> },
  cinkal: { q: "Tell me about Cinkal", next: ["neev", "watchout", "work"],
    render: () => <><h2>Cinkal, video wishes from stars</h2><Tiles only="cinkal" /></> },
  neev: { q: "Tell me about Neev", next: ["watchout", "skills", "contact"],
    render: () => <><h2>Neev, my design system</h2><Tiles only="neev" /></> },
  role: { q: "", next: ["experience", "work", "contact"],
    render: ({ opts }) => <RoleAnswer org={opts?.key ?? ""} /> },
  industry: { q: "", next: ["work", "experience", "contact"],
    render: ({ opts }) => <IndustryAnswer industry={opts?.key ?? ""} /> },
  tool: { q: "", next: ["skills", "work", "experience"],
    render: ({ opts }) => <ToolAnswer name={opts?.key ?? ""} /> },
  years: { q: "How much experience do you have?", next: ["experience", "work", "lead"],
    render: () => <><h2>Over a decade of product design</h2>
      <p>My first design job started in {FACTS.firstJob}. Since then I’ve worked on {FACTS.projects}, across {ROLES.length} companies, from UI developer to principal UX engineer.</p>
      <ul className="facts">
        <li><strong>11+ years</strong><span className="small muted">designing and building products</span></li>
        <li><strong>{ROLES.length} companies</strong><span className="small muted">from start-ups to enterprise security</span></li>
        <li><strong>300+ projects</strong><span className="small muted">on web and mobile</span></li>
      </ul>
      <div className="row"><AskBtn id="experience" text="Show every role" icon="path" primary /></div></> },
  lead: { q: "Have you led design teams?", next: ["approach", "experience", "why"],
    render: () => <><h2>Yes, since 2016</h2>
      <p>I’ve led design since 2016, and I still design and build myself.</p>
      <ul className="facts">{FACTS.teams.map(([org, what]) => { const r = ROLES.find(x => x[1] === org); return (
        <li key={org}><strong>{org}</strong><span className="small muted">Led {what}{r ? `, ${r[2]}` : ""}</span></li>); })}</ul>
      <p>I hire and mentor designers, run design reviews, and build design systems so the team can ship faster.</p>
      <div className="row"><AskBtn id="approach" text="How I lead" icon="target" /></div></> },
  experience: { q: "Walk me through your experience", next: ["years", "lead", "education", "resume"],
    render: () => <><h2>From UI developer to principal UX engineer</h2><JourneyCard /><Timeline /></> },
  education: { q: "Where did you study?", next: ["experience", "skills"],
    render: () => <><h2>Education and certificates</h2><Education /></> },
  skills: { q: "What are your skills and tools?", next: ["work", "experience", "workshop"],
    render: () => <><h2>Skills and tools</h2><AiTools /><Skills /></> },
  workshop: { q: "Tell me about your workshop", next: ["contact", "about", "work"],
    render: () => <><h2>Data storytelling workshop</h2><Workshop /></> },
  why: { q: "Why should we consider you?", next: ["shaped", "experience", "contact"],
    render: () => <><h2>Why consider me?</h2><p>I’ve designed products for over a decade, from my first UI developer job in 2013 to leading design teams and now AI products at OneCounsel.</p>
      <p>I can design a flow, build the component and sit with engineers until it ships. I also mentor designers, run workshops and build design systems so teams ship faster.</p>
      <h3>Industries I’ve designed for</h3><Industries /><div className="row"><AskBtn id="work" text="See the work" icon="work" primary /></div></> },
  shaped: { q: "What shaped you?", next: ["why", "work", "contact"],
    render: () => <><h2>What shaped how I work</h2><Shaped /></> },
  approach: { q: "How do you approach design?", next: ["work", "workshop", "skills"],
    render: () => <><h2>How I think about design</h2><div className="trio">
      <div className="y"><span className="badge"><Icon name="users" /></span><h3>Stay hands-on</h3><p className="small">I hire and mentor designers and stay hands-on, from the roadmap to the shipped component.</p></div>
      <div className="l"><span className="badge"><Icon name="chart" /></span><h3>Design for decisions</h3><p className="small">Dense screens and AI output should both answer one question: what should I do next?</p></div>
      <div className="s"><span className="badge"><Icon name="target" /></span><h3>Find the real problem</h3><p className="small">Talk to users and the business first, name the one problem worth solving, then test the answer with the people who will use it.</p></div></div></> },
  contact: { q: "How can I reach you?", next: ["resume", "work"],
    render: ({ opts }) => <><h2>Send me a message</h2><ContactForm subject={opts?.subject} message={opts?.message} /></> },
  resume: { q: "Can I get your resume?", next: ["experience", "contact"],
    render: () => <><h2>Resume</h2><p>The PDF has the full history. For the short version, ask about my experience.</p><div className="row"><ResumeBtn primary /><AskBtn id="experience" text="Show experience" icon="path" /></div></> },
  social: { q: "Where else can I find you?", next: ["contact", "work"],
    render: () => <><h2>Elsewhere</h2><div className="row">{CONFIG.links.map(([n, u, i]) => <a key={n} className="btn" href={u} target="_blank" rel="noopener"><Icon name={i} />{n}</a>)}</div></> },
  bot: { q: "Are you an AI?", next: ["contact", "work"],
    render: () => <><h2>No, and not a person either</h2><p>These are answers written from my portfolio, matched to the words you type. Nothing you type leaves this page. To reach me, send an email.</p><div className="row"><ContactBtn subject="Hello from your portfolio" text="Write to Aman" primary /></div></> },
  direct: { q: "", next: ["experience", "resume", "work"],
    render: () => <><h2>Best asked directly</h2><p>Availability, pay and notice period aren’t part of this portfolio.</p><div className="row"><ContactBtn subject="Opportunity for you" text="Write to Aman" primary /></div></> },
  location: { q: "Where are you based?", next: ["experience", "contact"],
    render: () => <><h2>India</h2><p>I’ve worked from Hyderabad, Delhi and Chandigarh, and remotely with teams in other countries. I’m now Principal UX engineer at OneCounsel Inc.</p></> },
  thanks: { q: "Thank you", next: ["contact", "work", "resume"],
    render: () => <><h2>Thank you for visiting</h2><p>If something here is useful for your team, I’d like to hear from you.</p><div className="row"><ContactBtn subject="Hello from your portfolio" text="Write to Aman" primary /></div></> },
  unknown: { q: "", next: ["about", "work", "experience", "skills", "workshop", "contact"],
    render: ({ userText }) => <><h2>I don’t have that one yet</h2><p>Try a company I worked for, a project like Watch Out, a tool like Figma or an industry like health care. Or send the question to me.</p><div className="row"><ContactBtn subject="A question from your portfolio" text="Email this question" message={userText} primary /></div></> }
};

/* ---------- Answers built from the data ---------- */
const caseName = (id: string) => PROJECTS.find(p => p.id === id)?.name ?? "";

function RoleAnswer({ org }: { org: string }) {
  const r = ROLES.find(x => x[1] === org);
  const o = ORGS.find(x => x[0] === org);
  if (!r) return <><h2>I don’t have that role written up</h2><div className="row"><AskBtn id="experience" text="Show every role" icon="path" primary /></div></>;
  const [role, name, when, where, text] = r;
  const current = r === ROLES[0];
  return <>
    <h2>{role} at {name.replace(" (freelance)", "")}</h2>
    <p className="small muted">{[current ? "My current role" : "", when, where, name.includes("freelance") ? "Freelance" : ""].filter(Boolean).join(", ")}</p>
    <p>{text}</p>
    {o && o[2].length > 0 && <ul className="tags">{o[2].map(t => <li key={t}>{t}</li>)}</ul>}
    {o?.[3] ? <><h3>The case study from this role</h3><Tiles only={o[3]} /></> : null}
    <div className="row"><AskBtn id="experience" text="Show every role" icon="path" primary={!o?.[3]} /></div>
  </>;
}

function IndustryAnswer({ industry }: { industry: string }) {
  const orgs = orgsIn(industry);
  const cases = [...new Set(orgs.map(o => o[3]).filter(Boolean))];
  if (!orgs.length) return <><h2>Not yet in {industry.toLowerCase()}</h2><p>These are the industries I’ve designed for.</p><Industries /></>;
  return <>
    <h2>Yes, {industry === "FinTech" || industry === "AdTech" ? industry : industry.toLowerCase()}</h2>
    <p>{orgs.length === 1 ? "One role" : `${orgs.length} roles`} in this space:</p>
    <ul className="facts">{orgs.map(([org]) => { const r = ROLES.find(x => x[1] === org)!; return (
      <li key={org}><strong>{org.replace(" (freelance)", "")}</strong><span className="small muted">{r[0]}, {r[2]}. {r[4]}</span></li>); })}</ul>
    {cases.length > 0 && <><h3>{cases.length === 1 ? `Case study: ${caseName(cases[0])}` : "Case studies"}</h3>{cases.map(c => <Tiles key={c} only={c} />)}</>}
  </>;
}

function ToolAnswer({ name }: { name: string }) {
  if (name.startsWith("?")) {
    const thing = name.slice(1);
    return <><h2>{thing.charAt(0).toUpperCase() + thing.slice(1)} isn’t in my portfolio</h2>
      <p>I may still have used it, so ask me directly. These are the skills and tools I list.</p><Skills />
      <div className="row"><ContactBtn subject={`A question about ${thing}`} text="Ask me about it" message={`Do you have experience with ${thing}?`} primary /></div></>;
  }
  const t = toolByName(name);
  const group = SKILLS.find(([, g]) => g === t?.group);
  return <>
    <h2>Yes, {name}</h2>
    <p>{t?.group === "Tools" ? `${name} is one of the tools I use every week.` : t?.group === "AI tools" ? `${name} is one of the AI tools in my daily workflow.` : `${name} is part of my ${t?.group.toLowerCase()} work.`}</p>
    {group && <div className="kit"><div className="card"><h3><span className="badge"><Icon name={group[0]} /></span>{group[1]}</h3><ul className="tags">{group[2].map(x => <li key={x} className={x === name ? "hit" : undefined}>{x}</li>)}</ul></div></div>}
    <div className="row"><AskBtn id="skills" text="All skills and tools" icon="sliders" /><AskBtn id="work" text="See it in the work" icon="work" /></div>
  </>;
}

export const CHIP: Record<string, [string, string]> = {
  about: ["user", "About you"], whatido: ["compass", "What you do"], work: ["work", "Selected work"], watchout: ["shield", "Watch Out"], qclear: ["qr", "Q-Clear"],
  experience: ["path", "Experience"], education: ["cap", "Education"], skills: ["sliders", "Skills and tools"], workshop: ["board", "Workshop"],
  tmlite: ["pulse", "TM-Lite"], cinkal: ["play", "Cinkal"], neev: ["layers", "Neev"], hobbies: ["coffee", "Outside work"], lead: ["users", "Leading teams"], years: ["clock", "Years of experience"], location: ["pin", "Where you’re based"], social: ["link", "Profiles"],
  why: ["check", "Why you?"], shaped: ["flag", "What shaped you?"], approach: ["target", "Your approach"], contact: ["mail", "Contact"], resume: ["download", "Resume"]
};

export const START_CHIPS = ["work", "experience", "skills", "workshop", "contact"];

/* Typed questions are matched in lib/answer.ts, from the data in content.ts. */
export { matchQuestion } from "../lib/answer";

/* Topics that map onto a menu item. */
export const NAV_OF: Record<string, string> = {
  watchout: "work", qclear: "work", tmlite: "work", cinkal: "work", neev: "work", education: "experience", role: "experience", industry: "experience", years: "experience", tool: "skills", lead: "about", why: "about", shaped: "about", approach: "about", whatido: "about"
};
