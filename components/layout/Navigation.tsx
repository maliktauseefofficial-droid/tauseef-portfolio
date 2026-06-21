"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#billing", label: "Billing" },
  { href: "#experience", label: "Experience" },
  { href: "#tools", label: "Tools" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean
    ) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? "glass" : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <a
            href="#home"
            className="font-display text-xl tracking-wide text-[var(--text-primary)]"
            data-cursor=""
          >
            TR
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative text-[13px] tracking-wide-label uppercase transition-colors ${
                    active === l.href
                      ? "text-[var(--cyan)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-[var(--cyan)] transition-all duration-300 ${
                      active === l.href ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex">
            <a
              href="/documents/Tauseef-Ur-Rehman-CV.pdf"
              download
              data-cursor="Download"
              className="flex items-center gap-2 text-xs tracking-wide-label uppercase px-4 py-2 border border-[var(--border-strong)] rounded-full text-[var(--text-primary)] hover:border-[var(--cyan)] hover:text-[var(--cyan)] transition-colors"
            >
              <Download size={14} /> Download CV
            </a>
          </div>

          <button
            className="lg:hidden text-[var(--text-primary)]"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[99] bg-[#05080D] flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-6">
          {LINKS.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: `${i * 40}ms` }}
              className={`transition-all duration-500 ${
                menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <a
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-3xl text-[var(--text-primary)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/documents/Tauseef-Ur-Rehman-CV.pdf"
          download
          className="mt-10 flex items-center gap-2 text-xs tracking-wide-label uppercase px-5 py-3 border border-[var(--border-strong)] rounded-full text-[var(--text-primary)]"
        >
          <Download size={14} /> Download CV
        </a>
        <div className="mt-8 text-sm text-[var(--text-secondary)]">
          maliktauseefofficial@gmail.com
        </div>
      </div>
    </>
  );
}
