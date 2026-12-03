import type { DiscPattern } from "@/components/21st/disc-cascade-carousel";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectReview {
  source: string;
  quote: string;
  stars?: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  track: "engineering" | "design";
  category: "Fullstack" | "AI & Mobile" | "Systems & DB" | "UI/UX";
  year: string;
  role: string;
  organization: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: ProjectMetric[];
  tech: string[];
  galleryImages?: string[];
  galleryCaptions?: string[];
  liveUrl?: string;
  githubUrl?: string;
  discPattern: DiscPattern;
  discPalette: [string, string, string];
  discLabelStyle?: "arc" | "block";
  discReviews: ProjectReview[];
  visualTag: string;
}

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: "partyup",
    slug: "partyup",
    title: "PartyUp!",
    shortLabel: "PARTYUP!",
    track: "engineering",
    category: "Fullstack",
    year: "2026",
    role: "Project Leader & Frontend Developer",
    organization: "INVENTION Web Design Competition (Finalist)",
    summary:
      "An 8-bit RPG-themed teammate matchmaking and micro-networking platform built for IT students to form competition squads, showcase portfolios, and learn through gamified quests.",
    problem:
      "IT students struggle to find cross-role teammates (Hackers, Hipsters, Hustlers) with verified skills for hackathons and academic competitions.",
    solution:
      "Led a 3-person team to design and build an RPG Quest Board platform using Next.js 16 (App Router), React 19, and Tailwind CSS v4 with role-based matching, portfolio cards, and gamified quizzes.",
    highlights: [
      "Finalist at INVENTION 2026 Web Design Competition (Udayana University).",
      "Optimized asset loading with next/image & next/font for near-perfect Core Web Vitals.",
      "Conducted user research (N=30, 90% adoption intent), designed sitemaps & 7 user flows.",
      "Validated via Maze usability testing with 96% task completion and 90.7 SUS Score (Grade A).",
    ],
    metrics: [
      { label: "Lighthouse Desktop", value: "99 / 96 / 100 / 100" },
      { label: "Mobile Performance", value: "95 / 100" },
      { label: "Maze Completion", value: "96% (90.7 SUS)" },
    ],
    tech: ["Next.js 16", "React 19", "Tailwind CSS v4", "Figma", "Maze"],
    liveUrl: "https://partyup-seven.vercel.app",
    githubUrl: "https://github.com/JoiceNapitupulu/PartyUp",
    discPattern: "halftone",
    discPalette: ["#0D0D0D", "#D2FF00", "#F4F4F0"],
    discLabelStyle: "block",
    discReviews: [
      { source: "Lighthouse Audit", quote: "99 Performance · 100 Best Practices · 100 SEO", stars: 5 },
      { source: "Maze Usability", quote: "96% Task Completion & 90.7 SUS Grade A", stars: 5 },
    ],
    visualTag: "DISC-01 // RPG MATCHMAKING",
  },
  {
    id: "magang-ppatk",
    slug: "magang-penelitian-ppatk",
    title: "MagangPenelitianPPATK",
    shortLabel: "PPATK PORTAL",
    track: "engineering",
    category: "Fullstack",
    year: "2026",
    role: "Fullstack Developer & Business Process Intern",
    organization: "PPATK – HR Bureau (BERMAKNA)",
    summary:
      "Fullstack redesign of PPATK's official Internship & Research Registration Portal, migrating manual LimeSurvey forms into a structured Laravel web platform.",
    problem:
      "Legacy LimeSurvey forms lacked multi-stage tracking, structured validation, and centralized HR administrative visibility.",
    solution:
      "Co-developed a clean MVC, Service, and Repository architecture in Laravel backed by a 14-table PostgreSQL database with a 6-step applicant workflow and real-time HR Dashboard.",
    highlights: [
      "Engineered a 6-step applicant registration flow with live selection tracking (submission, verification, interview, acceptance).",
      "Designed and managed a 14-table PostgreSQL database via Laravel Migrations & pgAdmin 4.",
      "Standardized 27 internal administrative workflows from Excel into structured BPMN diagrams in Bizagi Modeler.",
      "Acted as technical liaison between HR Bureau (BERMAKNA) and IT Center (LOGIS).",
    ],
    metrics: [
      { label: "Database Schema", value: "14 PostgreSQL Tables" },
      { label: "Applicant Flow", value: "6 Tracked Stages" },
      { label: "Process Modeling", value: "27 BPMN Workflows" },
    ],
    tech: ["Laravel", "PHP", "PostgreSQL", "pgAdmin 4", "Bizagi BPMN"],
    discPattern: "rings",
    discPalette: ["#ECECE6", "#0D0D0D", "#E4032E"],
    discLabelStyle: "arc",
    discReviews: [
      { source: "Architecture", quote: "Clean MVC, Service & Repository Layers", stars: 5 },
      { source: "Process Standardization", quote: "27 HR Workflows Modeled in BPMN", stars: 5 },
    ],
    visualTag: "DISC-02 // ENTERPRISE PORTAL",
  },
  {
    id: "logbookta-fite",
    slug: "logbookta-fite",
    title: "LogBookTA-FITE",
    shortLabel: "LOGBOOK TA",
    track: "engineering",
    category: "Fullstack",
    year: "2026 – Present",
    role: "Project Leader & Fullstack Developer",
    organization: "Faculty of Informatics & Electrical Engineering (IT Del)",
    summary:
      "A web-based final project thesis logbook system digitizing student–advisor guidance records, progress verification, and academic workflow tracking.",
    problem:
      "Thesis supervision records across students and advisors relied on fragmented manual logs that were hard to audit and track across milestones.",
    solution:
      "Leading fullstack development with Laravel 11 and PHP, architecting modular backend services and planned REST API endpoints for scalable faculty-wide academic governance.",
    highlights: [
      "Digitizes end-to-end thesis consultation logs and advisor approval workflows.",
      "Built on Laravel 11 with modular service layers and structured Blade views.",
      "Designed with planned REST API integration for future mobile/portal extensions.",
    ],
    metrics: [
      { label: "Target Faculty", value: "FITE IT Del" },
      { label: "Backend Stack", value: "Laravel 11 / PHP" },
      { label: "Status", value: "Active Development" },
    ],
    tech: ["Laravel 11", "PHP", "Blade", "MySQL", "REST API"],
    githubUrl: "https://github.com/JoiceNapitupulu/LogBookTA-FITE",
    discPattern: "stripes",
    discPalette: ["#141518", "#EAEAE2", "#2A5D8F"],
    discLabelStyle: "block",
    discReviews: [
      { source: "Academic Workflow", quote: "Structured Student–Advisor Guidance Tracking", stars: 5 },
      { source: "Backend Design", quote: "Modular Laravel 11 & Planned REST API", stars: 5 },
    ],
    visualTag: "DISC-03 // ACADEMIC SYSTEM",
  },
  {
    id: "foxio",
    slug: "foxio",
    title: "Foxio",
    shortLabel: "FOXIO APP",
    track: "engineering",
    category: "AI & Mobile",
    year: "2026",
    role: "Mobile & Backend Developer",
    organization: "Open-Source Productivity App",
    summary:
      "Offline-first Todo, Habit Tracker, and Focus Timer mobile app crafted around a calm, low-stress 'Cozy Fox Paper' experience with optional self-hosted sync.",
    problem:
      "Most productivity apps overwhelm users with cloud lock-in, noisy notifications, and high-friction onboarding.",
    solution:
      "Built an offline-first Flutter/Dart Android experience featuring an interactive Mini Fox companion, local persistence, and optional self-hosted SQLite or SQL Server Express sync.",
    highlights: [
      "100% functional offline on Android without mandatory accounts or external servers.",
      "Combines daily tasks, habit streaks, and focus timer inside a calm paper-inspired UI.",
      "Supports optional self-hosted backend via lightweight SQLite or SQL Server Express.",
    ],
    metrics: [
      { label: "Architecture", value: "100% Offline-First" },
      { label: "Client Stack", value: "Flutter / Dart" },
      { label: "Sync Options", value: "SQLite / SQL Server" },
    ],
    tech: ["Dart", "Flutter", "SQLite", "SQL Server Express"],
    galleryImages: [
      "/projects/foxio/hero_showcase.png",
      "/projects/foxio/01_home.png",
      "/projects/foxio/02_focus.png",
      "/projects/foxio/03_stats.png",
      "/projects/foxio/04_shop.png",
      "/projects/foxio/05_onboarding.png",
    ],
    galleryCaptions: [
      "App Showcase — Cozy Fox Paper UI",
      "Home & Mini Fox — Tasks, Habits & 3D/2D Mascot",
      "Focus Timer — Pomodoro 15/25/45 min + Chime",
      "Stats & Growth — Level, Streak & 7-Day Chart",
      "Mini Fox Shop & Badges — 4 3D Accessories & 7 Badges",
      "Onboarding — 3-Slide Introduction",
    ],
    githubUrl: "https://github.com/JoiceNapitupulu/Foxio",
    discPattern: "sunburst",
    discPalette: ["#F2E3C6", "#D2452B", "#141414"],
    discLabelStyle: "arc",
    discReviews: [
      { source: "Product Philosophy", quote: "Grow your day, one task at a time", stars: 5 },
      { source: "Local-First Sync", quote: "Works offline or with self-hosted SQLite", stars: 5 },
    ],
    visualTag: "DISC-04 // OFFLINE MOBILE",
  },
  {
    id: "nongkrong-zip",
    slug: "nongkrong-zip",
    title: "Nongkrong.zip",
    shortLabel: "NONGKRONG.ZIP",
    track: "engineering",
    category: "AI & Mobile",
    year: "2026",
    role: "Fullstack & AI Engineer",
    organization: "Brutalist AI Hangout Recommender",
    summary:
      "A brutalist AI web assistant for discovering Jakarta hangout spots, hidden gems, listening bars, and art spaces using RAG over a curated local dataset and Google Maps.",
    problem:
      "Generic LLM recommendations often hallucinate closed venues or miss hyper-local Jakarta 'skena' spots matching a specific mood.",
    solution:
      "Implemented a local-dataset Retrieval-Augmented Generation (RAG) pipeline with Gemini AI paired with interactive Google Maps pin visualization and saved chat/favorite sessions.",
    highlights: [
      "Conversational AI assistant tailored to mood prompts (deep talk, mellow, gigs, art spaces).",
      "Grounded local RAG architecture prevents hallucinations and reduces API token usage.",
      "Direct interactive pin plotting on Google Maps with session history & favorites.",
    ],
    metrics: [
      { label: "AI Pipeline", value: "Local RAG + Gemini" },
      { label: "Map Engine", value: "Google Maps Pins" },
      { label: "Aesthetic", value: "Neo-Brutalist UI" },
    ],
    tech: ["TypeScript", "Gemini AI", "RAG", "Google Maps API"],
    githubUrl: "https://github.com/JoiceNapitupulu/Nongkrong.zip",
    discPattern: "mosaic",
    discPalette: ["#0F0F0F", "#F4F4F0", "#D2FF00"],
    discLabelStyle: "block",
    discReviews: [
      { source: "Zero Hallucination", quote: "Grounded Local Jakarta Curated Dataset", stars: 5 },
      { source: "Spatial UX", quote: "Instant Chat-to-Map Pin Visualization", stars: 5 },
    ],
    visualTag: "DISC-05 // AI + RAG MAPS",
  },
  {
    id: "andalitrack",
    slug: "andalitrack",
    title: "AndaliTrack",
    shortLabel: "ANDALITRACK",
    track: "engineering",
    category: "Fullstack",
    year: "2026",
    role: "Frontend & Product Developer",
    organization: "Lake Toba B2B Agri-Tech Portal",
    summary:
      "B2B supply-chain traceability and price transparency platform connecting buyers directly with authentic Andaliman spice farmers around Lake Toba.",
    problem:
      "Traditional spice distribution obscures harvest origin, quality grading, and fair farm-gate pricing for regional Andaliman producers.",
    solution:
      "Built a responsive TypeScript, React 19, and Tailwind CSS v4 portal surfacing batch provenance, farm-gate price breakdowns, and B2B procurement workflows.",
    highlights: [
      "Batch-level traceability highlighting origin and authenticity from Lake Toba farmers.",
      "Transparent B2B pricing breakdown built for fair agricultural commerce.",
      "Fast Vite + React 19 + TypeScript single-page experience.",
    ],
    metrics: [
      { label: "Domain", value: "B2B Traceability" },
      { label: "Region", value: "Lake Toba Farmers" },
      { label: "Stack", value: "React 19 + TS + Vite" },
    ],
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4"],
    githubUrl: "https://github.com/JoiceNapitupulu/AndaliTrack",
    discPattern: "horizon",
    discPalette: ["#D9E3DF", "#16443F", "#E8572B"],
    discLabelStyle: "arc",
    discReviews: [
      { source: "Regional Impact", quote: "Direct Transparency for Lake Toba Farmers", stars: 5 },
      { source: "Frontend Stack", quote: "React 19 + TypeScript + Tailwind v4", stars: 5 },
    ],
    visualTag: "DISC-06 // B2B TRACEABILITY",
  },
  {
    id: "cis-architecture",
    slug: "cis-it-del-architecture",
    title: "CIS IT Del Systems",
    shortLabel: "CIS SYSTEMS",
    track: "engineering",
    category: "Systems & DB",
    year: "2025 – 2026",
    role: "System Analyst, DB Designer & SQL Developer",
    organization: "CIS Institut Teknologi Del",
    summary:
      "Comprehensive system analysis & database engineering suite covering the Room Permit Information System (52-page SyRS) and Dormitory & Student Affairs 3NF Database (18 tables).",
    problem:
      "Manual room permit approvals exceeded 24 hours without conflict checking, while dormitory attendance, permits, violations, and SKKM credits lacked unified relational integrity.",
    solution:
      "Authored To-Be BPMN workflows, UML Class/Sequence diagrams, DFD Level 2, and Figma prototypes (cutting service time >24h → ~13 min), plus an 18-table 3NF MS SQL Server schema with 5 Views, a scalar Function, and a Stored Procedure.",
    highlights: [
      "Co-authored a 52-page System Requirement Specification (SyRS) with Requirement Traceability Matrix.",
      "Projected room permit processing reduced from >24 hours to ~13 minutes via automated conflict checks.",
      "Modeled 5 campus operational modules (Attendance, Overnight/Exit Permits, Violations, SKKM) into 18 3NF tables.",
      "Implemented fn_TotalKreditSKKM, sp_GetIzinKeluarByStatus, 5 SQL Views, and complex multi-table JOINs in SSMS.",
    ],
    metrics: [
      { label: "Service Speedup", value: ">24h → ~13 min" },
      { label: "Relational Schema", value: "18 Tables (3NF)" },
      { label: "SyRS Spec", value: "52 Pages + BPMN" },
    ],
    tech: ["MS SQL Server (SSMS)", "T-SQL", "Bizagi BPMN", "UML / DFD", "Figma"],
    discPattern: "eclipse",
    discPalette: ["#1B1D1F", "#E9E6DF", "#95C4EB"],
    discLabelStyle: "block",
    discReviews: [
      { source: "Service Impact", quote: "Projected Turnaround Cut From >24h to ~13m", stars: 5 },
      { source: "SQL Engineering", quote: "18-Table 3NF + Scalar Function & Stored Proc", stars: 5 },
    ],
    visualTag: "DISC-07 // SYRS & 3NF SQL",
  },
  {
    id: "sora",
    slug: "sora",
    title: "Sora (Samosir E-Boat)",
    shortLabel: "SORA E-BOAT",
    track: "design",
    category: "UI/UX",
    year: "2025",
    role: "UX/UI Designer & Frontend Developer",
    organization: "Final Course Project & Tech Dev",
    summary:
      "Mobile application platform designed to provide tourists with a seamless, practical, and transparent way to book and pay for water transportation in the Samosir region of Lake Toba.",
    problem:
      "Tourists previously had to visit docks physically and wait in long lines without knowing whether boats were available.",
    solution:
      "Designed an end-to-end mobile booking flow with live vessel schedules, transparent pricing, e-boarding, and a responsive TypeScript implementation.",
    highlights: [
      "Mapped end-to-end traveler pain points from dock arrival to water boarding.",
      "Built mobile booking screens covering route discovery, vessel availability, and digital payment.",
      "Implemented responsive TypeScript prototype backed by structured business plan.",
    ],
    metrics: [
      { label: "Domain", value: "Lake Toba Mobility" },
      { label: "Focus", value: "Queue Elimination" },
      { label: "Deliverable", value: "UX/UI + TypeScript" },
    ],
    tech: ["Figma", "TypeScript", "UI/UX Research"],
    galleryImages: [
      "/designs/sora-app.png",
      "/designs/sora-1.png",
      "/designs/sora-2.png",
    ],
    githubUrl: "https://github.com/JoiceNapitupulu/Boat-Rental",
    discPattern: "horizon",
    discPalette: ["#16443F", "#F4F4F0", "#95C4EB"],
    discLabelStyle: "arc",
    discReviews: [
      { source: "Case Study", quote: "Digitalizing Lake Toba's Water Transportation", stars: 5 },
      { source: "Prototype", quote: "Real-Time Dock Availability & Booking", stars: 5 },
    ],
    visualTag: "DISC-08 // UI/UX CASE STUDY",
  },
  {
    id: "scholarsave",
    slug: "scholarsave",
    title: "ScholarSave",
    shortLabel: "SCHOLARSAVE",
    track: "design",
    category: "UI/UX",
    year: "2025",
    role: "Product Designer & Business Strategist",
    organization: "Gemastik XVIII ICT Business Development",
    summary:
      "Exclusive Student Discount Platform developed at Institut Teknologi Del for Gemastik XVIII, transforming verified student status into everyday savings and curated merchant privileges.",
    problem:
      "University students often lack a unified platform connecting verified student status with curated discounts and semester budgeting tools.",
    solution:
      "Crafted a mobile fintech & student privilege product pairing clean discount discovery, verified student badges, and instant voucher redemption with an ICT business plan.",
    highlights: [
      "Developed at Institut Teknologi Del for the Gemastik XVIII ICT Business Development competition.",
      "Clear card-based visual hierarchy for student discount browsing and voucher redemption.",
      "Paired user-centric Figma prototypes with a full sustainable business model.",
    ],
    metrics: [
      { label: "Competition", value: "Gemastik XVIII" },
      { label: "Deliverable", value: "UX/UI + Biz Plan" },
      { label: "Platform", value: "Mobile iOS/Android" },
    ],
    tech: ["Figma", "Design Systems", "Business Modeling"],
    galleryImages: [
      "/designs/scholarsave-app.png",
      "/designs/scholarsave-1.png",
      "/designs/scholarsave-2.png",
    ],
    discPattern: "rings",
    discPalette: ["#304598", "#C1FE00", "#F7F2EB"],
    discLabelStyle: "block",
    discReviews: [
      { source: "Gemastik XVIII", quote: "Transforming Student Status Into Tangible Privilege", stars: 5 },
      { source: "Product UX", quote: "Curated Discounts & Smart Savings Flow", stars: 5 },
    ],
    visualTag: "DISC-09 // UI/UX CASE STUDY",
  },
  {
    id: "whoosh",
    slug: "whoosh",
    title: "WHOOSHH",
    shortLabel: "WHOOSHH",
    track: "design",
    category: "UI/UX",
    year: "2025",
    role: "UI/UX Designer",
    organization: "High-Speed Train Booking Mobile Concept",
    summary:
      "Mobile application concept designed to simplify high-speed train booking in Indonesia, combining a modern Sage Green aesthetic with a paperless checkout flow under 3 minutes.",
    problem:
      "Multi-step transit booking apps create unnecessary cognitive friction during rush-hour ticket purchases.",
    solution:
      "Streamlined route selection, seat picking, and e-ticket generation into a clean, calming Sage Green mobile journey targeting sub-3-minute completion.",
    highlights: [
      "Engineered quick route selection and seat reservation for sub-3-minute ticket booking.",
      "Calming Sage Green visual system minimizing visual clutter on mobile screens.",
      "High-contrast paperless e-ticket pass built for fast station gate scanning.",
    ],
    metrics: [
      { label: "Booking Target", value: "< 3 Minutes" },
      { label: "Aesthetic", value: "Sage Green UI" },
      { label: "Experience", value: "Paperless E-Ticket" },
    ],
    tech: ["Figma", "User Flows", "Mobile Prototyping"],
    galleryImages: [
      "/designs/whoosh-app.png",
      "/designs/whoosh-1.png",
      "/designs/whoosh-2.png",
    ],
    discPattern: "stripes",
    discPalette: ["#273B33", "#C1FE00", "#F7F2EB"],
    discLabelStyle: "arc",
    discReviews: [
      { source: "Speed Target", quote: "Book High-Speed Rail Tickets Under 3 Minutes", stars: 5 },
      { source: "Visual Design", quote: "Quick, Intuitive, and Paperless Travel UX", stars: 5 },
    ],
    visualTag: "DISC-10 // UI/UX CASE STUDY",
  },
  {
    id: "joydee",
    slug: "joydee",
    title: "JoyDee",
    shortLabel: "JOYDEE",
    track: "design",
    category: "UI/UX",
    year: "2025",
    role: "UI/UX Designer",
    organization: "Mobile Product Exploration",
    summary:
      "A sweet digital experience exploration — premium dessert shop mobile app concept pairing minimalist UI, soft warm palettes, and personalized discovery.",
    problem:
      "Everyday food & dessert ordering apps often feel visually noisy and overwhelming on compact mobile screens.",
    solution:
      "Designed a warm, minimalist dessert ordering flow greeting users personally ('Hi, Rafayel!') and highlighting 'Our Top Picks' and 'What's New?' through reusable Figma components.",
    highlights: [
      "Personalized home discovery ('Hi, Rafayel!') guiding quick dessert selection.",
      "Consistent reusable component library across home, customization, and checkout screens.",
      "Generous whitespace keeping dessert visuals as the centerpiece.",
    ],
    metrics: [
      { label: "Concept", value: "Dessert Shop App" },
      { label: "System", value: "Figma Components" },
      { label: "UX Style", value: "Minimalist & Soft" },
    ],
    tech: ["Figma", "Component Library", "Prototyping"],
    galleryImages: [
      "/designs/joydee-app.png",
      "/designs/joydee-1.png",
      "/designs/joydee-2.png",
    ],
    discPattern: "mosaic",
    discPalette: ["#4B2C3E", "#FF1F9F", "#F7F2EB"],
    discLabelStyle: "block",
    discReviews: [
      { source: "UI Exploration", quote: "A Sweet Minimalist Digital Experience", stars: 5 },
      { source: "Flow Design", quote: "Seamless Discovery-to-Checkout Rhythm", stars: 5 },
    ],
    visualTag: "DISC-11 // UI/UX CASE STUDY",
  },
];
