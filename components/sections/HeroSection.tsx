"use client";

import Image from "next/image";
import { Download, ArrowRight, FolderOpen } from "lucide-react";
import { socialLinks } from "@/data/social";

const LABELS = [
  "Medical Billing",
  "AR Follow-up",
  "Claims Processing",
  "Denial Management",
  "Revenue Cycle",
  "Healthcare Technology",
];

/* Social icon SVGs — inline to avoid adding an icon package dependency */
function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const SOCIAL = [
  { key: "linkedin" as const, label: "LinkedIn", Icon: LinkedInIcon, hoverColor: "#0A66C2" },
  { key: "instagram" as const, label: "Instagram", Icon: InstagramIcon, hoverColor: "#E1306C" },
  { key: "facebook" as const, label: "Facebook", Icon: FacebookIcon, hoverColor: "#1877F2" },
  { key: "whatsapp" as const, label: "WhatsApp", Icon: WhatsAppIcon, hoverColor: "#25D366" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-20"
    >
      {/* Enhanced background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[var(--blue)]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[var(--cyan)]/4 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center w-full">
        {/* ── Left ── */}
        <div>
          <p className="text-[11px] tracking-wide-label uppercase text-[var(--cyan)] mb-7 flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-[var(--cyan)]" />
            Healthcare Operations &middot; Revenue Cycle
          </p>

          <h1 className="font-display text-[var(--text-primary)] leading-[0.93]">
            <span className="block text-2xl sm:text-3xl text-[var(--text-tertiary)] mb-2 font-normal">
              Tauseef Ur Rehman
            </span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl font-semibold">
              Medical Billing
            </span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl italic text-[var(--cyan)]">
              &amp; AR Specialist
            </span>
          </h1>

          <p className="mt-5 text-xs sm:text-sm tracking-wide-label text-[var(--text-tertiary)] uppercase flex items-center gap-3">
            Revenue Cycle Operations
            <span className="w-1 h-1 rounded-full bg-[var(--gold)] inline-block" />
            Healthcare Tech Portfolio
          </p>

          <p className="mt-6 max-w-lg text-[var(--text-secondary)] leading-relaxed text-[15px]">
            Medical Billing and AR Specialist with experience in claims
            processing, accounts receivable follow-up, payment posting,
            denial management, insurance coordination, eligibility
            verification, and revenue cycle operations.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#experience"
              data-cursor=""
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--cyan)] text-[#05080D] text-sm font-semibold tracking-wide hover:brightness-110 hover:shadow-[0_0_28px_rgba(56,189,248,0.4)] transition-all duration-300"
            >
              Explore Experience
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#projects"
              data-cursor=""
              className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-[var(--border-strong)] text-sm tracking-wide text-[var(--text-primary)] hover:border-[var(--cyan)] hover:text-[var(--cyan)] hover:shadow-[0_0_20px_rgba(56,189,248,0.1)] transition-all duration-300"
            >
              <FolderOpen size={15} /> View Projects
            </a>
            <a
              href="/documents/Tauseef-Ur-Rehman-CV.pdf"
              download
              data-cursor="Download"
              className="flex items-center gap-2 px-6 py-3.5 text-sm tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
            >
              <Download size={15} /> Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9">
            <p className="text-[10px] tracking-wide-label uppercase text-[var(--text-tertiary)] mb-3">
              Connect With Me
            </p>
            <div className="flex items-center gap-2">
              {SOCIAL.map(({ key, label, Icon, hoverColor }) => (
                <a
                  key={key}
                  href={socialLinks[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-tertiary)] transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
                  style={{ "--hover-color": hoverColor } as React.CSSProperties}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.color = hoverColor;
                    el.style.borderColor = hoverColor + "60";
                    el.style.boxShadow = `0 4px 20px ${hoverColor}30`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.color = "";
                    el.style.borderColor = "";
                    el.style.boxShadow = "";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Label pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {LABELS.map((l) => (
              <span
                key={l}
                className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-tertiary)] hover:border-[var(--border-strong)] hover:text-[var(--text-secondary)] transition-colors duration-200"
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        {/* ── Right — Portrait ── */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-[min(100%,280px)] sm:w-[340px] lg:w-[420px]">
            {/* Outer ambient glow */}
            <div className="absolute -inset-10 rounded-[2rem] bg-gradient-to-br from-[var(--blue)]/20 via-transparent to-[var(--gold)]/12 blur-3xl" />
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[var(--cyan)]/8 via-transparent to-transparent blur-xl" />

            {/* Portrait card */}
            <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden border border-[var(--border-strong)] glass shadow-2xl">
              <Image
                src="/images/tauseef-portrait.png"
                alt="Portrait of Tauseef Ur Rehman, Medical Billing and AR Specialist"
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 420px"
                className="object-cover"
              />
              {/* Cinematic gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/60 via-[#05080D]/5 to-transparent" />
              {/* Subtle scanline texture */}
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(148,163,184,0.6) 1px, transparent 1px)",
                  backgroundSize: "100% 22px",
                }}
              />
              {/* Bottom name overlay */}
              <div className="absolute bottom-0 left-0 right-0 px-5 py-4">
                <p className="font-display text-sm text-[var(--text-primary)] opacity-80">Medical Billing &amp; AR Specialist</p>
              </div>
            </div>

            {/* Status badge */}
            <div className="absolute -bottom-5 left-1/2 w-[calc(100%-1.5rem)] -translate-x-1/2 glass rounded-xl px-4 py-3 border border-[var(--border-strong)] shadow-xl sm:-left-6 sm:left-auto sm:w-52 sm:translate-x-0">
              <p className="text-[10px] tracking-wide-label uppercase text-[var(--text-tertiary)]">
                Current Status
              </p>
              <p className="text-sm text-[var(--text-primary)] mt-1.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--cyan)] animate-pulse shrink-0" />
                Available for Opportunities
              </p>
            </div>

            {/* Corner badges */}
            <div className="absolute -top-5 -right-2 hidden flex-col gap-2 sm:flex">
              <div className="glass rounded-xl px-4 py-2.5 text-right border border-[var(--border)] shadow-lg">
                <p className="font-display text-xl text-[var(--gold)]">01</p>
                <p className="text-[10px] text-[var(--text-tertiary)] tracking-wide-label uppercase">
                  Medical Billing
                </p>
              </div>
              <div className="glass rounded-xl px-4 py-2.5 text-right border border-[var(--border)] shadow-lg">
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
