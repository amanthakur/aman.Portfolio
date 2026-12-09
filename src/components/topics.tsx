/* =========================================================
   The written answers, the suggestion chips and how typed
   questions are matched to an answer.
   ========================================================= */
import type { ReactNode } from "react";
import { CONFIG } from "../data/content";
import { Icon } from "../lib/icons";
import type { TopicOpts } from "../state";
import {
  About, ContactForm, Education, Industries, Shaped, Skills, Stairs, Tiles, Timeline, WhatIDo, Workshop
} from "./blocks";
import { JourneyCard } from "./journey";
import { AskBtn, ContactBtn, ResumeBtn } from "./ui";

type Ctx = { opts?: TopicOpts; userText: string };
export type Topic = { q: string; next: string[]; render: (ctx: Ctx) => ReactNode };

export const TOPICS: Record<string, Topic> = {
  hello: { q: "Namaste!", next: ["about", "work", "contact"],
    render: () => <><h2>Namaste</h2><p>Good to have you here. Ask me about my work, my career or the data storytelling workshop.</p></> },
  about: { q: "Tell me about yourself", next: ["whatido", "why", "work"],
    render: () => <><h2>AI-native product designer</h2><About /><Shaped /></> },
  whatido: { q: "What do you do?", next: ["work", "approach", "skills"],
    render: () => <><h2>Three things, end to end</h2><p>I decide what to build with the team, design it with users, and help ship it. Today most of that work is on AI features.</p><WhatIDo /></> },
  work: { q: "Show me your work", next: ["experience", "whatido", "contact"],
    render: () => <><h2>Security and health care products</h2><Tiles /></> },
  watchout: { q: "Tell me about Watch Out", next: ["qclear", "work", "contact"],
    render: () => <><h2>Watch Out, a cybersecurity portal</h2><Tiles only="watchout" /></> },
  qclear: { q: "Tell me about Q-Clear", next: ["watchout", "work", "contact"],
    render: () => <><h2>Q-Clear, a personal health passport</h2><Tiles only="qclear" /></> },
  tmlite: { q: "Tell me about TM-Lite", next: ["watchout", "qclear", "work"],
    render: () => <><h2>TM-Lite, an organ transplant system</h2><Tiles only="tmlite" /></> },
  experience: { q: "Walk me through your experience", next: ["education", "why", "resume"],
    render: () => <><h2>From UI developer to principal UX engineer</h2><JourneyCard /><Stairs /><Timeline /><div className="row"><ResumeBtn primary /></div></> },
  education: { q: "Where did you study?", next: ["experience", "skills"],
    render: () => <><h2>Education and certificates</h2><Education /></> },
  skills: { q: "What are your skills and tools?", next: ["work", "experience", "workshop"],
    render: () => <><h2>Skills and tools</h2><Skills /></> },
  workshop: { q: "Tell me about your workshop", next: ["contact", "about", "work"],
    render: () => <><h2>Data storytelling workshop</h2><Workshop /></> },
  why: { q: "Why should we consider you?", next: ["shaped", "experience", "contact"],
    render: () => <><h2>Why consider me?</h2><p>I’ve designed products for over a decade, from my first UI developer job in 2013 to leading design teams and now AI-native products at OneCounsel.</p>
      <p>I can design a flow, build the component and sit with engineers until it ships. I also mentor designers, run workshops and build design systems so teams ship faster.</p>
      <h3>Industries I’ve designed for</h3><Industries /><div className="row"><ResumeBtn primary /><AskBtn id="work" text="See the work" icon="work" /></div></> },
  shaped: { q: "What shaped you?", next: ["why", "work", "contact"],
    render: () => <><h2>Two defining experiences</h2><Shaped /></> },
  approach: { q: "How do you approach design?", next: ["work", "workshop", "skills"],
    render: () => <><h2>How I think about design</h2><div className="trio">
      <div className="y"><span className="badge"><Icon name="users" /></span><h3>Lead from the work</h3><p className="small">I hire and mentor designers and stay hands-on, from the roadmap to the shipped component.</p></div>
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
    render: ({ userText }) => <><h2>I don’t have that one yet</h2><p>I can answer about my work, career, skills and workshop. Pick a suggestion below, or send your question to me.</p><div className="row"><ContactBtn subject="A question from your portfolio" text="Email this question" message={userText} primary /></div></> }
};

export const CHIP: Record<string, [string, string]> = {
  about: ["user", "About you"], whatido: ["compass", "What you do"], work: ["work", "Selected work"], watchout: ["shield", "Watch Out"], qclear: ["qr", "Q-Clear"],
  experience: ["path", "Experience"], education: ["cap", "Education"], skills: ["sliders", "Skills and tools"], workshop: ["board", "Workshop"],
  why: ["check", "Why you?"], shaped: ["flag", "What shaped you?"], approach: ["target", "Your approach"], contact: ["mail", "Contact"], resume: ["download", "Resume"]
};

export const START_CHIPS = ["work", "experience", "skills", "workshop", "contact"];

/* First match wins, so specific topics come first. */
const INTENTS: [string, RegExp][] = [
  ["watchout", /watch(\s*-?out)?\b|cyber|security|\bsoc\b|threat/],
  ["qclear", /q[\s-]?clear|covid|passport|\bqr\b/],
  ["tmlite", /tm[\s-]?lite|transplant|\borgans?\b/],
  ["bot", /\b(are you|is this)\b.*\b(ai|bot|human|real|person)\b|chat ?bot|chatgpt/],
  ["direct", /salary|\bctc\b|\brate\b|notice period|available|availability|relocat|compensation/],
  ["location", /where (are|do) you (based|live|located)|location|which city|hyderabad/],
  ["thanks", /^(thanks|thank you|great|awesome|bye|goodbye)\b/],
  ["workshop", /workshop|training|storytell|teach|speak/],
  ["resume", /resume|résumé|\bcv\b|download|\bpdf\b/],
  ["social", /linked ?in|github|behance|medium|social|blog|article|find you|elsewhere|profiles?\b/],
  ["contact", /contact|reach|e-?mail|\bmail\b|hire|hiring|ping|message|connect|get in touch/],
  ["why", /why (should|consider|you|hire)|strength|stand out/],
  ["shaped", /shaped|inspir|motivat|values/],
  ["education", /educat|study|studied|degree|college|universit|certif/],
  ["skills", /skill|tool|figma|react|html|css|javascript|\bcode\b|stack|weapon/],
  ["experience", /experience|career|job|company|companies|role|history|journey|where.*work(ed)?|castellum|goldcube|years|organi[sz]ation|employer|worked (at|for|with)/],
  ["approach", /approach|process|method|leadership|lead|information design|strategy|how do you/],
  ["whatido", /what.*(you do|i do)|services|offer|ux|research|prototype/],
  ["work", /work|project|case|portfolio|design/],
  ["about", /about|who|yourself|\baman\b|background|introduce/],
  ["hello", /^(hi+|hey+|hello|namaste|namaskar|yo|good (morning|afternoon|evening))\b/]
];

export const matchTopic = (text: string) => (INTENTS.find(([, re]) => re.test(text.toLowerCase().trim())) ?? ["unknown"])[0];

/* Topics that map onto a menu item. */
export const NAV_OF: Record<string, string> = {
  watchout: "work", qclear: "work", tmlite: "work", education: "experience", why: "about", shaped: "about", approach: "about", whatido: "about"
};
