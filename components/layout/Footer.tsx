"use client";

import { ArrowUp } from "lucide-react";
import { contactInfo } from "@/data/experience";

const LINKS = [
  { href: "#billing", label: "Billing" },
  { href: "#experience", label: "Experience" },
  { href: "#tools", label: "Tools" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <svg
          width="100%"
          height="32"
          viewBox="0 0 800 32"
          preserveAspectRatio="none"
          className="mb-10 opacity-40"
          aria-hidden="true"
        >
          <polyline
            points="0,16 120,16 135,4 150,28 165,16 300,16 315,8 330,24 345,16 800,16"
            fill="none"
            stroke="var(--cyan)"
            strokeWidth="1"
          />
        </svg>

        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <p className="font-display text-2xl text-[var(--text-primary)]">
              Tauseef Ur Rehman
            </p>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Medical Billing &amp; AR Specialist
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--cyan)] transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="text-sm text-[var(--text-secondary)] space-y-1">
            <p>{contactInfo.email}</p>
            <p>{contactInfo.phone}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-12 pt-6 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--text-tertiary)]">
            © {year} Tauseef Ur Rehman. All rights reserved.
          </p>
          <button
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--cyan)] hover:border-[var(--cyan)] transition-colors animate-pulse-slow"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
