export default function SkillPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--border)] text-sm text-[var(--text-secondary)] hover:text-[var(--cyan)] hover:border-[var(--cyan)]/50 transition-colors cursor-default">
      {label}
    </span>
  );
}
