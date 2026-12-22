/* =========================================================
   EDIT YOUR CONTENT HERE
   Every word, project, role and case study lives in this file.
   ========================================================= */
export const CONFIG = {
  // Messages from the contact form go to every address here.
  emails: ["aman@amanux.design"],
  // The PDF lives in public/resume.pdf. Replace that file to update it.
  resume: "/resume.pdf",
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/amankux/", "linkedin"],
    ["GitHub", "https://github.com/amanthakur", "github"],
    ["Behance", "https://www.behance.net/thakuramansingh", "behance"],
    ["Medium", "https://medium.com/@aman_amanroy", "medium"]
  ]
} as const;
export const WHAT_I_DO = [
  ["y", "compass", "Product strategy", "I turn user problems into a roadmap the business can measure. I use research, market data and user feedback to decide what comes first."],
  ["l", "search", "Research-led UX", "I find out what people need, design flows that are easy to learn and accessible, and test them until they hold up."],
  ["s", "layers", "Prototype to production", "I build coded prototypes, turn them into production components, and stay with engineering until it ships as designed."]
] as const;
export const PROJECTS = [
  { id: "watchout", theme: "t-wo", name: "Watch Out", kind: ["shield", "Cybersecurity web portal, 16 months"],
    blurb: "Helps security operations teams detect, investigate and respond to threats without drowning in alerts." },
  { id: "qclear", theme: "t-qc", name: "Q-Clear", kind: ["qr", "Health passport app, 2 months"],
    blurb: "A digital health passport with QR check-ins that keeps personal health data private and in your control." },
  { id: "tmlite", theme: "t-tm", name: "TM-Lite", kind: ["pulse", "Organ transplant web portal"],
    blurb: "One portal that takes doctors and patients through the transplant process, step by step." },
  { id: "cinkal", theme: "t-ck", name: "Cinkal", kind: ["play", "Celebrity video wishes app, 2020"],
    blurb: "Book a personal video wish from a Punjabi film star or creator, for yourself or as a gift, in a few taps." },
  { id: "neev", theme: "t-nv", name: "Neev", kind: ["layers", "React design system, 2026"],
    blurb: "A free design system for dashboards and AI products: 194 pages of components, each with a live demo, its code and accessibility notes." }
] as const;
export const INDUSTRIES = [
  ["shield", "Cybersecurity"], ["pulse", "Health care"], ["coins", "FinTech"],
  ["megaphone", "AdTech"], ["tag", "Marketplaces"], ["truck", "Supply chain"],
  ["bus", "Transportation"], ["scale", "Legal software"]
] as const;
export const ROLES = [
  ["Principal UX engineer", "OneCounsel Inc", "May 2026 – present", "", "I lead design and front-end work on OneCounsel’s AI products. I own the design system and component library, the design-to-code workflow and accessibility, and work with product and engineering to turn complex legal requirements into screens people can use."],
  ["Manager, UI/UX and lead product designer", "Acrannolife Genomics (freelance)", "May 2024 – Jan 2026", "", "Design lead on TM-Lite, an organ transplant management system for a Shark Tank–funded health care company. I worked directly with the founders and engineers, built front-end screens in React and handled their marketing design."],
  ["Manager, UI/UX", "Castellum Labs", "Jul 2022 – Mar 2024", "Hyderabad, India", "Led UX for cybersecurity products used by banks, institutions and enterprises, including the Watch Out security operations portal. Also ran design for marketing campaigns and the group’s other companies."],
  ["Design head, UI/UX", "QR Clear Inc", "Sep 2020 – Jun 2022", "Remote", "Led a team of five designing patient-facing software, Covid-19 tracking apps and dashboards."],
  ["Design head, UI/UX", "The GoldCube Inc", "Feb 2020 – Aug 2020", "Remote", "Led a team of seven on a FinTech product, working with IT, DevOps, network and security teams. Shipped dashboards and admin panels on iOS, Android and web."],
  ["Product design lead, UI/UX", "AE Dimensions Pvt Ltd", "Oct 2016 – Jan 2020", "Delhi, India", "Managed UI design and UX development of AddLauncher.com, an AdTech marketplace for advertisers and publishers, plus other group products."],
  ["Senior product designer and UI developer", "Direct Dispatch Inc", "Jan 2016 – Sep 2016", "Remote", "Led experience design for the Direct Dispatch rebrand, with a team spread across countries. Owned the website and the B2B supply chain branding."],
  ["UI/UX designer and UI developer", "Tri Network Ltd", "Apr 2013 – Sep 2015", "Chandigarh, India", "Managed UI design and UX development of Trideal.com, a marketplace connecting subscribers with local merchants through deals and coupons."],
  ["UI/UX designer and developer, internship", "Ayushmaan Technology", "2013", "", "Worked with the product team, engineers and founders on iOS, Android and web apps for international clients. Wireframes and high-fidelity prototypes on more than 10 projects."]
] as const;
/* What the chat knows about each employer. [organisation as in ROLES, other names people type, industries, case study id or ""] */
export const ORGS = [
  ["OneCounsel Inc", ["onecounsel", "one counsel"], ["Legal software", "AI"], ""],
  ["Acrannolife Genomics (freelance)", ["acrannolife", "acranno", "acrannolife genomics", "shark tank"], ["Health care"], "tmlite"],
  ["Castellum Labs", ["castellum"], ["Cybersecurity", "Banking"], "watchout"],
  ["QR Clear Inc", ["qr clear inc", "qrclear inc"], ["Health care"], "qclear"],
  ["The GoldCube Inc", ["goldcube", "gold cube"], ["FinTech"], ""],
  ["AE Dimensions Pvt Ltd", ["ae dimensions", "aedimensions", "addlauncher", "add launcher", "ad launcher"], ["AdTech", "Marketplaces"], ""],
  ["Direct Dispatch Inc", ["direct dispatch", "directdispatch"], ["Supply chain", "Transportation"], ""],
  ["Tri Network Ltd", ["tri network", "trinetwork", "trideal"], ["Marketplaces"], ""],
  ["Ayushmaan Technology", ["ayushmaan", "ayushman", "internship", "intern"], ["Mobile apps"], ""]
] as const;
/* Short facts the chat can answer directly. */
export const FACTS = {
  firstJob: "April 2013",
  years: "more than 11 years",
  projects: "more than 300 web and mobile projects",
  teams: [["Castellum Labs", "design for the group, as UI/UX manager"], ["QR Clear Inc", "a 5-person digital team"], ["The GoldCube Inc", "a 7-person digital team"], ["AE Dimensions Pvt Ltd", "product design for AddLauncher and the group’s products"]],
} as const;
/* The short version of the career, oldest first: label, year, height, width on phones */
export const EDUCATION = [
  ["Google UX Design Professional Certificate", "Google, on Coursera"],
  ["Digital Skills: User Experience", "Accenture, on FutureLearn"],
  ["Certification diploma in UI/UX designing", "Arena Animation, 2013"],
  ["B.Sc. (IT)", "Punjab Technical University, 2010 – 2013"]
] as const;
export const SKILLS = [
  ["pen", "Design", ["AI product design", "Product design", "Interaction design", "Prototyping", "Wireframing", "Design systems", "Design tokens", "Gamification"]],
  ["search", "Research and structure", ["User interviews", "Surveys", "Contextual inquiry", "Competitive analysis", "Usability testing", "Affinity mapping", "Information architecture", "UX metrics map"]],
  ["code", "Code", ["HTML5", "CSS3", "JavaScript", "React"]],
  ["spark", "AI tools", ["Claude", "Codex", "Cursor", "Grok"]],
  ["users", "Working together", ["Agile", "Waterfall", "Rapid prototyping", "Miro", "Notion", "Slack", "Jira", "GitHub"]]
] as const;
export const TOOLS = [
  ["pen", "Figma"], ["spark", "Figma AI"], ["board", "FigJam"], ["pen", "Sketch"], ["layers", "Adobe XD"], ["layers", "Photoshop"], ["play", "After Effects"], ["compass", "Illustrator"], ["work", "Miro"],
  ["eye", "User Testing"], ["chart", "Google Sheets"], ["code", "GitHub"], ["type", "Sublime Text"], ["code", "VS Code"],
  ["eye", "Hotjar"], ["doc", "Notion"], ["chat", "Slack"], ["rows", "Jira"]
] as const;
/* About: principles for designing with AI. The last item names the small drawn example. */
/* AI tools in my workflow, shown in the orbit on Skills. [icon, name, made by, what I use it for] */
export const AI_TOOLS = [
  ["chat", "Claude", "Anthropic", "Thinking through problems, writing and reviewing work."],
  ["code", "Codex", "OpenAI", "Turning designs and specs into working code."],
  ["pointer", "Cursor", "Anysphere", "My code editor for building prototypes and components."],
  ["bolt", "Grok", "xAI", "Quick research and a second opinion."]
] as const;
export const AI_RULES = [
  ["link", "Show the source", "Every answer points to where it came from, so people can check it in one click.", "source"],
  ["alert", "Design for being wrong", "Confidence is visible, weak answers are flagged, and there is always a manual path.", "confidence"],
  ["user", "Keep people in charge", "AI suggests and people decide. Anything that matters waits for approval, and every change can be undone.", "approve"],
  ["chat", "Teach by example", "Suggested prompts and clear limits, so nobody has to guess what to type.", "prompts"]
] as const;
export const HOW_I_WORK = [
  ["search", "Understand", "Interviews, data and the business goal, until the real problem is clear.", "AI helps me sort notes and transcripts. I still read them."],
  ["pen", "Shape", "Flows, information architecture and prototypes that people can try.", "AI gives me more variations to test, faster."],
  ["code", "Build", "Coded prototypes become production components in the design system.", "AI speeds up design to code. The system keeps it consistent."],
  ["chart", "Measure", "Usability tests and product metrics show what works.", "AI spots patterns in feedback. People decide what changes."]
] as const;
/* Outside work: each one is a hub in the brain drawing.
   [icon, name, one line, where its hub sits on the brain from 0 to 1, left to right and top to bottom] */
export const HOBBIES = [
  ["coffee", "Coffee", "Most design problems get clearer over a good cup.", 0.24, 0.34],
  ["globe", "Travelling the world", "New places show me how differently people solve everyday problems.", 0.47, 0.17],
  ["dumbbell", "Gym", "Strength training keeps long design days steady.", 0.72, 0.28],
  ["run", "Running", "Where I think through a problem without a screen.", 0.34, 0.6],
  ["mountain", "Hiking", "Long trails, no signal and a clear head.", 0.58, 0.46],
  ["car", "Road trips", "Open road, a playlist and time to think.", 0.7, 0.72]
] as const;
export const WORKSHOP_GAINS = [
  ["target", "Start with the goal", "Know the audience and the decision you need before you make a single chart."],
  ["layers", "Match visuals to the message", "Use colour, type and icons only where they make the point clearer."],
  ["eraser", "Cut the clutter", "Remove anything that doesn’t help the point land."],
  ["eye", "Guide the eye", "Use hierarchy, contrast and spacing so people read things in the right order."],
  ["gift", "Leave a takeaway", "End with one thing people remember and can act on."]
] as const;
/* ---------- Watch Out case study ---------- */
export const WO = {
  meta: [["user", "Role", "UI/UX manager"], ["shield", "Industry", "Cybersecurity"], ["monitor", "Platform", "Web application"], ["clock", "Duration", "16 months"]],
  tldr: [
    ["alert", "The problem", "Noisy alerts and fragmented tools. Investigations jumped between systems with no clear handoff."],
    ["user", "My part", "Lead product designer, end to end: discovery to design system, handoff and design QA."],
    ["layers", "What I designed", "One workflow for triage, investigation, rules, threat intelligence and audit reporting."],
    ["flag", "What it changes", "Analysts see the highest-risk issues first, hand off cleanly between levels and have evidence ready for audits."]
  ],
  pains: [["bell", "Alert fatigue and inconsistent triage decisions"], ["clock", "Slow detection and response because evidence was scattered"], ["silo", "Siloed collaboration and poor auditability"], ["cap", "Long onboarding for new analysts"]],
  stakeholders: [["shield", "SecOps manager and CISO"], ["search", "L1–L3 analysts"], ["monitor", "IT operations"]],
  builders: [["compass", "Product manager"], ["lock", "Security architect"], ["code", "Front-end and back-end engineers"], ["check", "QA"]],
  tools: [["pen", "Figma"], ["work", "FigJam and Miro"], ["rows", "Notion and Jira"], ["play", "Loom"]],
  phases: [
    ["search", "Discover and define", ["Stakeholder interviews", "Heuristic review of existing tools", "Journey mapping", "Risk model: severity, confidence, SLA clocks, ownership"]],
    ["path", "Architecture and flows", ["Navigation strategy", "A north-star flow around triage, incidents and cases"]],
    ["pen", "Design and prototype", ["Wireframes for high-density data", "Interactive Figma prototype", "WCAG AA from the start"]],
    ["check", "Validate and iterate", ["Task-based tests with analysts", "Refined table density, saved views, risk badges and shortcuts", "Design system"]]
  ],
  ia: [["chart", "Overview", ["Dashboards"]], ["bell", "Work", ["Alerts", "Incidents"]], ["sliders", "Configure", ["Rules", "Policies"]], ["eye", "Intelligence", ["Feeds"]], ["users", "Admin", ["Users", "Roles", "Audit"]]],
  challenges: [
    ["rows", "Data density vs. clarity", "Analysts need to see signals, entities and timelines without losing the thread.", "A two-pane incident workspace with a persistent evidence timeline, progressive disclosure, column presets and saved views per role."],
    ["bell", "Alert noise and priority", "Too many alerts of uneven quality.", "Risk badges (severity × confidence), SLA timers, bulk triage actions and a queue health widget for backlog and breaches."],
    ["scatter", "Switching between tools", "Pivoting to SIEM, EDR and threat intelligence broke the flow.", "Enrichment panels (whois, geo, process tree), smart links to external tools and a pivot history to retrace steps."],
    ["lock", "Compliance and audit", "Proving due diligence for ISO 27001, SOC 2 and internal audits.", "Case management with an immutable audit trail, evidence attachments, approval gates and auto-generated post-incident reports."],
    ["cap", "Onboarding new analysts", "A steep learning curve and inconsistent patterns.", "Inline guidance, empty-state tutorials, a sample data mode and role-based shortcuts."]
  ],
  screens: [
    { tab: "Dashboard", img: "wo_dash", alt: "Watch Out dashboard: current risk level 90, four threat counters and a table of overdue actions.", spots: [
      [45, 21, "Risk comes first", "One current risk level, with its change since last month, is the largest thing on the board."],
      [78, 35, "Backlog at a glance", "Critical, new and pending counts sit together, each with its trend."],
      [48, 58.5, "What is overdue", "The work that is late is listed on the same screen, with a severity badge on every row."]
    ] },
    { tab: "Pending actions", img: "wo_table", alt: "Watch Out table of overdue pending actions with critical and low risk badges and pagination.", spots: [
      [41.5, 44, "Scannable severity", "Badges pair a colour with a word, so risk never depends on colour alone."],
      [55, 14.4, "One row, one story", "Remediation, risk, date, threat type, due date and status read left to right."],
      [79, 13.5, "Sort what matters", "A sort control keeps the table ordered the way the analyst is working."]
    ] }
  ],
  features: [
    ["chart", "Dashboards", "Risk trend, incidents by severity, SLA breaches, detection coverage and queue health."],
    ["rows", "Triage board", "A worklist sorted by risk, with bulk actions, SLA badges and quick assign."],
    ["search", "Incident workspace", "Entities, evidence, timeline and actions, with MITRE ATT&CK mapping."],
    ["sliders", "Search and filters", "A query builder, saved filters and keyboard-driven power search."],
    ["check", "Rules and policies", "Versioned with approvals, staging vs. production and false-positive feedback."],
    ["eye", "Threat intelligence", "Indicators, sightings, reputation scores and watchlists."],
    ["users", "Users and roles", "Role-based access with least-privilege defaults."],
    ["doc", "Reporting", "One-click post-incident report and a weekly digest."],
    ["layers", "Design system", "Severity colour tokens, accessible data visuals, responsive tables and a dark theme."]
  ],
  research: {
    note: "Interviews and task tests with the people who run the queue",
    questions: ["How does an analyst decide which alert to open next?", "Where does an investigation lose time, and what gets lost with it?", "What does an auditor need to see to trust a closed case?"],
    methods: [
      ["chat", "Stakeholder interviews", "SecOps manager, CISO, L1 to L3 analysts and IT operations"],
      ["eye", "Heuristic review", "The tools analysts already used, screen by screen"],
      ["path", "Journey mapping", "Alert to report, with every handoff and tool switch marked"],
      ["check", "Task-based tests", "Analysts working through the Figma prototype"]
    ],
    insights: [
      ["Severity alone did not set the order. Analysts weighed how sure an alert was and how close its deadline sat.", "A risk badge that combines severity and confidence, with an SLA timer on every row."],
      ["Each tool switch cost time, and the path an analyst took was lost with it.", "Enrichment panels inside the incident, smart links out, and a pivot history to retrace steps."],
      ["Evidence was collected during the work but written up after it, from memory and screenshots.", "An evidence timeline that fills as the analyst works, and a post-incident report built from it."],
      ["L1, L2 and L3 needed different columns from the same table.", "Column presets and saved views for each role. The tests then set the table density."]
    ]
  },
  personas: {
    note: "Three security leaders the portal was designed for, from the original Watch Out case study.",
    list: [
      { name: "Anurag Mehta", initials: "AM", role: "Chief Information Security Officer, ICICI Bank", moment: "Governance-focused CISO",
        quote: "I rely on consistent metrics and real-time visibility to manage cyber risk across teams. I need dashboards that help me track SOC performance and confidently report risk to leadership.",
        about: "Anurag operates at the intersection of cybersecurity, IT governance and enterprise risk management. He works closely with SOC teams, internal auditors and the bank’s IT Strategy Committee. His focus is on measurable security controls, consistent reporting and operational efficiency.",
        facts: [["Age", "44–48 years"], ["Location", "Mumbai, Maharashtra"], ["Organisation", "Tier-1 private bank, enterprise scale"]],
        goals: ["Maintain strong cyber governance across all business units", "Track SOC performance and incident trends", "Ensure standardised risk reporting for leadership reviews", "Improve response time and control effectiveness"],
        pains: ["An overwhelming volume of alerts with limited prioritisation", "Manual consolidation of reports for governance meetings", "Inconsistent risk visibility across departments"],
        needs: [["chart", "KPI and KRI dashboards for monthly and quarterly reviews"], ["pulse", "SOC metrics and incident analytics"], ["doc", "Audit trails and workflow visibility"], ["users", "Role-based views for leadership and operations teams"]],
        metrics: ["Improved SOC efficiency", "Reduced mean time to detect (MTTD)", "Clear governance reporting with fewer manual efforts"] },
      { name: "Amarjeet Khanuja", initials: "AK", role: "Chief Information Security Officer, Star Health Insurance", moment: "Privacy and compliance CISO",
        quote: "Protecting sensitive health data is critical to trust. I need instant visibility into privacy risks and the ability to respond quickly and transparently during security incidents.",
        about: "Amarjeet leads cybersecurity and data protection for a health insurance company handling highly sensitive personal and medical data. His role is heavily focused on privacy, regulatory compliance and incident preparedness, especially in high-visibility breach scenarios.",
        facts: [["Age", "46–50 years"], ["Location", "Chennai, Tamil Nadu"], ["Organisation", "Health insurance and healthcare services"]],
        goals: ["Protect customer health and policyholder data", "Ensure compliance with IRDAI and data protection regulations", "Strengthen incident response and crisis communication", "Maintain customer trust during cyber events"],
        pains: ["High reputational risk from data breaches", "Complex third-party and vendor ecosystems", "Pressure to respond quickly and transparently to incidents"],
        needs: [["scatter", "Data privacy risk heatmaps"], ["alert", "Incident response dashboards and playbooks"], ["search", "Breach impact analysis tools"], ["check", "Regulatory compliance monitoring"]],
        metrics: ["Faster incident response and containment", "Reduced data exposure risk", "A strong compliance posture with regulators"] },
      { name: "Sameer Ratolikar", initials: "SR", role: "Group Head and CISO, HDFC Bank", moment: "Strategic cyber resilience leader",
        quote: "I need a clear, board-ready view of our cyber risk without diving into technical noise. My focus is long-term resilience, regulatory compliance, and ensuring security enables, not slows, business growth.",
        about: "Sameer is a seasoned cybersecurity leader with over two decades of experience in banking and financial services. He oversees enterprise-wide cyber risk, regulatory compliance and long-term security strategy for one of India’s largest banks. His role demands a balance between rapid digital innovation and strict regulatory governance.",
        facts: [["Age", "48–52 years"], ["Location", "Mumbai, Maharashtra"], ["Organisation", "Tier-1 private bank, enterprise scale"]],
        goals: ["Lead an enterprise security strategy aligned with business growth and digital products", "Ensure regulatory compliance (RBI, ISO standards) and a strong security posture", "Drive cyber resilience planning across cloud, mobile and emerging tech", "Translate risk insights into business outcomes for executives"],
        pains: ["Security data spread across multiple tools and teams", "Difficulty translating technical risk into business impact", "High pressure to keep customer-facing systems at zero downtime"],
        needs: [["chart", "A board-level risk dashboard with KRIs and trends"], ["eye", "A threat landscape overview for banking-specific attacks"], ["check", "A compliance and audit status tracker"], ["doc", "Executive-ready reporting with minimal technical jargon"]],
        metrics: ["Fewer critical security incidents", "Faster audit closures", "Better cyber risk visibility at leadership level"] }
    ]
  },
  outcomes: [["target", "Highest risk first", "The riskiest issues are at the top of the queue."], ["users", "Clean handoffs", "One shared workflow from L1 to L3, so nothing is lost between levels."], ["shield", "Ready for audit", "Evidence and reports are kept as the work happens."]]
} as const;
/* ---------- Q-Clear case study ---------- */
export const QC = {
  meta: [["user", "Role", "Lead product designer"], ["pulse", "Industry", "Health care"], ["phone", "Platform", "Mobile app"], ["clock", "Duration", "2 months"]],
  tldr: [
    ["alert", "The problem", "People needed a reliable way to show health status. Businesses needed safe entry without invading privacy."],
    ["user", "My part", "A personal initiative and a one-person team: research, flows, interfaces and prototype."],
    ["qr", "What I designed", "A health passport with QR check-ins, symptom reporting, history and announcements."],
    ["flag", "Where it got to", "A detailed, fully prototyped app design."]
  ],
  flow: [
    ["qc_start", "Welcome", "One promise and two clear choices.", "Q-Clear welcome screen with Create Account and Login buttons."],
    ["qc_create", "Account", "Email and password, with updates as an opt-in.", "Create your account screen, step 2 of 4."],
    ["qc_contact", "Contact details", "The screen says why they are needed.", "Contact details screen, step 3 of 4."],
    ["qc_verify", "Verification", "A four-digit code, confirmed as you type.", "Verification screen, step 4 of 4, with a four digit code."],
    ["qc_done", "Protected", "A warm finish with three habits to remember.", "Account created screen with prevention advice."]
  ],
  tour: [
    [0, "qr", "My QR code"], [.135, "pin", "Record a visit"], [.235, "bell", "Contact alerts"], [.33, "user", "My details"],
    [.42, "building", "Where I’m staying"], [.52, "truck", "Travel and test results"], [.81, "doc", "More information"]
  ],
  research: {
    note: "A personal project, so the research was desk research and walkthroughs, not a funded study",
    questions: ["What does a person need to show at a door, and nothing more?", "Where does a check-in slow down a queue?", "What would make someone trust an app with their health data?"],
    methods: [
      ["search", "Desk research", "Public health guidance and how entry checks worked at the time"],
      ["eye", "Competitive review", "Existing check-in and health status apps"],
      ["path", "Flow mapping", "Sign-up, daily check-in and an exposure alert, end to end"],
      ["play", "Prototype walkthroughs", "Each flow stepped through in the Figma prototype"]
    ],
    insights: [
      ["Paper registers and long forms slowed every door, and people filled them in again at the next one.", "The QR code sits at the top of the home screen. One scan records the visit."],
      ["Health data feels more personal than an address. People wanted to know when it leaves the phone.", "The diary is shared only after an alert or a contact tracer’s call, and the screen says so."],
      ["Many people who needed the app rarely used apps at all.", "One task per screen, a step counter during sign-up and plain words throughout."],
      ["Alerts that arrive too often get switched off altogether.", "A separate switch for each kind of notification."]
    ],
    test: "Next step: timed check-ins at a real door, and sign-up sessions with people over 60."
  },
  personas: {
    note: "Proto-personas, built from the desk research. They are assumptions to test with real people, and the names are illustrative.",
    list: [
      { name: "Kristen Clarke", initials: "KC", role: "Commuter and office worker", moment: "08:50, a queue at an office lobby in Bridgetown",
        quote: "Show the code, get in, get on with my day.",
        about: "She passes through a dozen doors a week: the office, the gym, a café at lunch. She is happy to show her status, but not to fill in the same form at every one of them.",
        facts: [["Age", "29"], ["Phone use", "All day"], ["Checks in", "10 to 15 times a week"]],
        goals: ["Check in within seconds", "Keep a record of where she has been", "Share only what a door needs"],
        pains: ["The same form at every entrance", "Not knowing who keeps her details", "Queues behind slow paper registers"],
        needs: [["qr", "Her code ready the moment the app opens"], ["pin", "A visit log she never has to fill in"], ["lock", "Control over when her diary is shared"]],
        metrics: ["Through the door without breaking stride", "No forms filled in at the door", "Knows exactly when her data is shared"] },
      { name: "Desmond Griffith", initials: "DG", role: "Retired teacher", moment: "Saturday morning, at the pharmacy",
        quote: "Tell me what to press, and tell me it worked.",
        about: "He uses WhatsApp to talk to his grandchildren and little else. He wants to follow the rules without asking anyone for help, and needs to be sure each step has worked.",
        facts: [["Age", "67"], ["Phone use", "Calls and WhatsApp"], ["Checks in", "A few times a week"]],
        goals: ["Sign up without help from family", "Understand an alert if one arrives", "Know that a check-in has worked"],
        pains: ["Small text and unfamiliar words", "Long forms with no sense of how far along he is", "Screens that do not confirm anything"],
        needs: [["check", "A step counter, so he always knows where he is"], ["type", "Plain words and one task per screen"], ["spark", "A clear sign that each step worked"]],
        metrics: ["Signs up without asking for help", "Every step confirms it worked", "Understands an alert on the first read"] },
      { name: "Marcia Holder", initials: "MH", role: "Café owner", moment: "12:30, the lunch rush at her café in Holetown",
        quote: "I want people inside safely, without becoming the health police.",
        about: "She runs a twenty-seat café with three staff. Someone has to check every customer at the door, at the busiest time of day, without holding up the line or keeping a notebook of phone numbers.",
        facts: [["Business", "20-seat café"], ["Staff", "3"], ["Checks", "Up to 150 customers a day"]],
        goals: ["A check that takes seconds at the door", "Nothing sensitive stored on her side", "Rules that her staff can follow"],
        pains: ["A paper register at the counter", "Customers arguing about their details", "Changing rules from the authorities"],
        needs: [["qr", "A status her staff can read at arm’s length"], ["building", "No customer data to keep at the café"], ["megaphone", "The latest rules, sent to her"]],
        metrics: ["No queue at the door at lunchtime", "No customer details kept on paper", "Staff check people in without training"] }
    ]
  },
  features: [
    ["chart", "Dashboard", "Health status and history at a glance."], ["qr", "QR check-in", "Quick, contactless verification at businesses."],
    ["pulse", "Symptom tracking", "Report symptoms as they appear."], ["pin", "Location history", "An organised log of every check-in."],
    ["megaphone", "Announcements", "Important health and safety updates."]
  ]
} as const;
/* ---------- TM-Lite case study ---------- */
export const TM = {
  meta: [["user", "Role", "Product designer"], ["pulse", "Industry", "Health care"], ["monitor", "Platform", "Web portal"], ["layers", "Scope", "Doctor onboarding, dashboard, patient record"]],
  tldr: [
    ["target", "The problem", "A transplant patient passes through many hands, from referral and registration to consultation, meetings and follow-up, and each step kept its own records."],
    ["users", "Who it serves", "Transplant doctors first, with nurses, referring doctors and patients working through the same record."],
    ["layers", "What I designed", "Doctor sign-up and verification, two dashboards, and a patient record with registration, vitals, allergies, nurse notes and appointments."],
    ["compass", "The idea", "One record per patient that every module reads from, so no one asks for the same information twice."]
  ],
  journey: [["user", "Referral"], ["pen", "Registration"], ["pulse", "Vitals and allergies"], ["chat", "Consultation"], ["layers", "Transplant module"], ["users", "Meetings"], ["clock", "Follow-up"]],
  people: [["user", "Transplant doctor", "Runs the day: patients, consultations, referrals and meetings."], ["pen", "Nurse", "Records vitals, allergies and nurse notes at registration."], ["path", "Referring doctor", "Sends patients in and follows them through the process."], ["chat", "Patient", "Books appointments and raises queries."]],
  research: {
    note: "Research by mapping the process and the people in it, with testing still to come",
    questions: ["Who touches a transplant patient’s record, and at which step?", "Which information is asked for twice, and why?", "What must a doctor see before the first patient of the day?"],
    methods: [
      ["path", "Process mapping", "The patient’s path from referral to follow-up"],
      ["users", "Role mapping", "Doctors, nurses, referring doctors and patients, and what each acts on"],
      ["rows", "Field audit", "Every field the process needs, and the step where it is first known"],
      ["eye", "Heuristic review", "The finished screens, checked for contrast, labels and copy"]
    ],
    insights: [
      ["Each step kept its own records, so patients repeated their history at every desk.", "One patient record that every module reads from."],
      ["The nurse at the desk knows vitals and allergies first, but the doctor needs them later.", "Tabs in the order of a visit, with the patient banner on every one."],
      ["Patients rarely carry an ID number, but they always have their phone.", "Search by mobile number on the doctor’s home page."],
      ["Checking a doctor’s licence after they had started seeing patients undermined trust.", "Verification in sign-up, before the first patient."]
    ],
    test: "Next step: sessions with doctors and nurses at the registration desk, timed against the paper process."
  },
  personas: {
    note: "Proto-personas, built from the process map and the roles in it. Names are illustrative.",
    list: [
      { name: "Dr. Kavita Rao", initials: "KR", role: "Transplant nephrologist", moment: "15:40, between a ward round and the transplant meeting",
        quote: "I need the whole patient on one screen before I walk in.",
        about: "She sees outpatients, follows inpatients after surgery and sits on the transplant committee. She works in short gaps between other work, so every screen has to be read in one glance.",
        facts: [["Experience", "15 years"], ["Sees", "About 30 patients a day"], ["Uses", "A desktop in clinic, a laptop in meetings"]],
        goals: ["See the day’s load and critical patients first", "Have the full history before a consultation", "Keep track of who referred whom"],
        pains: ["History spread across modules and paper files", "Asking patients the same questions again", "Finding a patient without their ID number"],
        needs: [["chart", "Today’s load and critical patients in one glance"], ["user", "The whole patient on every tab"], ["search", "Find a patient by mobile number"]],
        metrics: ["Prepared for each patient before walking in", "No history taken twice", "Referrals tracked without a phone call"] },
      { name: "Anjali Thomas", initials: "AT", role: "Registration desk nurse", moment: "09:30, a queue at the outpatient desk",
        quote: "Let me enter it once, and tell me if it’s wrong.",
        about: "She registers patients, takes vitals and records allergies before they see a doctor. The queue never stops, and a wrong unit or a missed allergy matters later.",
        facts: [["Experience", "6 years"], ["Registers", "About 40 patients a shift"], ["Uses", "A shared desk computer"]],
        goals: ["Register a patient in one pass", "Enter vitals without unit mistakes", "Record allergies so they are not missed"],
        pains: ["Re-entering details for returning patients", "Free-text notes that nobody finds", "No warning when a value looks wrong"],
        needs: [["pen", "Only the fields a new or returning patient needs"], ["pulse", "Units and normal ranges beside each field"], ["alert", "Common allergies one pick away"]],
        metrics: ["Each patient registered in one pass", "No unit errors in vitals", "Every allergy recorded and seen by the doctor"] },
      { name: "Suresh Kumar", initials: "SK", role: "Patient on the kidney waiting list", moment: "Sunday evening, three hours from the hospital",
        quote: "I just want to know what happens next, and when.",
        about: "He has been on dialysis for two years and is waiting for a transplant. Every visit costs him a day of travel, and he repeats his history to each new person he meets.",
        facts: [["Age", "52"], ["Travels", "Three hours each way"], ["Uses", "His phone"]],
        goals: ["Book visits without phoning the hospital", "Choose video when travel is too much", "Ask a question without making the trip"],
        pains: ["A full day lost for a short follow-up", "Telling his history again at every step", "Not knowing what comes next"],
        needs: [["clock", "Video visits when travel is too much"], ["layers", "One record, so no repeated questions"], ["chat", "A way to ask questions without travelling"]],
        metrics: ["Fewer wasted trips to the hospital", "Knows his next step after every visit", "Questions answered without travelling"] }
    ]
  },
  signup: [
    ["Create an account", "Create an account to get started.", [["Full name", "Your full name"], ["Mobile number", "Your contact number"], ["Email address", "Your email address"], ["Password", "8+ characters"]], ["Sign up"]],
    ["Registration and specialization", "This is so we can verify your medical registration and help patients find you.", [["Medical registration number", "Enter your registration number"], ["Specialization", "Select your specialization", 1], ["Years of experience", "Choose from the list", 1], ["Clinic name and address", "Address, city, state, country, PIN code"], ["Type of consultation", "Select a type of consultation", 1]], ["Continue"]],
    ["Verification", "Documents are uploaded once, at the start, so the review happens before the first patient.", [["Medical license", "Upload", 2], ["Identity proof", "Aadhaar, PAN or driving licence", 2], ["Clinic registration certificate", "Upload", 2]], ["Continue"]],
    ["Payment information", "This information will be used to pay you for services provided.", [["Consultation fees", "Enter the amount"], ["Account holder’s name", ""], ["Account number", "Enter, then confirm"], ["IFSC code", ""], ["UPI ID", "Optional"]], ["Continue"]],
    ["Review and submit", "Agree to the terms and certify that you are a licensed healthcare professional in India.", [["I agree to the Terms of Use and Privacy Policy", "", 3], ["I certify that I am a licensed healthcare professional", "", 3]], ["Save draft", "Submit registration"]]
  ],
  dash: [
    { tab: "Doctor dashboard", img: "tm_dash", alt: "TMS Lite doctor dashboard: search, availability, four counters, upcoming appointments, recent patients, quick actions and referred patients.", spots: [
      [49, 28, "The day in four numbers", "Today’s appointments, critical patients and unread messages sit at the top, where the doctor looks first."],
      [88, 15, "Availability without a settings page", "The doctor sets the date and time they are free from the dashboard itself."],
      [53, 49, "Visit type on every row", "Follow-up, new patient or telemedicine is tagged next to the time, so the doctor knows how to prepare."],
      [39, 80, "One click to the common jobs", "Start a consultation or add a patient straight from the dashboard."],
      [78, 80, "Referrals stay visible", "Each referred patient is listed with the doctor who referred them."]
    ] },
    { tab: "Doctor home", img: "tm_home", alt: "TMS Lite doctor home page: search by mobile number and counters for outpatients, inpatients, patient queries and to-do lists. The doctor’s name is blurred.", spots: [
      [50, 26, "Find a patient by phone", "Patients are found by mobile number, the detail they always have with them."],
      [9, 25, "Transplant work in the menu", "The transplant module and meetings sit in the main navigation, next to the daily modules."],
      [45, 40, "Outpatients and inpatients apart", "Counts for each kind of patient and for old and new queries are kept separate."]
    ] }
  ],
  record: [
    { tab: "Registration", img: "tm_reg", alt: "Patient registration tab with a registration type menu offering New and Follow up.", spots: [
      [58, 31, "New or follow-up first", "The first question decides what the rest of the form asks for."],
      [33, 18, "Tabs in the order of a visit", "Registration, vitals, allergies and nurse notes follow the order things happen at the desk."],
      [93, 18, "Book from the record", "An appointment can be booked from any tab without leaving the patient."]
    ] },
    { tab: "Vitals", img: "tm_vitals", alt: "Vitals tab: a patient summary header, then a table of height, weight, BMI, SpO2, respiratory rate, blood pressure, pulse and temperature with units and normal ranges.", spots: [
      [25, 17, "The patient on one banner", "Name, age, patient type, vitals, conditions and the referring doctor stay at the top of every tab."],
      [66, 46, "Units and ranges beside the field", "Each value is entered next to its unit and normal range, so a mistake shows at once."],
      [92, 41, "Room for alerts", "An alerts column flags a value outside its range."]
    ] },
    { tab: "Allergies", img: "tm_allergies", alt: "Allergies tab: a table of type, name, date, status and actions, with an Add New button and a favourites panel of common allergy types.", spots: [
      [85, 55, "Favourites for the common cases", "Skin, drug, food, dust, latex and mould allergies are one pick away."],
      [85, 36, "Anything else, added once", "Add New covers the allergy that is not in the list."],
      [45, 36, "A history, not a note", "Each allergy has a type, date and status, so it can be updated over time."]
    ] },
    { tab: "Appointment", img: "tm_appt", alt: "Appointment panel over the patient record: select doctor, date and time, and a choice of in person or video consultation.", spots: [
      [78, 15, "Doctor, date and time", "Three choices book a visit."],
      [78, 30, "In person or video", "The visit type is chosen when it is booked."],
      [89, 40, "Next step: label these", "Cancel and confirm are icons only. A labelled button would be clearer."]
    ] }
  ],
  features: [
    ["check", "Verified doctor sign-up", "Registration number, licence and identity are checked before a doctor sees a patient."],
    ["chart", "Two dashboards", "A home page for the day’s counts and a dashboard for appointments, patients and referrals."],
    ["search", "Search by mobile number", "The fastest way to find a patient at the desk."],
    ["pen", "Guided registration", "New and follow-up patients take different paths through the same form."],
    ["pulse", "Vitals with ranges", "Units, normal ranges and alerts beside each measurement."],
    ["alert", "Allergies with favourites", "Common allergies in one pick, with a dated history."],
    ["clock", "Appointments", "In person or video, booked from the record or the dashboard."],
    ["path", "Referrals", "Who referred each patient, and to whom, stays on the dashboard."],
    ["users", "Transplant module and meetings", "The transplant work sits next to the daily modules, not in a separate tool."]
  ],
  outcomes: [["layers", "One record", "Every module reads from the same patient record."], ["check", "Trust from the start", "Doctors are verified before they treat anyone."], ["clock", "Fewer repeat questions", "Information is entered once, at the step where it is known."]],
  next: [["eye", "Contrast", "White text on the orange buttons and on the green and orange quick actions is too faint. Darker fills would fix it."], ["type", "Labels", "Icon-only confirm and cancel buttons, and typos such as “Serach” and “Respiratry”, need a pass."], ["users", "Testing", "Sessions with doctors and nurses at the registration desk, timed against the paper process."]]
} as const;
/* ---------- Work journey: one chapter per job, oldest first. Work only, no education. ----------
   [year shown in dots, chapter name, role, organisation, place, dates, what happened, highlights, case study id or ""] */
export const JOURNEY = [
  ["2013", "First projects", "UI/UX designer and developer, internship", "Ayushmaan Technology", "", "2013", "Wireframes and high-fidelity prototypes for iOS, Android and web apps, built with the founders and engineers for international clients.", ["10+ projects", "iOS, Android and web"], ""],
  ["2013", "First interfaces", "UI/UX designer and UI developer", "Tri Network Ltd", "Chandigarh, India", "Apr 2013 – Sep 2015", "Designed and built Trideal.com, a marketplace connecting subscribers with local merchants through deals and coupons.", ["Marketplace", "Design and front-end code"], ""],
  ["2016", "Working across borders", "Senior product designer and UI developer", "Direct Dispatch Inc", "Remote", "Jan 2016 – Sep 2016", "Led experience design for the Direct Dispatch rebrand, with a team spread across countries.", ["Brand evolution", "B2B supply chain"], ""],
  ["2016", "Leading product design", "Product design lead, UI/UX", "AE Dimensions Pvt Ltd", "Delhi, India", "Oct 2016 – Jan 2020", "Managed UI design and UX development of AddLauncher.com, an AdTech marketplace for advertisers and publishers, plus other group products.", ["AdTech marketplace", "Three years, several products"], ""],
  ["2020", "Running a team", "Design head, UI/UX", "The GoldCube Inc", "Remote", "Feb 2020 – Aug 2020", "Led a team of seven on a FinTech product, working with IT, DevOps, network and security teams.", ["Team of 7", "iOS, Android and web"], ""],
  ["2020", "Design for a pandemic", "Design head, UI/UX", "QR Clear Inc", "Remote", "Sep 2020 – Jun 2022", "Led a team of five designing patient-facing software, Covid-19 tracking apps and dashboards.", ["Team of 5", "Health care"], "qclear"],
  ["2022", "Security for banks", "Manager, UI/UX", "Castellum Labs", "Hyderabad, India", "Jul 2022 – Mar 2024", "Led UX for cybersecurity products used by banks, institutions and enterprises.", ["Cybersecurity", "Banking and enterprise"], "watchout"],
  ["2024", "Health care, end to end", "Manager, UI/UX and lead product designer", "Acrannolife Genomics", "Freelance", "May 2024 – Jan 2026", "Designed and delivered an organ transplant management system for a Shark Tank–funded health care company, from doctor sign-up to the patient record.", ["Health care", "Design and React front end"], "tmlite"],
  ["2026", "Designing for AI", "Principal UX engineer", "OneCounsel Inc", "", "May 2026 – present", "Leading design and front-end work on AI products: the design system, design to code and accessibility.", ["AI products", "Design system", "Design to code"], ""]
] as const;

/* ---------- Cinkal: personalised video wishes from stars (2020) ---------- */
export const CK = {
  meta: [["user", "Role", "UI/UX designer"], ["play", "Industry", "Entertainment"], ["phone", "Platform", "Mobile app"], ["clock", "Year", "2020, Adobe XD and InVision"]],
  tldr: [
    ["alert", "The problem", "Fans want a personal moment with a star, often as a gift. Asking for one meant messages to managers that rarely got an answer."],
    ["user", "My part", "I designed the app’s flows and screens in Adobe XD and prototyped them in InVision: sign-up, star profiles, booking and payment."],
    ["play", "What I designed", "A booking app where a fan picks a star, writes what the video should say, pays and gets the wish."],
    ["flag", "Where it got to", "A complete, clickable prototype of the fan side of the app."]
  ],
  research: {
    note: "The Behance project shows the screens, not a study, so this reads as the assumptions the design was built on",
    questions: ["What would make a fan trust a new app with money for a star’s video?", "What does a fan need to know before they book?", "Who is the video really for?"],
    methods: [
      ["search", "Competitive review", "Celebrity video and fan booking apps of the time"],
      ["coins", "Payment review", "How Indian checkouts handle UPI, wallets, cards and EMI"],
      ["path", "Flow mapping", "From a star’s profile to a paid, confirmed request"],
      ["play", "Prototype walkthroughs", "The InVision prototype, stepped through end to end"]
    ],
    insights: [
      ["Most wishes are gifts: a birthday, an anniversary, a friend’s big day.", "The request starts with one question: is this for me, or for someone else? The form then asks only for the names that case needs."],
      ["People hesitate to pay an app they have never used.", "The price is on the button before you tap it, checkout is secured by Razorpay, and the familiar Indian options are all there: card, net banking, wallets, UPI and EMI."],
      ["Stars are not always taking requests.", "A star’s status is always visible. When they are away, booking is paused, not hidden, and ‘Notify me’ takes its place."],
      ["Most people sign in with their phone number.", "Mobile number and a one-time code come first, with automatic verification; email, Google and Facebook are there for everyone else."]
    ],
    test: "Next step: test the booking flow with fans buying a gift, timed from a star’s profile to a paid request."
  },
  personas: {
    note: "Proto-personas, drawn from the screens and the fans they were made for. Names and details are illustrative.",
    list: [
      { name: "Simran Kaur", initials: "SK", role: "College student, Ludhiana", moment: "Two days before her best friend’s birthday",
        quote: "It has to feel real, and it has to arrive before her birthday.",
        about: "She follows Punjabi film stars and YouTubers more closely than the news. Her best friend’s favourite actor is on Cinkal, and a video from him would beat any present she could afford.",
        facts: [["Age", "21"], ["Phone use", "Instagram, YouTube, UPI for everything"], ["Budget", "A few hundred rupees for a gift"]],
        goals: ["Book a wish for her friend in a few minutes", "Say exactly what the star should mention", "Pay with UPI, like everything else"],
        pains: ["Messaging stars’ managers and never hearing back", "Not knowing if a star still takes requests", "Long forms on a small screen"],
        needs: [["users", "‘For someone else’, with her name and her friend’s"], ["pen", "A box for instructions that says ‘be specific’"], ["coins", "UPI at checkout, and the price before she taps"]],
        metrics: ["Booked in under five minutes", "The video names her friend and the inside joke", "No surprise costs at checkout"] },
      { name: "Rohit Malhotra", initials: "RM", role: "Engineer working abroad", moment: "Late evening in Dubai, his parents’ anniversary next week",
        quote: "I’m paying from far away for someone at home. Show me it worked.",
        about: "He grew up on Punjabi cinema and wants his parents to get a wish from the actor they love. He pays from abroad and worries about cards, confirmations and whether anything actually happens.",
        facts: [["Age", "34"], ["Lives", "Away from home, family in Punjab"], ["Pays with", "International card"]],
        goals: ["Send a surprise to his parents from abroad", "Pay safely with a card", "Know the request went through"],
        pains: ["Unclear payment pages that might fail halfway", "No confirmation after paying", "Errors that only say ‘invalid’"],
        needs: [["lock", "A checkout that names who secures it"], ["phone", "Country code on the phone field"], ["check", "A clear ‘request received’ with what happens next"]],
        metrics: ["Paid on the first try", "A confirmation he can trust", "His parents get the video on the day"] },
      { name: "Jas Gill", initials: "JG", role: "Punjabi YouTuber and actor", moment: "Between two shoots, phone full of messages",
        quote: "I love doing these, but not from my DMs at two in the morning.",
        about: "He has a large, loyal following and gets asked for shout-outs every day. He wants to say yes to the ones he can do well, be paid fairly, and stop answering requests one message at a time.",
        facts: [["Following", "Large, mostly on YouTube and TikTok"], ["Records", "On his phone, between shoots"], ["Offers", "Video wishes and other paid services"]],
        goals: ["Take requests only when he has time", "Get clear instructions for each video", "Offer more than one kind of service"],
        pains: ["Requests scattered across DMs", "Vague asks he cannot act on", "No simple way to pause when he is busy"],
        needs: [["clock", "An active or away status fans can see"], ["doc", "Requests with names and instructions in one place"], ["layers", "Priced services beyond a video wish"]],
        metrics: ["Fewer requests he has to turn down", "Every request has what he needs to record", "Steady paid requests without DMs"] }
    ]
  },
  flow: [
    ["profile", "Star profile", "Everything a fan needs before booking: who the star is, whether they are taking requests, and what a wish costs.", "Star profile with a play button, Follow, category tags, location, Active status, About, Book a video for Rs. 499 and Book other services."],
    ["request", "Your request", "One question first: for you or for someone else. The form changes to ask only for the names that case needs.", "Request form with a For me or For others choice, name fields, instructions and a coupon code, and a Book now button."],
    ["checkout", "Checkout", "The total at the top, the phone number and email to send the video to, and who secures the payment.", "Checkout for Rs. 699 with phone and email fields, secured by Razorpay, and a Proceed button."],
    ["pay", "Pay", "Every way people in India pay, one tap each: card, net banking, wallets, UPI and EMI.", "Payment options: card, net banking, wallet, UPI and EMI, with a Proceed button."],
    ["done", "Request sent", "A clear end: the request is in, and the fan knows the star’s team will be in touch.", "Request submitted successfully, with a check mark."]
  ],
  features: [
    ["user", "Star profiles", "A video intro, tags, location, availability, a short bio and the star’s top videos."],
    ["play", "Book a video", "A personal wish for you or someone else, with your own instructions."],
    ["layers", "Other services", "Priced services beyond a wish, each with a special request box."],
    ["tag", "Coupons", "A coupon field that checks the code as you type it."],
    ["coins", "Payments", "Razorpay checkout with card, net banking, wallets, UPI and EMI."],
    ["phone", "Phone-first sign-in", "Mobile and one-time code, verified automatically, plus email, Google and Facebook."],
    ["bell", "Notify me", "When a star is away, fans can ask to hear when they are back."],
    ["compass", "Explore and events", "Tabs to discover stars and live events alongside the home feed."]
  ],
  next: [
    ["alert", "Errors in place, not in pop-ups", "‘Invalid email’ and ‘Invalid phone number’ open as alerts. They belong under the field, saying how to fix it."],
    ["type", "Sentence case buttons", "BOOK NOW and PROCEED in capitals shout. ‘Book this wish for Rs. 499’ says what happens and what it costs."],
    ["clock", "A clearer away state", "‘In Active’ reads as one word. ‘Not taking requests right now’ says it plainly, beside the Notify me button."],
    ["doc", "Real service descriptions", "The services list still shows placeholder text; each service needs a line saying what the fan gets."]
  ]
} as const;

export const NV = {
  url: "https://amanthakur.github.io/Neev/",
  repo: "https://github.com/amanthakur/Neev",
  meta: [["user", "Role", "Designer and developer"], ["layers", "Type", "Design system, open source"], ["code", "Built with", "React 19 and plain CSS"], ["clock", "Year", "2026, MIT licence"]],
  tldr: [
    ["alert", "The problem", "Most component kits stop at forms and tables. AI products also need thinking traces, sources, approvals and agent runs, and teams rebuild them every time."],
    ["user", "My part", "Everything: the tokens, every component and doc page, the brand, the four characters and the film."],
    ["layers", "What I made", "A React design system with 13 foundation pages and 194 component pages in 12 groups, 61 of them for AI."],
    ["flag", "Where it got to", "Public and free under the MIT licence. Install it from GitHub with one command."]
  ],
  groups: [["AI", 61], ["Forms and inputs", 33], ["Text and data", 24], ["Primitives", 16], ["Overlays", 12], ["Layout and structure", 10], ["Images and icons", 9], ["Navigation", 8], ["Labels", 7], ["Messages", 6], ["Status", 5], ["Loading", 3]],
  research: {
    note: "Neev is my own project, so this reads as what I checked and what each finding changed, not a formal study",
    questions: ["What do teams building AI products need that common kits leave out?", "Why do teams stop using a design system they adopted?", "How do I keep it accessible as it grows?"],
    methods: [
      ["layers", "Component audit", "Every part of this portfolio’s own design system, which Neev grew out of"],
      ["search", "Kit review", "Popular React kits, checked for AI patterns such as sources and approvals"],
      ["check", "Accessibility testing", "axe on every component, then a keyboard-only walk through each one"],
      ["work", "Building real screens", "Dashboard, AI chat, agent runs and voice agent screens, built only from Neev"]
    ],
    insights: [
      ["Most kits stop at forms and tables. AI products also need thinking traces, sources, approvals and agent runs.", "AI became the largest group in Neev: 61 of its 194 pages."],
      ["Teams drop a system they can’t restyle without fighting it.", "Styles are plain CSS in a cascade layer, so a team’s own CSS always wins."],
      ["Accessibility slips when it is checked at the end.", "Every component is tested with axe, and text meets WCAG AA contrast in light and dark."],
      ["A demo nobody can copy from is only a picture.", "Every page has a live demo, the code behind it and notes on accessibility."]
    ],
    test: "Next step: watch two teams install Neev and build their first screen, and time it."
  },
  personas: {
    note: "Proto-personas for the people Neev is built for. Names and details are illustrative.",
    list: [
      { name: "Neha Arora", initials: "NA", role: "Front-end engineer at a startup", moment: "Monday, a dashboard due on Friday",
        quote: "I need parts that already work with a keyboard, not a weekend of ARIA.",
        about: "She is the only front-end engineer on a team of six. She can build anything, but not everything this week, and she has shipped a menu that trapped focus before.",
        facts: [["Stack", "React, TypeScript, Vite"], ["Team", "Six people, no designer full time"], ["Worries about", "Accessibility bugs found by customers"]],
        goals: ["Ship a dashboard with charts and a data table this week", "Change the colours to the brand without forking anything", "Trust that menus and dialogs work by keyboard"],
        pains: ["Kits that need a theme provider to change one colour", "Components that pass a demo but fail a screen reader", "Copying code from docs that doesn’t match the demo"],
        needs: [["code", "Code next to every live demo"], ["pen", "Plain CSS she can override"], ["check", "Accessibility notes on each page"]],
        metrics: ["First screen built in a day", "No accessibility bugs reported after launch", "Brand colours changed in one file"] },
      { name: "Karan Mehta", initials: "KM", role: "Product designer on an AI feature", moment: "Turning a chat prototype into a product",
        quote: "The model is the easy part. Showing people what it did is the hard part.",
        about: "He designed an assistant that searches documents and drafts replies. Now it has to show its sources, ask before it acts, and say when it isn’t sure, and none of that is in the kit his team uses.",
        facts: [["Works in", "Figma, then reviews in the browser"], ["Product", "An assistant for support teams"], ["Asked for", "Sources, approvals, a stop button"]],
        goals: ["Show what the AI is doing while it works", "Let people approve actions before they happen", "Keep AI screens consistent with the rest of the product"],
        pains: ["Inventing a thinking trace from scratch for every feature", "Approval steps that look different on every screen", "Engineers rebuilding his specs by eye"],
        needs: [["spark", "Ready AI patterns: thinking, sources, approvals"], ["layers", "The same tokens as the rest of the product"], ["play", "Full example screens to start from"]],
        metrics: ["AI screens built from existing parts", "Every action that reaches people asks first", "Design and build match on the first review"] },
      { name: "Fatima Sheikh", initials: "FS", role: "Solo founder", moment: "Evenings, building an AI tool for clinics",
        quote: "I can’t afford a design team, but my customers still expect it to look right.",
        about: "She writes the code herself and has no designer. She wants something that looks finished, works in dark mode, and doesn’t cost money or lock her in.",
        facts: [["Budget", "Free tools only, for now"], ["Users", "Small clinics, often on old laptops"], ["Needs to", "Look trustworthy on day one"]],
        goals: ["Look professional without a designer", "Support light and dark from the start", "Keep the licence simple"],
        pains: ["Paid kits she can’t justify yet", "Themes that break in dark mode", "Motion that makes some users feel unwell"],
        needs: [["coins", "Free, under the MIT licence"], ["moon", "Light and dark that both pass contrast"], ["pause", "Motion that stops for people who ask for less"]],
        metrics: ["A working screen in an evening", "No contrast failures in either theme", "No licence questions from customers"] }
    ]
  },
  features: [
    ["pen", "Written from scratch", "Menus, tabs, the data table and the charts are built in-house, with no other component library underneath."],
    ["code", "Plain CSS you can change", "Styles sit in a cascade layer, so your own CSS always wins."],
    ["moon", "Light and dark", "Text meets WCAG AA contrast in both themes."],
    ["check", "Tested with axe", "Every component, plus a keyboard-only walk through each one."],
    ["pause", "Motion that stops", "Animation stops for people who ask for less."],
    ["doc", "Docs you can copy from", "A live demo, the code and accessibility notes on every page."],
    ["spark", "AI patterns", "Chat, agents, voice, approvals, sources and thinking traces."],
    ["work", "Full example screens", "Dashboard, finance, AI chat, agent runs, voice agent, settings, billing and sign-in."]
  ],
  next: [
    ["tag", "Version numbers and a changelog", "The site shows no version yet. Teams need to know what changed before they update."],
    ["pen", "A Figma library from the same tokens", "So designers and engineers start from the same colours, type and spacing."],
    ["users", "Tested with real teams", "Watch teams install it and build a first screen, then fix what slows them down."],
    ["globe", "Right-to-left layouts", "Check every component in Arabic and Urdu before calling it done."]
  ]
} as const;
