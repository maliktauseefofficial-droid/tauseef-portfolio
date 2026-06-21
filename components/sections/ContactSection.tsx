"use client";

import { useState } from "react";
import SectionNumber from "@/components/ui/SectionNumber";
import { Mail, Phone, Download, Copy, Check } from "lucide-react";
import { contactInfo } from "@/data/experience";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable, no-op
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <SectionNumber number="07" label="Contact" />
        <h2 className="font-display text-4xl sm:text-6xl leading-[1.05] text-[var(--text-primary)]">
          Let&apos;s Build Better
          <br />
          <span className="italic text-[var(--cyan)]">Healthcare Operations</span>
        </h2>

        <p className="mt-6 max-w-lg text-[var(--text-secondary)] leading-relaxed">
          Open to opportunities in medical billing, accounts receivable,
          revenue-cycle operations, healthcare operations, and digital-health
          projects.
        </p>

        <div className="mt-10 grid sm:grid-cols-3 gap-4 max-w-2xl">
          <div className="glass rounded-xl p-5">
            <Phone size={16} className="text-[var(--cyan)] mb-2" />
            <p className="text-xs text-[var(--text-tertiary)]">Phone</p>
            <p className="text-sm text-[var(--text-primary)] mt-1">
              {contactInfo.phone}
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <Mail size={16} className="text-[var(--cyan)] mb-2" />
            <p className="text-xs text-[var(--text-tertiary)]">Email</p>
            <p className="text-sm text-[var(--text-primary)] mt-1 break-all">
              {contactInfo.email}
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <p className="text-xs text-[var(--text-tertiary)]">Address</p>
            <p className="text-sm text-[var(--text-primary)] mt-1">
              {contactInfo.address}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${contactInfo.email}`}
            data-cursor=""
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--cyan)] text-[#05080D] text-sm font-semibold hover:brightness-110 transition"
          >
            <Mail size={15} /> Email Me
          </a>
          <a
            href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-strong)] text-sm text-[var(--text-primary)] hover:border-[var(--cyan)] hover:text-[var(--cyan)] transition"
          >
            <Phone size={15} /> Call Me
          </a>
          <a
            href="/documents/Tauseef-Ur-Rehman-CV.pdf"
            download
            data-cursor="Download"
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-strong)] text-sm text-[var(--text-primary)] hover:border-[var(--cyan)] hover:text-[var(--cyan)] transition"
          >
            <Download size={15} /> Download CV
          </a>
          <button
            onClick={copyEmail}
            className="flex items-center gap-2 px-4 py-3 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
          >
            {copied ? (
              <>
                <Check size={15} className="text-[var(--cyan)]" /> Copied
              </>
            ) : (
              <>
                <Copy size={15} /> Copy Email
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
