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
    blurb: "One portal that takes doctors and patients through the transplant process, step by step." }
] as const;
export const INDUSTRIES = [
  ["shield", "Cybersecurity"], ["pulse", "Health care"], ["coins", "FinTech"],
  ["megaphone", "AdTech"], ["tag", "Marketplaces"], ["truck", "Supply chain"],
  ["bus", "Transportation"], ["scale", "Legal software"]
] as const;
export const ROLES = [
  ["Principal UX engineer", "OneCounsel Inc", "May 2026 – present", "", "I lead design and front-end work on AI products: UX engineering, the design system and component library, design-to-code workflows and accessibility. I work with product, engineering and design to keep the experience consistent and turn complex requirements into products people can use."],
  ["Manager, UI/UX and lead product designer", "Acrannolife Genomics (freelance)", "May 2024 – Jan 2026", "", "Designed and delivered an end-to-end organ transplant management system for a Shark Tank–funded health care company. Worked with the founders and engineers as design lead, with hands-on front-end work in React, and digital and marketing design."],
  ["Manager, UI/UX", "Castellum Labs", "Jul 2022 – Mar 2024", "Hyderabad, India", "Driving UX for cybersecurity solutions offered to banking, institutional and enterprise clients. Managing design for digital footprint, marketing campaigns and group company projects."],
  ["Design head, UI/UX", "QR Clear Inc", "Sep 2020 – Jun 2022", "Remote", "Led a 5-person digital team designing software for patient usability, Covid-19 tracking apps and dashboard solutions."],
  ["Design head, UI/UX", "The GoldCube Inc", "Feb 2020 – Aug 2020", "Remote", "Led a 7-member digital team on a FinTech product with IT, DevOps, network and cybersecurity teams. Launched dashboards and panels across iOS, Android and web."],
  ["Product design lead, UI/UX", "AE Dimensions Pvt Ltd", "Oct 2016 – Jan 2020", "Delhi, India", "Managed UI design and UX development of AddLauncher.com, an AdTech marketplace for advertisers and publishers, plus other group products."],
  ["Senior product designer and UI developer", "Direct Dispatch Inc", "Jan 2016 – Sep 2016", "Remote", "Experience design lead for the Direct Dispatch brand evolution with a cross-functional, cross-cultural team. Managed digital footprint and B2B supply chain branding."],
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
  ["2016", "Working across borders", "Senior product designer and UI developer", "Direct Dispatch Inc", "Remote", "Jan 2016 – Sep 2016", "Led experience design for the Direct Dispatch brand evolution with a cross-functional, cross-cultural team.", ["Brand evolution", "B2B supply chain"], ""],
  ["2016", "Leading product design", "Product design lead, UI/UX", "AE Dimensions Pvt Ltd", "Delhi, India", "Oct 2016 – Jan 2020", "Managed UI design and UX development of AddLauncher.com, an AdTech marketplace for advertisers and publishers, plus other group products.", ["AdTech marketplace", "Three years, several products"], ""],
  ["2020", "Running a team", "Design head, UI/UX", "The GoldCube Inc", "Remote", "Feb 2020 – Aug 2020", "Led a 7-member digital team on a FinTech product, working with IT, DevOps, network and cybersecurity teams.", ["Team of 7", "iOS, Android and web"], ""],
  ["2020", "Design for a pandemic", "Design head, UI/UX", "QR Clear Inc", "Remote", "Sep 2020 – Jun 2022", "Led a 5-person team designing for patient usability, Covid-19 tracking apps and dashboards.", ["Team of 5", "Health care"], "qclear"],
  ["2022", "Security for banks", "Manager, UI/UX", "Castellum Labs", "Hyderabad, India", "Jul 2022 – Mar 2024", "Drove UX for cybersecurity products used by banking, institutional and enterprise clients.", ["Cybersecurity", "Banking and enterprise"], "watchout"],
  ["2024", "Health care, end to end", "Manager, UI/UX and lead product designer", "Acrannolife Genomics", "Freelance", "May 2024 – Jan 2026", "Designed and delivered an organ transplant management system for a Shark Tank–funded health care company, from doctor sign-up to the patient record.", ["Health care", "Design and React front end"], "tmlite"],
  ["2026", "Designing for AI", "Principal UX engineer", "OneCounsel Inc", "", "May 2026 – present", "Leading design and front-end work on AI products: the design system, design to code and accessibility.", ["AI products", "Design system", "Design to code"], ""]
] as const;
