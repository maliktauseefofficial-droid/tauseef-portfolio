export default function SectionNumber({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="font-display italic text-[var(--gold)] text-lg">
        {number}
      </span>
      <span className="text-[11px] tracking-wide-label uppercase text-[var(--text-secondary)]">
        {label}
      </span>
      <span className="flex-1 h-px bg-[var(--border)] max-w-24" />
    </div>
  );
}
