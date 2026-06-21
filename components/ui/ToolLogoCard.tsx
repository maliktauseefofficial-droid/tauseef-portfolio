import type { Tool } from "@/data/tools";

export default function ToolLogoCard({ tool }: { tool: Tool }) {
  return (
    <div
      className="group relative flex flex-col items-center justify-center gap-3 w-44 h-32 shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1"
      role="img"
      aria-label={`${tool.name} logo`}
    >
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center font-display text-lg text-white grayscale group-hover:grayscale-0 transition-all duration-300"
        style={{ background: tool.color }}
      >
        {tool.initials}
      </div>
      <span className="text-xs text-center text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors leading-tight">
        {tool.name}
      </span>
    </div>
  );
}
