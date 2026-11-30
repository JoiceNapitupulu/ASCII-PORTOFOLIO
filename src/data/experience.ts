export interface ExperienceEntry {
  index: string;
  category: "professional" | "leadership";
  role: string;
  organization: string;
  unit?: string;
  period: string;
  location?: string;
  highlights: string[];
  tags: string[];
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    index: "01",
    category: "professional",
    role: "Fullstack Developer & Business Process Intern",
    organization: "PPATK",
    unit: "HR Bureau (BERMAKNA)",
    period: "Jul 2026 – Aug 2026",
    location: "Jakarta, Indonesia",
    highlights: [
      "Co-developed the fullstack redesign of PPATK's Internship & Research Registration Portal (MagangPenelitianPPATK), migrating from legacy LimeSurvey forms to a structured Laravel web application using MVC, Service, and Repository patterns.",
      "Engineered a 6-step applicant registration flow, real-time selection tracking (submission, verification, interview, acceptance), and an HR Administrator Dashboard backed by a 14-table PostgreSQL database managed via Laravel Migrations and pgAdmin 4.",
      "Designed high-fidelity UI/UX mockups and interactive prototypes in Figma for the internal employee competency system (SIBANGKOM / SIMPATI), acting as a technical liaison translating operational requirements from HR Bureau (BERMAKNA) to IT Center (LOGIS).",
      "Standardized 27 internal administrative workflows from Excel documentation into structured BPMN diagrams using Bizagi Modeler to improve cross-unit operational clarity.",
    ],
    tags: ["Laravel", "PostgreSQL", "Figma", "Bizagi BPMN"],
  },
  {
    index: "02",
    category: "professional",
    role: "Google Student Ambassador (Top 100 / 800 Nationwide)",
    organization: "Google",
    unit: "Indonesia Campus Program",
    period: "Sep 2025 – Feb 2026",
    location: "Jakarta & North Sumatra",
    highlights: [
      "Ranked Top 100 out of 800 ambassadors nationwide for strong program execution and tech advocacy, earning an invitation to the national graduation event in Jakarta.",
      "Educated 120+ university students on AI-driven productivity by organizing 2 interactive workshops on NotebookLM and Gemini alongside bi-weekly digital education campaigns.",
    ],
    tags: ["Gemini", "NotebookLM", "Tech Advocacy", "Public Speaking"],
  },
  {
    index: "03",
    category: "leadership",
    role: "Head of Multimedia, PR & Publication",
    organization: "KPU IT Del 2026",
    unit: "MPM KM IT Del",
    period: "Oct 2026 – Present",
    location: "Laguboti, North Sumatra",
    highlights: [
      "Led a cross-disciplinary team of 5 division members across Information Systems, Informatics, and Software Engineering Technology to execute multimedia, PR, and publication initiatives for the 2026 campus election.",
      "Directed visual branding, campaign guideline dissemination, and debate publicity in close coordination with the core committee (BPH Inti) and cross-functional divisions.",
    ],
    tags: ["Leadership", "Brand Direction", "PR Strategy"],
  },
  {
    index: "04",
    category: "leadership",
    role: "Multimedia Division Member",
    organization: "HIMSI (Information Systems Student Association)",
    unit: "Institut Teknologi Del",
    period: "Jan 2026 – Present",
    location: "Laguboti, North Sumatra",
    highlights: [
      "Designed and produced visual graphics and promotional videos across digital platforms while collaborating with cross-functional teams to maintain a consistent brand identity.",
    ],
    tags: ["Visual Design", "Digital Media", "Brand Consistency"],
  },
  {
    index: "05",
    category: "leadership",
    role: "Secretary",
    organization: "Del Programming Club",
    unit: "Institut Teknologi Del",
    period: "Dec 2025 – Present",
    location: "Laguboti, North Sumatra",
    highlights: [
      "Managed administrative operations, meeting schedules, and comprehensive documentation to support technical workshops and student programming initiatives.",
    ],
    tags: ["Operations", "Documentation", "Tech Community"],
  },
];
