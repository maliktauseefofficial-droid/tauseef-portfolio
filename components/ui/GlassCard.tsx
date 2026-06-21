export default function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass rounded-2xl p-6 transition-all duration-300 hover:border-[var(--border-strong)] ${className}`}
    >
      {children}
    </div>
  );
}
