import SectionNumber from "@/components/ui/SectionNumber";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import RevealText from "@/components/motion/RevealText";
import { experience } from "@/data/experience";
import { FileCheck2 } from "lucide-react";

export default function ExperienceSection() {
  const item = experience[0];

  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber number="02" label="Experience" />
        <AnimatedHeading>Professional Experience</AnimatedHeading>

        <div className="mt-14 grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16">
          <RevealText>
            <div className="lg:sticky lg:top-32 self-start">
              <p className="text-[var(--text-primary)] text-xl font-semibold">
                {item.role}
              </p>
              <p className="text-sm text-[var(--cyan)] mt-2 tracking-wide-label uppercase">
                {item.period}
              </p>
              <div className="mt-6 w-12 h-px bg-[var(--gold)]" />
            </div>
          </RevealText>

          <ol className="relative border-l border-[var(--border)] pl-8 space-y-7">
            {item.responsibilities.map((r, i) => (
              <RevealText key={r} delay={i * 0.06} as="li">
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-[var(--surface-strong)] border border-[var(--border-strong)] flex items-center justify-center">
                  <FileCheck2 size={11} className="text-[var(--cyan)]" />
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {r}
                </p>
              </RevealText>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
