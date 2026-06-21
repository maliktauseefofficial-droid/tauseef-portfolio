export interface ExperienceItem {
  role: string;
  period: string;
  responsibilities: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Medical Billing & AR Specialist",
    period: "2024 — Present",
    responsibilities: [
      "Worked on medical billing and claims submission",
      "Conducted accounts receivable follow-up",
      "Followed up with insurance companies regarding unpaid, denied, or pending claims",
      "Reviewed patient and insurance information for accuracy",
      "Assisted with payment posting",
      "Supported claim corrections",
      "Assisted with denial resolution",
      "Maintained proper billing records",
      "Supported smooth revenue cycle operations",
    ],
  },
];

export interface RevenueCycleStage {
  number: string;
  title: string;
  description: string;
}

export const revenueCycleStages: RevenueCycleStage[] = [
  { number: "01", title: "Patient Registration", description: "Capturing accurate patient and insurance details at the point of intake." },
  { number: "02", title: "Demographics Verification", description: "Reviewing patient information for completeness and accuracy." },
  { number: "03", title: "Eligibility Verification", description: "Confirming active coverage and available benefits before service." },
  { number: "04", title: "Claim Preparation", description: "Preparing claims with correct coding and supporting documentation." },
  { number: "05", title: "Claim Submission", description: "Submitting claims to the appropriate payer or clearinghouse." },
  { number: "06", title: "Payer Processing", description: "Tracking claims as payers review and adjudicate." },
  { number: "07", title: "AR Follow-up", description: "Following up on unpaid, pending, and unresolved claims." },
  { number: "08", title: "Denial / Correction Workflow", description: "Reviewing denials and supporting corrected resubmissions." },
  { number: "09", title: "Payment Posting", description: "Posting payments and adjustments accurately to patient accounts." },
  { number: "10", title: "Account Resolution", description: "Closing the loop with a fully reconciled patient account." },
];

export interface BillingFocusCard {
  title: string;
  description: string;
}

export const billingFocusCards: BillingFocusCard[] = [
  { title: "Claims Submission", description: "Accurate preparation and submission of healthcare claims." },
  { title: "Accounts Receivable Follow-up", description: "Follow-up on unpaid, delayed, pending, and unresolved claims." },
  { title: "Denial Management", description: "Reviewing denials and supporting appropriate claim resolution." },
  { title: "Payment Posting", description: "Supporting accurate payment and adjustment posting." },
  { title: "Insurance Coordination", description: "Working with payers regarding coverage and claim status." },
  { title: "Claim Rejections and Corrections", description: "Identifying errors and supporting corrected claims." },
  { title: "Patient Demographics Verification", description: "Reviewing patient information for accuracy." },
  { title: "Insurance Eligibility Verification", description: "Checking active coverage and available benefit information." },
  { title: "Revenue Cycle Management", description: "Supporting workflows across the healthcare revenue cycle." },
  { title: "Payer Portal Workflow", description: "Using healthcare portals to review eligibility, claim status, and payment information." },
];

export interface EducationItem {
  degree: string;
  period: string;
  institution: string;
  status?: string;
  coursework: string[];
}

export const education: EducationItem[] = [
  {
    degree: "Pre-Engineering",
    period: "2021 — 2023",
    institution: "502 Model College",
    coursework: ["Mathematics", "Physics", "Chemistry", "Computer Fundamentals"],
  },
  {
    degree: "BS in Software Engineering",
    period: "2023 — 2025",
    institution: "National University of Modern Languages",
    status: "Degree not completed",
    coursework: [
      "Programming Fundamentals",
      "Object-Oriented Programming",
      "Data Structures",
      "Database Systems",
      "Software Engineering",
      "Web Development",
      "Computer Networks",
    ],
  },
];

export const contactInfo = {
  phone: "+92 3165824367",
  email: "maliktauseefofficial@gmail.com",
  address: "Lane no 7, Harley Street, Rawalpindi",
};
