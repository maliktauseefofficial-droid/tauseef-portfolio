export interface Tool {
  name: string;
  group: "Billing & Practice Management" | "Clearinghouses & Payer Portals" | "Productivity Tools";
  initials: string;
  color: string;
  logo: string;
  category?: string;
}

export const tools: Tool[] = [
  { name: "Lytec", group: "Billing & Practice Management", initials: "Ly", color: "#1F3C88", logo: "/logos/tools/lytec.png" },
  { name: "AdvancedMD", group: "Billing & Practice Management", initials: "Ad", color: "#E8762C", logo: "/logos/tools/advancedmd.png" },

  { name: "Availity", group: "Clearinghouses & Payer Portals", initials: "Av", color: "#F2A33C", logo: "/logos/tools/availity.png" },
  { name: "Cigna Provider Portal", group: "Clearinghouses & Payer Portals", initials: "Ci", color: "#3D9A4F", logo: "/logos/tools/cigna.png" },
  { name: "Blue Shield Provider Portal", group: "Clearinghouses & Payer Portals", initials: "BS", color: "#1C76C9", logo: "/logos/tools/blue-shield.png" },
  { name: "NGS Medicare Portal", group: "Clearinghouses & Payer Portals", initials: "NGS", color: "#1B3A6B", logo: "/logos/tools/ngs-medicare.png" },
  { name: "Payspan", group: "Clearinghouses & Payer Portals", initials: "Pa", color: "#2F8C58", logo: "/logos/tools/payspan.png" },
  { name: "American Specialty Health", group: "Clearinghouses & Payer Portals", initials: "ASH", color: "#0F6E6A", logo: "/logos/tools/american-specialty-health.png" },
  { name: "Zelis", group: "Clearinghouses & Payer Portals", initials: "Ze", color: "#5B2A8C", logo: "/logos/tools/zelis.png" },

  { name: "Microsoft Excel", group: "Productivity Tools", initials: "X", color: "#1D7044", logo: "/logos/tools/microsoft-excel.png" },
  { name: "Microsoft Word", group: "Productivity Tools", initials: "W", color: "#1B5DAD", logo: "/logos/tools/microsoft-word.png" },
  { name: "Google Sheets", group: "Productivity Tools", initials: "GS", color: "#188038", logo: "/logos/tools/google-sheets.png" },
];

export const toolGroups = [
  "Billing & Practice Management",
  "Clearinghouses & Payer Portals",
  "Productivity Tools",
] as const;
