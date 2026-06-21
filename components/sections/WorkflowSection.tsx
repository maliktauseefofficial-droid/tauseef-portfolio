import RevealText from "@/components/motion/RevealText";

const FLOW = [
  "Patient Information",
  "Eligibility",
  "Claim Submission",
  "Payer Processing",
  "AR Follow-up",
  "Resolution",
  "Payment Posting",
];

export default function WorkflowSection() {
  return (
    <section className="relative py-28 lg:py-36">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <RevealText as="h2" className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.1] text-[var(--text-primary)]">
          Accurate billing.
          <br />
          Timely follow-up.
          <br />
          <span className="italic text-[var(--cyan)]">Stronger revenue-cycle operations.</span>
        </RevealText>

        <RevealText delay={0.15}>
          <p className="mt-8 max-w-xl mx-auto text-[var(--text-secondary)] leading-relaxed">
            My primary professional focus is helping healthcare billing
            workflows remain accurate, organized, timely, and operationally
            efficient.
          </p>
        </RevealText>
      </div>

      <RevealText delay={0.25}>
        <div className="mt-16 max-w-6xl mx-auto px-6 lg:px-10 overflow-x-auto">
          <div className="flex items-center min-w-max gap-0 py-4">
            {FLOW.map((step, i) => (
              <div key={step} className="flex items-center">
                <div className="flex flex-col items-center gap-2 px-3">
                  <div className="w-3 h-3 rounded-full bg-[var(--cyan)]" />
                  <span className="text-xs sm:text-sm text-[var(--text-secondary)] whitespace-nowrap">
                    {step}
                  </span>
                </div>
                {i < FLOW.length - 1 && (
                  <div className="w-10 sm:w-16 h-px bg-[var(--border-strong)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </RevealText>
    </section>
  );
}
