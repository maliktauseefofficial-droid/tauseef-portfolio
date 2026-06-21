"use client";

import { useEffect, useState } from "react";

const WORDS = ["BILLING", "OPERATIONS", "HEALTHCARE", "TECHNOLOGY"];

export default function PageLoader() {
  const [visible, setVisible] = useState<boolean | null>(null);
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const already = sessionStorage.getItem("tr-loaded");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (already || prefersReduced) {
      return;
    }

    requestAnimationFrame(() => setVisible(true));
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 2000;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setExiting(true);
        sessionStorage.setItem("tr-loaded", "1");
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 700);
      }
    };
    requestAnimationFrame(tick);

    const wordInterval = setInterval(() => {
      setWordIndex((i) => (i + 1) % WORDS.length);
    }, 420);

    return () => clearInterval(wordInterval);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#05080D] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full" : "translate-y-0"
      }`}
      aria-hidden="true"
    >
      <svg
        width="160"
        height="40"
        viewBox="0 0 160 40"
        className="mb-8 opacity-80"
      >
        <polyline
          points="0,20 30,20 38,6 46,34 54,20 70,20 78,12 86,28 94,20 160,20"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 280,
            strokeDashoffset: 280 - (progress / 100) * 280,
            transition: "stroke-dashoffset 0.1s linear",
          }}
        />
      </svg>

      <p className="text-[11px] tracking-wide-label text-[#A6B0BE] mb-3">
        LOADING PORTFOLIO
      </p>

      <p className="font-display text-3xl text-[#F7F8FA] italic h-10 mb-6">
        {WORDS[wordIndex]}
      </p>

      <div className="w-48 h-px bg-[rgba(148,163,184,0.16)] relative overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-[#38BDF8]"
          style={{ width: `${progress}%`, transition: "width 0.1s linear" }}
        />
      </div>

      <p className="mt-3 text-xs text-[#5B6675] tabular-nums">{progress}%</p>
    </div>
  );
}
