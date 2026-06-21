"use client";

import { useEffect, useRef, useState } from "react";
import type { gsap } from "gsap";
import { revenueCycleStages } from "@/data/experience";
import SectionNumber from "@/components/ui/SectionNumber";

export default function RevenueCycleJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.innerWidth >= 1024;
    if (prefersReduced || !isDesktop) return;

    let trigger: gsap.core.Tween | null = null;

    (async () => {
      const gsap = (await import("gsap")).gsap;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      const totalScroll = track.scrollWidth - window.innerWidth;

      trigger = gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${totalScroll}`,
          scrub: true,
          pin: true,
          onUpdate: (self) => {
            const idx = Math.min(
              revenueCycleStages.length - 1,
              Math.floor(self.progress * revenueCycleStages.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    })();

    return () => {
      trigger?.scrollTrigger?.kill();
      trigger?.kill();
    };
  }, []);

  return (
    <section className="relative py-24 lg:py-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10 lg:absolute lg:top-16 lg:left-1/2 lg:-translate-x-1/2 lg:z-20 lg:w-full">
        <SectionNumber number="" label="Revenue Cycle Journey" />
        <h2 className="font-display text-3xl sm:text-5xl text-[var(--text-primary)]">
          From registration to <span className="italic text-[var(--cyan)]">resolution</span>
        </h2>
      </div>

      {/* Desktop pinned horizontal journey */}
      <div
        ref={containerRef}
        className="hidden lg:flex relative h-screen items-center overflow-hidden"
      >
        <div ref={trackRef} className="flex items-center gap-10 px-10 will-change-transform">
          {revenueCycleStages.map((stage, i) => (
            <div
              key={stage.number}
              className={`relative shrink-0 w-[320px] rounded-2xl border p-7 transition-all duration-300 ${
                i === activeIndex
                  ? "glass border-[var(--cyan)]/50 scale-105"
                  : "border-[var(--border)] bg-[var(--surface-strong)]/40 scale-95 opacity-60"
              }`}
            >
              <p className="font-display text-4xl text-[var(--gold)] mb-4">
                {stage.number}
              </p>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                {stage.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {stage.description}
              </p>
              {i < revenueCycleStages.length - 1 && (
                <div className="absolute top-1/2 -right-10 w-10 h-px bg-[var(--border-strong)]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile / tablet vertical fallback */}
      <div className="lg:hidden max-w-2xl mx-auto px-6 space-y-5">
        {revenueCycleStages.map((stage) => (
          <div
            key={stage.number}
            className="glass rounded-2xl p-6 flex gap-4"
          >
            <p className="font-display text-3xl text-[var(--gold)] shrink-0">
              {stage.number}
            </p>
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1">
                {stage.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {stage.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
