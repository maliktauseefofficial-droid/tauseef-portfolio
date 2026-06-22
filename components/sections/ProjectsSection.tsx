import SectionNumber from "@/components/ui/SectionNumber";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import RevealText from "@/components/motion/RevealText";
import ProjectCard from "@/components/ui/ProjectCard";
import { MagicBentoGroup } from "@/components/Effects/MagicBento";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <SectionNumber number="04" label="Selected Projects" />
        <AnimatedHeading>
          Healthcare Technology
          <br />
          <span className="italic text-[var(--cyan)]">Projects</span>
        </AnimatedHeading>

        <RevealText delay={0.1}>
          <p className="mt-6 max-w-xl text-[var(--text-secondary)] leading-relaxed">
            Additional involvement in digital healthcare, AI-assisted
            workflows, real-time care applications, rehabilitation platforms,
            and senior-care technology.
          </p>
        </RevealText>

        <MagicBentoGroup className="mt-12" glowColor="56, 189, 248">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </MagicBentoGroup>
      </div>
    </section>
  );
}
