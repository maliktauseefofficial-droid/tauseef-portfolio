import Image from "next/image";
import { MagicBentoCard } from "@/components/Effects/MagicBento";
import type { Tool } from "@/data/tools";

export default function ToolLogoCard({ tool }: { tool: Tool }) {
  return (
    <MagicBentoCard
      className="tool-logo-card group"
      particleCount={8}
      enableTilt={false}
      enableMagnetism={false}
    >
      <div
        className="tool-logo-card__glow"
        style={{ background: `radial-gradient(ellipse at center, ${tool.color}18 0%, transparent 70%)` }}
        aria-hidden="true"
      />

      <div className="tool-logo-card__logo-wrap" role="img" aria-label={`${tool.name} logo`}>
        <Image
          src={tool.logo}
          alt={tool.name}
          width={160}
          height={72}
          className="tool-logo-card__logo"
        />
      </div>

      <span className="tool-logo-card__name">
        {tool.name}
      </span>
    </MagicBentoCard>
  );
}
