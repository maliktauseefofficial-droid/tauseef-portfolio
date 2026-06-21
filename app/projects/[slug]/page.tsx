import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 pt-32 pb-24">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--cyan)] transition-colors mb-10"
      >
        <ArrowLeft size={15} /> Back to Projects
      </Link>

      <p className="text-[11px] tracking-wide-label uppercase text-[var(--cyan)] mb-4">
        {project.category}
      </p>
      <h1 className="font-display text-4xl sm:text-6xl text-[var(--text-primary)] leading-tight">
        {project.title}
      </h1>

      <div className="flex flex-wrap gap-2 mt-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-tertiary)]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-14 grid sm:grid-cols-2 gap-10">
        <div>
          <h2 className="text-sm tracking-wide-label uppercase text-[var(--gold)] mb-3">
            Context
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {project.context}
          </p>
        </div>
        <div>
          <h2 className="text-sm tracking-wide-label uppercase text-[var(--gold)] mb-3">
            Problem
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {project.problem}
          </p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-sm tracking-wide-label uppercase text-[var(--gold)] mb-3">
          Proposed Solution
        </h2>
        <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl">
          {project.solution}
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-sm tracking-wide-label uppercase text-[var(--gold)] mb-4">
          Main Features
        </h2>
        <ul className="grid sm:grid-cols-2 gap-3">
          {project.features.map((f) => (
            <li
              key={f}
              className="glass rounded-xl px-4 py-3 text-sm text-[var(--text-secondary)]"
            >
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 gap-10">
        <div>
          <h2 className="text-sm tracking-wide-label uppercase text-[var(--gold)] mb-3">
            Contribution
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {project.contribution}
          </p>
        </div>
        <div>
          <h2 className="text-sm tracking-wide-label uppercase text-[var(--gold)] mb-3">
            Technologies
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-tertiary)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-sm tracking-wide-label uppercase text-[var(--gold)] mb-3">
          Status
        </h2>
        <p className="text-[var(--text-secondary)]">{project.status}</p>
      </div>

      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--cyan)] transition-colors mt-16"
      >
        <ArrowLeft size={15} /> Back to Projects
      </Link>
    </div>
  );
}
