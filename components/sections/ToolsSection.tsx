import SectionNumber from "@/components/ui/SectionNumber";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import ToolLogoCard from "@/components/ui/ToolLogoCard";
import { tools, toolGroups } from "@/data/tools";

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
      </div>

      <div className="mt-14 space-y-12">
        {toolGroups.map((group, gi) => {
          const groupTools = tools.filter((t) => t.group === group);
          return (
            <div key={group}>
              <p className="max-w-7xl mx-auto px-6 lg:px-10 text-xs tracking-wide-label uppercase text-[var(--text-tertiary)] mb-4">
                {group}
              </p>
              <div className="relative overflow-hidden">
                <div
                  className="flex gap-5 w-max"
                  style={{
                    animation: `marquee${gi % 2 === 0 ? "" : "Rev"} ${
                      groupTools.length * 6
                    }s linear infinite`,
                  }}
                >
                  {[...groupTools, ...groupTools].map((tool, i) => (
                    <ToolLogoCard key={`${tool.name}-${i}`} tool={tool} />
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--background)] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--background)] to-transparent" />
              </div>
            </div>
          );
        })}
      </div>

      <p className="max-w-7xl mx-auto px-6 lg:px-10 mt-10 text-xs text-[var(--text-tertiary)]">
        Software and platform names are trademarks of their respective
        owners.
      </p>

      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes marqueeRev { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) {
          [style*="animation"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
