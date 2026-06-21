import SectionNumber from "@/components/ui/SectionNumber";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import RevealText from "@/components/motion/RevealText";
import { education } from "@/data/experience";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber number="06" label="Education" />
        <AnimatedHeading>
          Learning &amp;
          <br />
          <span className="italic text-[var(--cyan)]">Technical Foundation</span>
        </AnimatedHeading>

        <div className="mt-14 relative border-l border-[var(--border)] pl-8 space-y-10 max-w-3xl">
          {education.map((edu, i) => (
            <RevealText key={edu.degree} delay={i * 0.1}>
              <div className="relative">
                <div className="absolute -left-[41px] w-6 h-6 rounded-full bg-[var(--surface-strong)] border border-[var(--border-strong)] flex items-center justify-center">
                  <GraduationCap size={12} className="text-[var(--gold)]" />
                </div>
                <p className="font-display text-2xl text-[var(--cyan)]">
                  {edu.period}
                </p>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-1">
                  {edu.degree}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  {edu.institution}
                  {edu.status && (
                    <span className="ml-2 text-[var(--text-tertiary)]">
                      ({edu.status})
                    </span>
                  )}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {edu.coursework.map((c) => (
                    <span
                      key={c}
                      className="text-[11px] px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-tertiary)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
