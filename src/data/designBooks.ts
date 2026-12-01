export interface DesignHighlight {
  label: string;
  text: string;
}

export interface GraphicDesignWork {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  year: string;
  imgUrl: string;
  overview: string;
  highlights: DesignHighlight[];
  tools: string[];
}

export const GRAPHIC_DESIGN_CARDS: GraphicDesignWork[] = [
  {
    id: "nyepi",
    title: "Hari Raya Nyepi Greeting",
    subtitle: "Saka New Year 1948 Commemorative Visual",
    organization: "Del Programming Club (Delpro)",
    year: "2026",
    imgUrl: "/designs/nyepi.png",
    overview:
      "Commemorative social visual for Hari Raya Nyepi (Saka New Year 1948) created for Del Programming Club, blending modern halftone depth with Balinese architectural serenity.",
    highlights: [
      {
        label: "Visual Strategy",
        text: "Integrated a subtle halftone pattern into the background behind Pura Ulun Danu.",
      },
      {
        label: "Typography",
        text: "High-contrast script pairing for 'Selamat' with structured sans-serif 'Hari Raya Nyepi'.",
      },
      {
        label: "Color Palette",
        text: "Deep maroon gradient evoking solemnity, reflection, and calm stillness.",
      },
    ],
    tools: ["Canva", "Typography", "Brand Layout"],
  },
  {
    id: "cny",
    title: "Chinese New Year 2026",
    subtitle: "Year of the Horse — Ride the Wave of Luck",
    organization: "Del Programming Club (Delpro)",
    year: "2026",
    imgUrl: "/designs/cny.png",
    overview:
      "Celebratory digital poster for Chinese New Year 2026 honoring the Year of the Horse, symbolizing progress and good fortune for the campus programming community.",
    highlights: [
      {
        label: "Custom Vector",
        text: "Created a high-impact horse vector illustration accented with halftone shading.",
      },
      {
        label: "Typography",
        text: "Bold heavy sans-serif display type for 'RIDE THE WAVE OF LUCK' built for mobile feeds.",
      },
      {
        label: "Color Palette",
        text: "Classic auspicious deep red paired with dark charcoal gradients.",
      },
    ],
    tools: ["Adobe Illustrator", "Vector Illustration", "Halftone"],
  },
  {
    id: "himsi-valentine",
    title: "Valentine Menfess Campaign",
    subtitle: "Too Nervous To Make a Move? — #TUMBURSATAHI",
    organization: "HIMSI Institut Teknologi Del",
    year: "2026",
    imgUrl: "/designs/himsi-valentine.jpeg",
    overview:
      "Social media campaign poster for HIMSI IT Del launching an anonymous campus Valentine's Day menfess platform via NGL.LINK.",
    highlights: [
      {
        label: "Visual Concept",
        text: "Secret love letter aesthetic featuring a maroon & cream lace card over blurred school lockers.",
      },
      {
        label: "Interactive CTA",
        text: "Embedded NGL.LINK sticker bridging static graphic design with anonymous campus messaging.",
      },
      {
        label: "Identity",
        text: "Consistent IT Del & HIMSI 2026 branding with #TUMBURSATAHI.",
      },
    ],
    tools: ["Canva", "Campaign Design", "Art Direction"],
  },
  {
    id: "idul-fitri",
    title: "Eid Al-Fitr Greeting",
    subtitle: "1 Syawal 1447 H — Digital Poster",
    organization: "Del Programming Club (Delpro)",
    year: "2026",
    imgUrl: "/designs/idulfitri.png",
    overview:
      "Digital greeting for Eid Al-Fitr (1 Syawal 1447 H) crafted to convey victory, purity, and warmth through a clean editorial composition.",
    highlights: [
      {
        label: "Visual Strategy",
        text: "Low-angle mosque minaret photography layered with a contemporary sky halftone texture.",
      },
      {
        label: "Typography",
        text: "Expressive script 'Happy' paired with crisp structured sans-serif 'EID AL-FITR'.",
      },
      {
        label: "Color Palette",
        text: "Warm sepia & monochromatic tones evoking simplicity and peace.",
      },
    ],
    tools: ["Canva", "Photo Compositing", "Typography"],
  },
  {
    id: "topup-hsr",
    title: "Game Top-Up Promo — Honkai: Star Rail",
    subtitle: "Commercial Storefront Visual",
    organization: "Commercial Graphic Design",
    year: "2025",
    imgUrl: "/design/topup-hsr.png",
    overview:
      "Sci-fi inspired promotional storefront graphic for Honkai: Star Rail digital top-up packages with sharp contrast and clean callout badges.",
    highlights: [
      {
        label: "Layout System",
        text: "Repeatable storefront grid adapted seamlessly to sci-fi character aesthetics.",
      },
      {
        label: "Readability",
        text: "High-contrast numeric badges readable even at small mobile feed sizes.",
      },
    ],
    tools: ["Canva", "Commercial Poster", "Typography"],
  },
  {
    id: "topup-lads",
    title: "Game Top-Up Promo — Love and Deepspace",
    subtitle: "Commercial Storefront Visual",
    organization: "Commercial Graphic Design",
    year: "2025",
    imgUrl: "/design/topup-lads.png",
    overview:
      "Sleek commercial graphic tailored for Love and Deepspace storefront promotions, combining atmospheric lighting with sharp pricing typography.",
    highlights: [
      {
        label: "Atmosphere",
        text: "Soft cinematic glow harmonized with sharp editorial storefront labels.",
      },
      {
        label: "Brand Consistency",
        text: "Unified across the multi-title game top-up poster series.",
      },
    ],
    tools: ["Canva", "Commercial Poster", "Art Direction"],
  },
];
