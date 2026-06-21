"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmall = window.innerWidth < 1024;

    if (isTouch || prefersReduced || isSmall) {
      return;
    }
    const frame = requestAnimationFrame(() => setEnabled(true));

    let dotX = 0,
      dotY = 0,
      ringX = 0,
      ringY = 0,
      mouseX = 0,
      mouseY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf: number;
    const animate = () => {
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%,-50%)`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onOver = (e: Event) => {
      const target = (e.target as HTMLElement).closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      if (target) {
        setActive(true);
        setLabel(target.dataset.cursor || "");
      }
    };
    const onOut = (e: Event) => {
      const target = (e.target as HTMLElement).closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      if (target) {
        setActive(false);
        setLabel("");
      }
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={
          active
            ? { width: 64, height: 64, background: "rgba(56,189,248,0.12)", borderColor: "var(--cyan)" }
            : undefined
        }
      >
        <span style={{ opacity: active ? 1 : 0 }}>{label}</span>
      </div>
    </>
  );
}
