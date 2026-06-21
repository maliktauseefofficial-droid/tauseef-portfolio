import Image from "next/image";
import { Download, ArrowRight, FolderOpen } from "lucide-react";

const LABELS = [
  "Medical Billing",
  "AR Follow-up",
  "Claims Processing",
  "Denial Management",
  "Revenue Cycle",
  "Healthcare Technology",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center w-full">
        {/* Left */}
        <div>
          <p className="text-[11px] tracking-wide-label uppercase text-[var(--cyan)] mb-6">
            Healthcare Operations &middot; Revenue Cycle
          </p>

          <h1 className="font-display text-[var(--text-primary)] leading-[0.95]">
            <span className="block text-3xl sm:text-4xl text-[var(--text-secondary)] mb-1">
              Tauseef Ur Rehman
            </span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl">
              Medical Billing
            </span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl italic text-[var(--cyan)]">
              &amp; AR Specialist
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base tracking-wide text-[var(--text-secondary)] uppercase">
            Revenue Cycle Operations &middot; Healthcare Tech Portfolio
          </p>

          <p className="mt-6 max-w-lg text-[var(--text-secondary)] leading-relaxed">
            Medical Billing and AR Specialist with experience in claims
            processing, accounts receivable follow-up, payment posting,
            denial management, insurance coordination, eligibility
            verification, and revenue cycle operations. Also involved in
            digital healthcare and healthcare technology projects.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#experience"
              data-cursor=""
              className="group flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--cyan)] text-[#05080D] text-sm font-semibold tracking-wide hover:brightness-110 transition"
            >
              Explore Experience
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#projects"
              data-cursor=""
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-strong)] text-sm tracking-wide text-[var(--text-primary)] hover:border-[var(--cyan)] hover:text-[var(--cyan)] transition"
            >
              <FolderOpen size={15} /> View Projects
            </a>
            <a
              href="/documents/Tauseef-Ur-Rehman-CV.pdf"
              download
              data-cursor="Download"
              className="flex items-center gap-2 px-6 py-3 text-sm tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
            >
              <Download size={15} /> Download CV
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {LABELS.map((l) => (
              <span
                key={l}
                className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-tertiary)]"
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        {/* Right - Portrait */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-[280px] sm:w-[340px] lg:w-[400px]">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[var(--blue)]/15 via-transparent to-[var(--gold)]/10 blur-2xl" />
            <div className="relative rounded-[1.75rem] overflow-hidden border border-[var(--border-strong)] glass">
              <Image
                src="/images/tauseef-portrait.png"
                alt="Portrait of Tauseef Ur Rehman, Medical Billing and AR Specialist"
                width={500}
                height={600}
                priority
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/40 via-transparent to-transparent" />
              <div
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(148,163,184,0.6) 1px, transparent 1px)",
                  backgroundSize: "100% 22px",
                }}
              />
            </div>

            <div className="absolute -bottom-6 -left-6 glass rounded-xl px-4 py-3 w-48">
              <p className="text-[10px] tracking-wide-label uppercase text-[var(--text-tertiary)]">
                Current Status
              </p>
              <p className="text-sm text-[var(--text-primary)] mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--cyan)] animate-pulse" />
                Available for Opportunities
              </p>
            </div>

            <div className="absolute -top-6 -right-4 flex flex-col gap-2">
              <div className="glass rounded-lg px-3 py-2 text-right">
                <p className="font-display text-xl text-[var(--gold)]">01</p>
                <p className="text-[10px] text-[var(--text-tertiary)] tracking-wide-label uppercase">
                  Medical Billing
                </p>
              </div>
              <div className="glass rounded-lg px-3 py-2 text-right">
                <p className="font-display text-xl text-[var(--gold)]">02</p>
                <p className="text-[10px] text-[var(--text-tertiary)] tracking-wide-label uppercase">
                  Healthcare Tech
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
