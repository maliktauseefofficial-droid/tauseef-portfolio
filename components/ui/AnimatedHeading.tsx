import RevealText from "@/components/motion/RevealText";

export default function AnimatedHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <RevealText
      as="h2"
      className={`font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[var(--text-primary)] ${className}`}
    >
      {children}
    </RevealText>
  );
}
