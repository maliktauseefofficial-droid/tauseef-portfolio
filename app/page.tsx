import HeroSection from "@/components/sections/HeroSection";
import WorkflowSection from "@/components/sections/WorkflowSection";
import MedicalBillingSection from "@/components/sections/MedicalBillingSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import RevenueCycleJourney from "@/components/sections/RevenueCycleJourney";
import ToolsSection from "@/components/sections/ToolsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WorkflowSection />
      <MedicalBillingSection />
      <ExperienceSection />
      <RevenueCycleJourney />
      <ToolsSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
