import SectionNumber from "@/components/ui/SectionNumber";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import RevealText from "@/components/motion/RevealText";
import SkillPill from "@/components/ui/SkillPill";
import { skillGroups } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber number="05" label="Capabilities" />
        <AnimatedHeading>Core Skills</AnimatedHeading>

        <div className="mt-14 space-y-10">
          {skillGroups.map((group, i) => (
            <RevealText key={group.label} delay={i * 0.08}>
              <p className="text-xs tracking-wide-label uppercase text-[var(--gold)] mb-4">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((s) => (
                  <SkillPill key={s} label={s} />
                ))}
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
