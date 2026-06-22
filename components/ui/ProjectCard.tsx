import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagicBentoCard } from "@/components/Effects/MagicBento";
import type { Project } from "@/data/projects";

const accentMap: Record<Project["accent"], string> = {
  blue: "var(--blue)",
  cyan: "var(--cyan)",
  gold: "var(--gold)",
};

export default function ProjectCard({ project }: { project: Project }) {
  const accent = accentMap[project.accent];

  return (
    <MagicBentoCard
      className="rounded-2xl border-t border-[var(--border)] first:border-t-0"
      particleCount={8}
      enableTilt
      enableMagnetism
    >
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="View"
        className="group relative grid lg:grid-cols-[140px_1fr] gap-6 lg:gap-12 py-10 px-5 lg:px-6"
      >
        <div>
          <span
            className="font-display text-5xl lg:text-6xl transition-colors duration-300"
            style={{ color: accent }}
          >
            {project.number}
          </span>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl lg:text-3xl text-[var(--text-primary)] group-hover:text-[var(--cyan)] transition-colors">
              {project.title}
            </h3>
            <span className="flex items-center gap-1 text-xs tracking-wide-label uppercase text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors">
              View Case Study
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>

          <p className="mt-3 max-w-xl text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-tertiary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="absolute left-0 -bottom-px h-px w-0 group-hover:w-full transition-all duration-500"
          style={{ background: accent }}
        />
      </Link>
    </MagicBentoCard>
  );
}
