import Image from "next/image";
import type { Tool } from "@/data/tools";

export default function ToolLogoCard({ tool }: { tool: Tool }) {
  return (
    <div
      className="group relative flex flex-col items-center justify-center gap-3 w-48 h-36 shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] px-5 transition-all duration-300 hover:border-[var(--cyan)]/50 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(56,189,248,0.15)]"
      role="img"
      aria-label={`${tool.name} logo`}
    >
      {/* Glow backdrop */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, ${tool.color}18 0%, transparent 70%)` }}
      />

      <div className="relative w-14 h-14 flex items-center justify-center">
        <Image
          src={tool.logo}
          alt={tool.name}
          width={56}
          height={56}
          className="object-contain w-full h-full grayscale group-hover:grayscale-0 transition-all duration-300 drop-shadow-sm"
        />
      </div>

      <span className="relative text-[11px] text-center text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors leading-tight font-medium">
        {tool.name}
      </span>
    </div>
  );
}
