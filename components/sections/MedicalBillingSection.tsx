import SectionNumber from "@/components/ui/SectionNumber";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import RevealText from "@/components/motion/RevealText";
import { MagicBentoCard, MagicBentoGroup } from "@/components/Effects/MagicBento";
import { billingFocusCards } from "@/data/experience";
import {
  FileText,
  RefreshCw,
  ShieldAlert,
  Receipt,
  Building2,
  PenLine,
  UserCheck,
  BadgeCheck,
  Repeat,
  Globe,
} from "lucide-react";

const ICONS = [
  FileText,
  RefreshCw,
  ShieldAlert,
  Receipt,
  Building2,
  PenLine,
  UserCheck,
  BadgeCheck,
  Repeat,
  Globe,
];

export default function MedicalBillingSection() {
  return (
    <section id="billing" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber number="01" label="Primary Professional Focus" />
        <AnimatedHeading className="max-w-2xl">
          Medical Billing &amp;
          <br />
          <span className="italic text-[var(--cyan)]">Revenue Cycle Operations</span>
        </AnimatedHeading>

        <RevealText delay={0.1}>
          <p className="mt-6 max-w-xl text-[var(--text-secondary)] leading-relaxed">
            Supporting accurate billing, timely claim resolution, effective
            accounts receivable follow-up, and smooth healthcare
            revenue-cycle workflows.
          </p>
        </RevealText>

        <MagicBentoGroup className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5" glowColor="56, 189, 248">
          {billingFocusCards.map((card, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <RevealText key={card.title} delay={(i % 3) * 0.08}>
                <MagicBentoCard className="group glass rounded-2xl p-6 h-full hover:border-[var(--cyan)]/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--blue)]/10 text-[var(--cyan)] mb-4 group-hover:bg-[var(--cyan)]/15 transition-colors">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-[var(--text-primary)] font-semibold text-base mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.description}
                  </p>
                </MagicBentoCard>
              </RevealText>
            );
          })}
        </MagicBentoGroup>
      </div>
    </section>
  );
}
