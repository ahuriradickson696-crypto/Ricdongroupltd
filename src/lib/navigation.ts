export const mainNav = [
  { label: "About", href: "/about" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Divisions", href: "/divisions" },
  { label: "Technology", href: "/technology" },
  { label: "Governance", href: "/governance" },
  { label: "Contact", href: "/contact" },
] as const;

export const divisionNav = [
  { label: "Ricdon AI", href: "/divisions/ai", key: "ai" as const },
  { label: "Ricdon Music", href: "/divisions/music", key: "music" as const },
  { label: "Ricdon Film", href: "/divisions/film", key: "film" as const },
  { label: "Ricdon Media", href: "/divisions/media", key: "media" as const },
];
