export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  tags: string[];
  summary: string;
  context: string;
  problem: string;
  solution: string;
  features: string[];
  contribution: string;
  technologies: string[];
  status: string;
  accent: "blue" | "cyan" | "gold";
}

export const projects: Project[] = [
  {
    slug: "maya-senior-health",
    number: "01",
    title: "Maya Senior Health",
    category: "Senior Care · AI Avatar",
    tags: ["Senior Care", "AI Avatar", "Digital Health"],
    summary:
      "Avatar-assisted senior-care platform supporting engagement, reminders, care communication, and wellness workflows.",
    context:
      "Designed for senior-care operators who need a consistent, friendly way to keep older adults engaged between caregiver visits.",
    problem:
      "Seniors often miss reminders and lose touch with care teams between scheduled visits, leading to gaps in wellness tracking.",
    solution:
      "An avatar-led companion experience that delivers reminders, check-ins, and simple wellness prompts in a calm, conversational interface.",
    features: [
      "Conversational avatar check-ins",
      "Medication and activity reminders",
      "Caregiver-facing communication log",
      "Simple wellness prompts",
    ],
    contribution: "Contributed to product workflow design and front-end implementation.",
    technologies: ["Next.js", "React", "AI Conversation Layer", "Supabase"],
    status: "Prototype / Demo build",
    accent: "blue",
  },
  {
    slug: "ambientcare",
    number: "02",
    title: "AmbientCare / Ambient Health",
    category: "Care Coordination · Real-Time",
    tags: ["Care Coordination", "Real-Time Care", "Healthcare AI"],
    summary:
      "AI-powered care experience platform supporting live sessions, transcripts, care coordination, and care-memory workflows.",
    context:
      "Built for care teams coordinating across home-care visits, requiring continuity between sessions.",
    problem:
      "Care notes and context were scattered across visits, making it hard to maintain continuity for a single patient.",
    solution:
      "A live session and transcript layer that keeps a running care memory, surfaced to caregivers in a structured dashboard.",
    features: [
      "Live session transcripts",
      "Care-memory continuity across visits",
      "Coordination dashboard",
      "Structured care summaries",
    ],
    contribution: "Worked on dashboard implementation and care-data structuring.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Realtime APIs"],
    status: "Architecture & demo build",
    accent: "cyan",
  },
  {
    slug: "aaliya-op-pt",
    number: "03",
    title: "Aaliya / OP PT Health",
    category: "Rehabilitation · OT/PT",
    tags: ["OT", "PT", "Rehabilitation"],
    summary:
      "Digital rehabilitation application supporting occupational therapy and physiotherapy workflows, patient sessions, exercises, and progress tracking.",
    context:
      "Built for outpatient physiotherapy and occupational therapy clinics tracking patient recovery over time.",
    problem:
      "Clinics lacked a lightweight way to assign exercises and track patient progress between in-clinic sessions.",
    solution:
      "A session and exercise-tracking layer giving clinicians a clear view of patient progress and outcomes.",
    features: [
      "Session scheduling and notes",
      "Exercise assignment",
      "Progress tracking dashboard",
      "Outcome scoring",
    ],
    contribution: "Participated in development of the patient progress tracking components.",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    status: "MVP build",
    accent: "gold",
  },
  {
    slug: "smartcare-triage",
    number: "04",
    title: "SmartCare AI Medical Triage Booth",
    category: "Clinical Workflow",
    tags: ["Medical Triage", "Clinical Workflow", "Healthcare AI"],
    summary:
      "AI-assisted intake and triage concept supporting structured information collection and clinician-facing workflows.",
    context:
      "Concept for pharmacy and clinic kiosks needing fast, structured patient intake.",
    problem:
      "Front-desk intake was slow and inconsistent, creating bottlenecks before clinical review.",
    solution:
      "A structured, guided intake flow that collects symptom information consistently and hands a clean summary to clinicians.",
    features: [
      "Guided symptom intake",
      "Structured clinician summary",
      "Kiosk-friendly interface",
      "Triage flagging",
    ],
    contribution: "Supported implementation of the intake flow and summary views.",
    technologies: ["React", "TypeScript", "AI Conversation Layer"],
    status: "Concept / demo build",
    accent: "blue",
  },
  {
    slug: "smartcare-aging-os",
    number: "05",
    title: "SmartCare Aging OS",
    category: "Aging in Place · Home Safety",
    tags: ["Aging in Place", "Home Safety", "Senior Care"],
    summary:
      "Senior-independence and aging-at-home platform focused on home safety, risk identification, family communication, and aging-in-place support.",
    context:
      "Built for families and care managers monitoring home safety risk for aging relatives.",
    problem:
      "Families had no structured way to assess and track home-safety risk over time for aging-in-place relatives.",
    solution:
      "A scored home-safety assessment with a clear risk dashboard and family-facing updates.",
    features: [
      "Home safety scoring engine",
      "Room-level risk mapping",
      "Family communication updates",
      "Trend tracking over time",
    ],
    contribution: "Contributed to the scoring engine logic and dashboard layout.",
    technologies: ["Next.js", "Supabase", "TypeScript"],
    status: "Architecture & demo build",
    accent: "cyan",
  },
  {
    slug: "careconnect",
    number: "06",
    title: "CareConnect",
    category: "Family & Caregiver Coordination",
    tags: ["Family Care", "Caregivers", "Coordination"],
    summary:
      "Family and caregiver coordination platform supporting updates, follow-up tasks, communication, and care visibility.",
    context:
      "Designed for families managing care for a relative across multiple caregivers.",
    problem:
      "Updates and follow-up tasks were spread across calls and texts with no shared view for the family.",
    solution:
      "A shared coordination space where updates, tasks, and communication stay visible to every caregiver.",
    features: [
      "Shared update feed",
      "Follow-up task tracking",
      "Caregiver messaging",
      "Care visibility dashboard",
    ],
    contribution: "Worked on the coordination feed and task-tracking components.",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    status: "Demo build",
    accent: "gold",
  },
  {
    slug: "maya-hearingcare",
    number: "07",
    title: "Maya HearingCare",
    category: "Teleaudiology · Patient Support",
    tags: ["Hearing Care", "Teleaudiology", "Patient Support"],
    summary:
      "Digital hearing-care and teleaudiology support platform focused on patient education, follow-up, and device guidance.",
    context:
      "Built for hearing-care clinics supporting patients remotely between fittings.",
    problem:
      "Patients struggled with device adjustment and follow-up guidance between in-clinic visits.",
    solution:
      "A patient companion app paired with a clinician dashboard for device guidance and follow-up.",
    features: [
      "Patient device guidance",
      "Clinician dashboard",
      "Follow-up scheduling",
      "Education content delivery",
    ],
    contribution: "Contributed to the clinician dashboard and patient companion app build.",
    technologies: ["Next.js", "TypeScript", "Claude API", "Supabase"],
    status: "Demo build",
    accent: "blue",
  },
  {
    slug: "livekit-healthcare-agent",
    number: "08",
    title: "LiveKit Healthcare Agent Framework",
    category: "Voice AI · Real-Time Sessions",
    tags: ["LiveKit", "Voice AI", "Real-Time Sessions"],
    summary:
      "Real-time voice and care-session architecture supporting AI agents, transcripts, reconnect logic, and browser-based communication.",
    context:
      "Infrastructure layer supporting voice-based AI agents across multiple care products.",
    problem:
      "Real-time voice sessions needed reliable reconnect handling and transcript capture across browser sessions.",
    solution:
      "A reusable real-time session framework handling connection state, transcripts, and agent hand-off.",
    features: [
      "Real-time voice session handling",
      "Reconnect and session recovery logic",
      "Transcript capture",
      "Browser-based communication layer",
    ],
    contribution: "Supported implementation of session architecture and reconnect logic.",
    technologies: ["LiveKit", "TypeScript", "WebRTC"],
    status: "Architecture build",
    accent: "cyan",
  },
];
