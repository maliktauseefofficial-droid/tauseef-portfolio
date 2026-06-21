export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Medical Billing",
    skills: [
      "Medical Billing",
      "Accounts Receivable Follow-up",
      "Insurance Claims Processing",
      "Denial Management",
      "Payment Posting",
      "Claim Rejections and Corrections",
      "Patient Demographics Verification",
      "Insurance Eligibility Verification",
      "Revenue Cycle Management",
    ],
  },
  {
    label: "Professional",
    skills: [
      "Attention to Detail",
      "Communication Skills",
      "Record Management",
      "Workflow Coordination",
      "Problem Solving",
    ],
  },
  {
    label: "Technical Foundation",
    skills: [
      "Microsoft Excel",
      "Microsoft Word",
      "Google Sheets",
      "Computer Fundamentals",
      "Web Development Fundamentals",
      "Software Fundamentals",
    ],
  },
];
