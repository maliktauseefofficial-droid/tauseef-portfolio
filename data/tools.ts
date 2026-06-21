export interface Tool {
  name: string;
  group: "Billing & Practice Management" | "Clearinghouse & Payer Portals" | "Productivity";
  initials: string;
  color: string;
}

export const tools: Tool[] = [
  { name: "Lytec", group: "Billing & Practice Management", initials: "Ly", color: "#1F3C88" },
  { name: "AdvancedMD", group: "Billing & Practice Management", initials: "Ad", color: "#E8762C" },

  { name: "Availity", group: "Clearinghouse & Payer Portals", initials: "Av", color: "#F2A33C" },
  { name: "Cigna Provider Portal", group: "Clearinghouse & Payer Portals", initials: "Ci", color: "#3D9A4F" },
  { name: "Blue Shield Provider Portal", group: "Clearinghouse & Payer Portals", initials: "BS", color: "#1C76C9" },
  { name: "NGS Medicare Portal", group: "Clearinghouse & Payer Portals", initials: "NGS", color: "#1B3A6B" },
  { name: "Payspan", group: "Clearinghouse & Payer Portals", initials: "Pa", color: "#2F8C58" },
  { name: "American Specialty Health", group: "Clearinghouse & Payer Portals", initials: "ASH", color: "#0F6E6A" },
  { name: "Zelis", group: "Clearinghouse & Payer Portals", initials: "Ze", color: "#5B2A8C" },

  { name: "Microsoft Excel", group: "Productivity", initials: "X", color: "#1D7044" },
  { name: "Microsoft Word", group: "Productivity", initials: "W", color: "#1B5DAD" },
  { name: "Google Sheets", group: "Productivity", initials: "GS", color: "#188038" },
];

export const toolGroups = [
  "Billing & Practice Management",
  "Clearinghouse & Payer Portals",
  "Productivity",
] as const;
