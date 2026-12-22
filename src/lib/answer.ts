/* =========================================================
   Turns a typed question into a written answer.
   Names of employers, projects, tools and industries come from
   data/content.ts, so the chat knows whatever the portfolio says.
   First match wins: the most specific checks come first.
   ========================================================= */
import { ORGS, ROLES, SKILLS, TOOLS } from "../data/content";

export type Match = { id: string; key?: string; label: string };

/* ---------- Text clean-up ---------- */
export const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "").replace(/&/g, " and ").replace(/[^a-z0-9+#.\s-]/g, " ")
    .replace(/(\w)[.-](?=\s|$)/g, "$1").replace(/\s+/g, " ").trim();

const has = (text: string, phrase: string) =>
  new RegExp(`(^|[^a-z0-9])${phrase.replace(/[.+#]/g, "\\$&").replace(/[\s-]+/g, "[\\s-]?")}($|[^a-z0-9])`).test(text);

/* Words worth fixing when mistyped. Anything else is left alone. */
const VOCAB = [
  "experience", "education", "resume", "portfolio", "skills", "tools", "figma", "workshop", "contact", "projects", "project",
  "cybersecurity", "security", "healthcare", "health", "fintech", "finance", "banking", "transplant", "design", "designer",
  "react", "javascript", "salary", "certificate", "certificates", "linkedin", "university", "internship", "college",
  "career", "companies", "company", "process", "approach", "leadership", "manager", "mentor", "research", "usability",
  "prototype", "prototyping", "accessibility", "illustrator", "photoshop", "notion", "behance", "medium", "github",
  "dribbble", "castellum", "goldcube", "acrannolife", "onecounsel", "dimensions", "dispatch", "network", "ayushmaan",
  "available", "availability", "storytelling", "industries", "industry", "marketplace", "advertising", "logistics",
  "strengths", "yourself", "background", "location", "education", "degree", "studied", "artificial", "intelligence",
  "systems", "system", "currently", "freelance", "journey", "history", "teams", "worked", "working", "hello", "thanks"
];

function dist(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++)
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length];
}

/* Real words that sit one letter away from a vocabulary word. */
const KEEP = ["reach", "studies", "study", "teach", "contract", "contracts", "designs", "wealth", "reacts", "worker", "network", "systemic", "projected", "medical", "stories", "careers", "companys"];

const fixTypos = (text: string) => text.split(" ").map(w => {
  if (w.length < 6 || VOCAB.includes(w) || KEEP.includes(w) || /\d/.test(w)) return w;
  const max = w.length >= 9 ? 2 : 1;
  let best = w, bestD = max + 1;
  for (const v of VOCAB) { const d = dist(w, v, max); if (d < bestD) { best = v; bestD = d; } }
  return bestD <= max ? best : w;
}).join(" ");

/* ---------- What the portfolio knows ---------- */

/* Tools and skills, with the names people actually type. */
const TOOL_ALIASES: Record<string, string[]> = {
  "React": ["react", "reactjs", "react js"], "JavaScript": ["javascript", "js"], "HTML5": ["html", "html5"], "CSS3": ["css", "css3"],
  "VS Code": ["vs code", "vscode", "visual studio code"], "Adobe XD": ["adobe xd", "xd"], "Figma AI": ["figma ai"],
  "Photoshop": ["photoshop"], "Illustrator": ["illustrator"], "After Effects": ["after effects"], "GitHub": ["github", "git"],
  "Claude": ["claude", "claude code", "anthropic"], "Codex": ["codex", "openai codex"], "Cursor": ["cursor", "cursor ai", "cursor editor"], "Grok": ["grok", "xai"],
  "Design systems": ["design system", "design systems", "component library", "component libraries"], "Design tokens": ["design tokens", "tokens"],
  "Usability testing": ["usability testing", "usability test", "usability tests", "user testing"], "User interviews": ["user interviews", "interviews"],
  "Prototyping": ["prototyping", "prototype", "prototypes"], "Wireframing": ["wireframing", "wireframe", "wireframes"],
  "Information architecture": ["information architecture", "ia"], "Gamification": ["gamification"], "Affinity mapping": ["affinity mapping", "affinity map"]
};
type Tool = { name: string; group: string; names: string[] };
const TOOL_LIST: Tool[] = (() => {
  const out: Tool[] = [];
  const add = (name: string, group: string) => {
    if (out.some(t => t.name.toLowerCase() === name.toLowerCase())) return;
    out.push({ name, group, names: TOOL_ALIASES[name] ?? [norm(name)] });
  };
  for (const [, group, items] of SKILLS) for (const name of items) add(name, group);
  for (const [, name] of TOOLS) add(name, "Tools");
  return out.sort((a, b) => Math.max(...b.names.map(n => n.length)) - Math.max(...a.names.map(n => n.length)));
})();
export const toolByName = (name: string) => TOOL_LIST.find(t => t.name === name);

/* Industries people ask about, and the words they use. Each matches the industries listed in ORGS. */
const INDUSTRY_WORDS: [string, string[]][] = [
  ["Cybersecurity", ["cybersecurity", "cyber security", "cyber", "infosec", "security"]],
  ["Health care", ["health care", "healthcare", "health", "medical", "hospital", "hospitals", "clinical", "doctors", "patients", "pharma", "genomics", "medtech", "healthtech"]],
  ["FinTech", ["fintech", "finance", "financial", "payments", "payment"]],
  ["Banking", ["banking", "bank", "banks"]],
  ["AdTech", ["adtech", "advertising", "ads", "media buying", "marketing tech"]],
  ["Marketplaces", ["marketplace", "marketplaces", "ecommerce", "e-commerce", "e commerce", "retail", "deals"]],
  ["Supply chain", ["supply chain", "logistics", "dispatch", "shipping"]],
  ["Transportation", ["transportation", "transport", "trucking"]],
  ["Legal software", ["legal", "legaltech", "legal tech", "law"]]
];
export const orgsIn = (industry: string) => ORGS.filter(o => (o[2] as readonly string[]).includes(industry));

/* ---------- Fixed topics, in order ---------- */
const INTENTS: [string, RegExp, string?][] = [
  ["resume", /resume|\bcv\b|curriculum|\bpdf\b|download/],
  ["social", /linked ?in|behance|dribbble|medium|social|blog|articles?|find you|elsewhere|profiles?\b|\bgithub (profile|link|account)|your github/],
  ["why", /why (should|would|consider|you|hire|choose)|strengths?|stand out|what makes you|best fit|good fit|unique/],
  ["contact", /contact|reach|e-?mail|\bmail\b|\bhire\b|hiring|ping|message|connect|get in touch|phone|call you|whatsapp|talk to you/],
  ["workshop", /workshop|training|storytell|teach|speak|talks?\b/],
  ["location", /where (are|do) you (based|live|located|from)|location|which city|based in|hyderabad|chandigarh|delhi|india|remote/],
  ["shaped", /shaped|inspir|motivat|values|passion|drives you/],
  ["education", /educat|\bstud(y|ied)\b|degree|college|universit|certif|course|qualification|b\.?sc|diploma/],
  ["lead", /lead|\bled\b|run(ning)? (a |the |my )?(design )?teams?|leadership|manag|mentor|team size|how big.*team|teams?\b.*(run|ran|led|size)|direct reports|hire designers/],
  ["skills", /skil|tools?\b|stack|software|weapon|good at|expertise|methods?|technolog/],
  ["experience", /experience|career|\bjobs?\b|company|companies|roles?\b|history|journey|where.*work(ed)?|organi[sz]ation|employer|worked (at|for|with)|past work|previous/],
  ["about", /\bai\b|artificial intelligence|\bllms?\b|gen ?ai|generative|machine learning|agents?\b/],
  ["approach", /approach|process|method|strategy|how do you|how you work|accessib|a11y|wcag|philosophy|principles/],
  ["whatido", /what.*(you do|i do)|services|offer|\bux\b|\bui\b|research|prototype/],
  ["work", /work|projects?|case|portfolio|design|samples|examples/],
  ["about", /about|who|yourself|\baman\b|background|introduce|your name|tell me more/],
  ["hello", /^(hi+|hey+|hello|hii+|namaste|namaskar|yo|hola|good (morning|afternoon|evening))\b/]
];

/* ---------- The matcher ---------- */
export function matchQuestion(raw: string): Match {
  const plain = norm(raw);
  const text = fixTypos(plain);
  if (!text) return { id: "unknown", label: "" };

  /* Short replies that only make sense on their own. */
  if (/^(hi+|hey+|hello|hii+|namaste|namaskar|yo|hola|good (morning|afternoon|evening))( there| aman)?$/.test(text)) return { id: "hello", label: "Namaste!" };
  if (/^(thanks|thank you|thx|ty|great|awesome|nice|cool|bye|goodbye|ok thanks)( a lot| so much| aman)?$/.test(text)) return { id: "thanks", label: "Thank you" };

  if (/\b(are you|is this|am i talking to)\b.*\b(ai|bot|robot|human|real|person|gpt|aman)\b|chat ?bot|chatgpt|\bllm powered\b/.test(text)) return { id: "bot", label: "Are you an AI?" };
  if (/freelanc|contract (work|role|basis)|part[- ]time|full[- ]time|salary|\bctc\b|\brate\b|\brates\b|hourly|notice period|available|availability|relocat|compensation|expected pay|open to (work|roles|offers)|looking for (a )?(job|role)|join (us|our)/.test(plain))
    return { id: "direct", label: "Availability and pay" };

  /* Projects by name. */
  if (/watch ?-?out|\bsoc\b|threat|alerts? fatigue/.test(text)) return { id: "watchout", label: "Tell me about Watch Out" };
  if (/q ?-?clear(?! inc)|covid|health passport|\bqr\b(?! clear inc)/.test(text) && !/qr clear inc/.test(text)) return { id: "qclear", label: "Tell me about Q-Clear" };
  if (/tm ?-?lite|tms lite|transplant|\borgans?\b/.test(text)) return { id: "tmlite", label: "Tell me about TM-Lite" };
  if (/\bneev\b|\byour (own )?(design system|component library)\b|design system (you|aman) (built|made)/.test(text)) return { id: "neev", label: "Tell me about Neev" };
  if (/cinkal|celebrity|video wish|shout ?-?out|cameo|pollywood/.test(text)) return { id: "cinkal", label: "Tell me about Cinkal" };

  /* Employers by name. */
  for (const [org, aliases] of ORGS) if (aliases.some(a => has(text, a))) return { id: "role", key: org, label: `Your work at ${org.replace(" (freelance)", "")}` };
  if (/\b(current(ly)?|now|today|at present|presently)\b.*\b(work|working|job|role|company|position|doing|employ)|where do you work\b|what do you do now|present (job|role|company)/.test(text))
    return { id: "role", key: ROLES[0][1], label: "Your current role" };

  /* Facts. */
  if (/how (many|much|long).*(years?|experience)|years of experience|\byoe\b|since when|how long have you|how many projects|number of projects|how experienced|how senior|seniority/.test(text))
    return { id: "years", label: "How much experience do you have?" };
  if (/first (job|role|design job)|career (start|begin)|how did (your career|you) (start|begin|get into)|started (your career|out)/.test(text))
    return { id: "role", key: ROLES[ROLES.length - 1][1], label: "How your career started" };

  /* Life outside work. */
  if (/\bhobb(y|ies)\b|your interests|personal interests|interests outside|free time|spare time|outside (of )?work|weekends?\b|for fun|coffee|travel(l)?ing|\btravel\b|\bgym\b|work ?outs?\b|\bfitness\b|\brunning\b(?! (a|the|my|teams?|design))|\bjog|hiking|\bhikes?\b|trekking|long drives?|road trips?|\bdriving\b/.test(text))
    return { id: "hobbies", label: "What do you do outside work?" };

  /* Industries, when the question is about one. */
  const asksDomain = /\b(worked|work|experience|experienced|background|domain|industr|sector|space|field|projects?|designed|clients?|done)\b/.test(text);
  for (const [industry, words] of INDUSTRY_WORDS)
    if (words.some(w => has(text, w)) && (asksDomain || text.split(" ").length <= 3)) return { id: "industry", key: industry, label: `Work in ${industry.toLowerCase()}` };
  if (/industr|domains?|sectors?/.test(text)) return { id: "why", label: "Industries you’ve designed for" };

  /* Profiles come before tools, so "your GitHub" is a link and "do you use GitHub" is a tool. */
  if (/\b(your|link|profile|account|handle|page)\b/.test(text) && /linked ?in|github|behance|dribbble|medium/.test(text)) return { id: "social", label: "Where else can I find you?" };

  /* A named tool or skill. */
  for (const t of TOOL_LIST) if (t.names.some(n => has(text, n))) return { id: "tool", key: t.name, label: `Do you use ${t.name}?` };

  /* "Do you know Webflow?" about something the portfolio doesn't list. */
  const ask = text.match(/\b(?:do you (?:know|use|work (?:with|in)|code in|have experience (?:with|in))|are you (?:familiar|good|comfortable) with|can you (?:use|code in|work in)|experience (?:with|in)|worked with)\s+([a-z0-9.+# -]{2,24})$/);
  if (ask) {
    const thing = ask[1].replace(/^(the|a|an)\s+/, "").trim();
    const generic = /^(design|ux|ui|research|teams?|people|users|ai|clients?|startups?|engineers?|developers?|data|products?|apps?|mobile|web|code)$/;
    if (thing.split(" ").length <= 3 && !generic.test(thing)) return { id: "tool", key: "?" + thing, label: `Do you use ${thing.charAt(0).toUpperCase() + thing.slice(1)}?` };
  }

  for (const [id, re, label] of INTENTS) if (re.test(text)) return { id, label: label ?? "" };
  return { id: "unknown", label: "" };
}
