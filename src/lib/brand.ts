export const brand = {
  name: "Ricdon Group Limited",
  shortName: "Ricdon Group",
  tagline: "Intelligence. Creativity. Infrastructure.",
  location: "Kampala, Uganda",
  legal: {
    name: "Ricdon Group Limited",
    structure: "Private company limited by shares",
    jurisdiction: "Republic of Uganda",
    framework: "Companies Act, 2012",
    founder: "Ahurira Dickson",
  },
} as const;

export type DivisionKey = "ai" | "music" | "film" | "media";
