import RevealText from "@/components/motion/RevealText";
import { ShieldCheck, ArrowRightCircle, Layers, Cpu } from "lucide-react";

const PANELS = [
  { lines: ["ACCURACY", "THAT PROTECTS", "REVENUE"], icon: ShieldCheck },
  { lines: ["FOLLOW-UP", "THAT MOVES", "CLAIMS FORWARD"], icon: ArrowRightCircle },
  { lines: ["WORKFLOWS", "BUILT AROUND", "CLARITY"], icon: Layers },
  { lines: ["TECHNOLOGY", "SUPPORTING", "HEALTHCARE"], icon: Cpu },
];

export default function AboutSection() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] tracking-wide-label uppercase text-[var(--text-secondary)] mb-10">
          The Professional Approach
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {PANELS.map((panel, i) => {
            const Icon = panel.icon;
            return (
              <RevealText key={panel.lines.join("")} delay={i * 0.08}>
                <div className="glass rounded-2xl p-8 h-full min-h-[220px] flex flex-col justify-between">
                  <Icon size={20} className="text-[var(--cyan)]" />
                  <h3 className="font-display text-3xl lg:text-4xl leading-[1.1] mt-6 text-[var(--text-primary)]">
                    {panel.lines.map((line, j) => (
                      <span
                        key={j}
                        className={j === 1 ? "block italic text-[var(--gold)]" : "block"}
                      >
                        {line}
                      </span>
                    ))}
                  </h3>
                </div>
              </RevealText>
            );
          })}
        </div>

        <RevealText delay={0.3}>
          <p className="mt-14 max-w-2xl text-[var(--text-secondary)] leading-relaxed">
            I am a Medical Billing and AR Specialist with experience
            supporting claims processing, accounts receivable follow-up,
            insurance coordination, payment posting, denial management, and
            revenue-cycle workflows.
            <br />
            <br />
            My primary professional focus is healthcare billing operations.
            Alongside this work, I have contributed to digital-health and
            healthcare-technology projects involving senior care,
            rehabilitation, real-time communication, and AI-assisted
            workflows.
          </p>
        </RevealText>
      </div>
    </section>
  );
}
