import SectionNumber from "@/components/ui/SectionNumber";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import ToolLogoCard from "@/components/ui/ToolLogoCard";
import { MagicBentoGroup } from "@/components/Effects/MagicBento";
import { tools, toolGroups } from "@/data/tools";

const GROUP_DESCRIPTIONS: Record<string, string> = {
  "Billing & Practice Management": "Practice management systems used for scheduling, billing workflows, and claims lifecycle.",
  "Clearinghouses & Payer Portals": "Payer portals and clearinghouses for eligibility checks, claim submissions, and ERA/EOB retrieval.",
  "Productivity Tools": "Spreadsheet and document tools used for AR tracking, reporting, and internal workflows.",
};

export default function ToolsSection() {
  return (
    <section id="tools" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionNumber number="03" label="Software Ecosystem" />
        <AnimatedHeading>
          Tools, Portals &amp;
          <br />
          <span className="italic text-[var(--cyan)]">Billing Platforms</span>
        </AnimatedHeading>

        <p className="mt-4 max-w-2xl text-[var(--text-secondary)] leading-relaxed">
          A curated set of billing systems, payer portals, and productivity tools used across revenue cycle operations.
        </p>
      </div>

      <MagicBentoGroup className="mt-16 space-y-16" glowColor="56, 189, 248">
        {toolGroups.map((group, gi) => {
          const groupTools = tools.filter((t) => t.group === group);
          const desc = GROUP_DESCRIPTIONS[group];
          return (
            <div key={group}>
              <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-5">
                <div className="flex items-start gap-4">
                  <div>
                    <p className="text-xs tracking-wide-label uppercase text-[var(--gold)] font-semibold mb-1">
                      {`0${gi + 1}`} / {group}
                    </p>
                    {desc && (
                      <p className="text-xs text-[var(--text-tertiary)] max-w-xl">
                        {desc}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-[18px]">
                  {groupTools.map((tool) => (
                    <ToolLogoCard key={tool.name} tool={tool} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </MagicBentoGroup>

      <p className="max-w-7xl mx-auto px-6 lg:px-10 mt-12 text-xs text-[var(--text-tertiary)]">
        Software and platform names are trademarks of their respective owners.
      </p>
    </section>
  );
}
