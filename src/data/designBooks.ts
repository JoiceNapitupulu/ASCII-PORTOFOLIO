export interface DesignHighlight {
  label: string;
  text: string;
}

export interface DesignBook {
  id: string;
  volume: string;
  title: string;
  subtitle: string;
  category: "UI/UX" | "Graphic Design";
  year: string;
  organization: string;
  role: string;
  coverImage: string;
  galleryImages: string[];
  spineBg: string;
  spineInk: string;
  accentColor: string;
  overview: string;
  highlights: DesignHighlight[];
  tools: string[];
  githubUrl?: string;
}

export const DESIGN_BOOKS: DesignBook[] = [
  {
    id: "sora",
    volume: "VOL. 01",
    title: "Sora (Samosir E-Boat)",
    subtitle: "Digitalizing Lake Toba's Water Transportation",
    category: "UI/UX",
    year: "2025",
    organization: "Final Course Project & Tech Dev",
    role: "UX/UI Designer & Frontend Developer",
    coverImage: "/designs/sora-app.png",
    galleryImages: [
      "/designs/sora-app.png",
      "/designs/sora-1.png",
      "/designs/sora-2.png",
    ],
    spineBg: "#16443F",
    spineInk: "#F7F2EB",
    accentColor: "#95C4EB",
    overview:
      "Created as a final course project, Sora (Samosir E-Boat) is a mobile application platform designed to provide tourists with a seamless, practical, and transparent way to book and pay for water transportation in the Samosir region of Lake Toba.",
    highlights: [
      {
        label: "Problem Solved",
        text: "Eliminates physical dock queues where tourists previously waited without knowing real-time boat availability.",
      },
      {
        label: "User Flow",
        text: "End-to-end digital reservation covering route discovery, vessel schedules, transparent fares, and e-boarding.",
      },
      {
        label: "Implementation",
        text: "Translated high-fidelity UI/UX prototypes into a responsive TypeScript web implementation.",
      },
    ],
    tools: ["Figma", "TypeScript", "UI/UX Research"],
    githubUrl: "https://github.com/JoiceNapitupulu/Boat-Rental",
  },
  {
    id: "scholarsave",
    volume: "VOL. 02",
    title: "ScholarSave",
    subtitle: "Exclusive Student Discount Platform",
    category: "UI/UX",
    year: "2025",
    organization: "Gemastik XVIII ICT Business Development",
    role: "Product Designer & Business Strategist",
    coverImage: "/designs/scholarsave-app.png",
    galleryImages: [
      "/designs/scholarsave-app.png",
      "/designs/scholarsave-1.png",
      "/designs/scholarsave-2.png",
    ],
    spineBg: "#304598",
    spineInk: "#F7F2EB",
    accentColor: "#C1FE00",
    overview:
      "Developed at Institut Teknologi Del for the Gemastik XVIII ICT Business Development competition, ScholarSave transforms verified student status into a tangible everyday privilege through curated merchant discounts and smart savings goals.",
    highlights: [
      {
        label: "Product Strategy",
        text: "Paired user-centered fintech & discount discovery wireframes with a full ICT business development model.",
      },
      {
        label: "Visual Hierarchy",
        text: "Clean card-based discount browsing, verified student badge, and instant voucher redemption flow.",
      },
      {
        label: "Competition Scope",
        text: "Designed end-to-end mobile prototype ready for Gemastik XVIII pitch evaluation.",
      },
    ],
    tools: ["Figma", "Design Systems", "Business Modeling"],
  },
  {
    id: "whoosh",
    volume: "VOL. 03",
    title: "WHOOSHH",
    subtitle: "Paperless High-Speed Train Booking",
    category: "UI/UX",
    year: "2025",
    organization: "Informatics Mobile App Concept",
    role: "UI/UX Designer",
    coverImage: "/designs/whoosh-app.png",
    galleryImages: [
      "/designs/whoosh-app.png",
      "/designs/whoosh-1.png",
      "/designs/whoosh-2.png",
    ],
    spineBg: "#273B33",
    spineInk: "#F7F2EB",
    accentColor: "#C1FE00",
    overview:
      "WHOOSHH is a mobile application concept designed to simplify high-speed train booking in Indonesia. Combining a modern Sage Green aesthetic with a streamlined interface, it helps students and travelers book tickets in under 3 minutes.",
    highlights: [
      {
        label: "Speed Objective",
        text: "Streamlined route selection, seat picking, and digital checkout engineered for sub-3-minute completion.",
      },
      {
        label: "Color System",
        text: "Calming Sage Green palette reducing visual fatigue during rush-hour ticket purchases.",
      },
      {
        label: "Paperless Boarding",
        text: "High-contrast digital e-ticket pass optimized for fast station gate scanning.",
      },
    ],
    tools: ["Figma", "User Flows", "Mobile Prototyping"],
  },
  {
    id: "joydee",
    volume: "VOL. 04",
    title: "JoyDee",
    subtitle: "A Sweet Digital Experience Exploration",
    category: "UI/UX",
    year: "2025",
    organization: "Mobile Product Exploration",
    role: "UI/UX Designer",
    coverImage: "/designs/joydee-app.png",
    galleryImages: [
      "/designs/joydee-app.png",
      "/designs/joydee-1.png",
      "/designs/joydee-2.png",
    ],
    spineBg: "#4B2C3E",
    spineInk: "#F7F2EB",
    accentColor: "#FF1F9F",
    overview:
      "A premium dessert shop mobile app concept pairing minimalist UI, soft warm palettes, and personalized discovery from the moment users open the home screen to final checkout.",
    highlights: [
      {
        label: "Personalized Discovery",
        text: "Home screen greets users by name ('Hi, Rafayel!') and surfaces 'Our Top Picks' and 'What's New?' to simplify choices.",
      },
      {
        label: "Component System",
        text: "Consistent mobile design tokens across menu browsing, customization sheets, and order summary.",
      },
      {
        label: "Visual Rhythm",
        text: "Generous whitespace and soft contrast keep dessert photography as the hero element.",
      },
    ],
    tools: ["Figma", "Component Library", "Prototyping"],
  },
  {
    id: "nyepi",
    volume: "VOL. 05",
    title: "Hari Raya Nyepi Greeting",
    subtitle: "Saka New Year 1948 — Del Programming Club",
    category: "Graphic Design",
    year: "2026",
    organization: "Del Programming Club (Delpro)",
    role: "Graphic Designer",
    coverImage: "/designs/nyepi.png",
    galleryImages: ["/designs/nyepi.png"],
    spineBg: "#7B1624",
    spineInk: "#F7F2EB",
    accentColor: "#E8D5B5",
    overview:
      "A commemorative social visual for Hari Raya Nyepi (Saka New Year 1948) created for the Del Programming Club (Delpro), blending modern graphic texture with serene Balinese architectural heritage.",
    highlights: [
      {
        label: "Visual Strategy",
        text: "Integrated a subtle halftone pattern behind Pura Ulun Danu to add contemporary depth.",
      },
      {
        label: "Typography",
        text: "Paired an expressive script for 'Selamat' with a bold structured sans-serif for 'Hari Raya Nyepi'.",
      },
      {
        label: "Color Palette",
        text: "Deep maroon gradient evoking solemnity, reflection, and spiritual stillness.",
      },
    ],
    tools: ["Canva", "Typography", "Brand Layout"],
  },
  {
    id: "cny",
    volume: "VOL. 06",
    title: "Chinese New Year 2026",
    subtitle: "Year of the Horse — Ride the Wave of Luck",
    category: "Graphic Design",
    year: "2026",
    organization: "Del Programming Club (Delpro)",
    role: "Illustrator & Graphic Designer",
    coverImage: "/designs/cny.png",
    galleryImages: ["/designs/cny.png"],
    spineBg: "#B71C1C",
    spineInk: "#F7F2EB",
    accentColor: "#FFD54F",
    overview:
      "High-energy digital poster celebrating Chinese New Year 2026 (Year of the Horse) for Del Programming Club, symbolizing momentum, luck, and creative energy for the campus tech community.",
    highlights: [
      {
        label: "Vector Illustration",
        text: "Created a custom high-impact horse vector illustration accented with halftone shading.",
      },
      {
        label: "Typography",
        text: "Heavy sans-serif display type for the primary slogan 'RIDE THE WAVE OF LUCK' optimized for mobile feeds.",
      },
      {
        label: "Color & Composition",
        text: "Paired auspicious deep red with dark charcoal gradients to fit a modern tech club identity.",
      },
    ],
    tools: ["Adobe Illustrator", "Vector Illustration", "Halftone"],
  },
  {
    id: "himsi-valentine",
    volume: "VOL. 07",
    title: "Valentine Menfess Campaign",
    subtitle: "Too Nervous To Make a Move? — #TUMBURSATAHI",
    category: "Graphic Design",
    year: "2026",
    organization: "HIMSI Institut Teknologi Del",
    role: "Multimedia Division Designer",
    coverImage: "/designs/himsi-valentine.jpeg",
    galleryImages: ["/designs/himsi-valentine.jpeg"],
    spineBg: "#8E1B3A",
    spineInk: "#F7F2EB",
    accentColor: "#FF1F9F",
    overview:
      "Digital campaign poster for the Information Systems Student Association (HIMSI) at IT Del promoting an anonymous Valentine's Day campus menfess board via NGL.LINK.",
    highlights: [
      {
        label: "Visual Concept",
        text: "'Secret love letter' motif using a maroon & cream lace card layered over blurred school lockers.",
      },
      {
        label: "Interactive CTA",
        text: "Embedded NGL.LINK sticker bridging static campus social media art with interactive anonymous messaging.",
      },
      {
        label: "Brand Consistency",
        text: "Unified IT Del & HIMSI 2026 visual identity with the #TUMBURSATAHI campaign tag.",
      },
    ],
    tools: ["Canva", "Social Media Campaign", "Art Direction"],
  },
  {
    id: "idul-fitri",
    volume: "VOL. 08",
    title: "Eid Al-Fitr Greeting",
    subtitle: "1 Syawal 1447 H — Del Programming Club",
    category: "Graphic Design",
    year: "2026",
    organization: "Del Programming Club (Delpro)",
    role: "Graphic Designer",
    coverImage: "/designs/idulfitri.png",
    galleryImages: ["/designs/idulfitri.png"],
    spineBg: "#4E3D2E",
    spineInk: "#F7F2EB",
    accentColor: "#E8D5B5",
    overview:
      "Commemorative digital greeting for Eid Al-Fitr (1 Syawal 1447 H) designed for Del Programming Club to convey peace, gratitude, and warmth through a restrained editorial palette.",
    highlights: [
      {
        label: "Visual Strategy",
        text: "Low-angle mosque minaret photography layered with a subtle sky halftone pattern.",
      },
      {
        label: "Typography",
        text: "Script 'Happy' paired with crisp structured sans-serif 'EID AL-FITR' for celebratory clarity.",
      },
      {
        label: "Color Palette",
        text: "Warm sepia & monochrome tones reflecting calm simplicity and cohesive Delpro branding.",
      },
    ],
    tools: ["Canva", "Photo Compositing", "Typography"],
  },
];
