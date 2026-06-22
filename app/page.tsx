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
import GridScan from "@/components/Effects/GridScan";

export default function Home() {
  return (
    <>
      {/* WebGL smoke — position:fixed, pointerEvents:none, behind everything */}
      <GridScan
        className="gridscan--fixed"
        sensitivity={0.5}
        lineThickness={1}
        linesColor="#143655"
        gridScale={0.11}
        scanColor="#38BDF8"
        scanOpacity={0.36}
        enablePost
        bloomIntensity={0.32}
        chromaticAberration={0.0015}
        noiseIntensity={0.008}
        enableWebcam={false}
        showPreview={false}
        enableGyro={false}
        scanOnClick={false}
      />

      {/* All page content above the smoke */}
      <div className="relative z-10">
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
      </div>
    </>
  );
}
