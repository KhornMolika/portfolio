import HeroSection from "@/components/sections/hero-section";
import TechMarquee from "@/components/sections/tech-marquee";
import TornBand from "@/components/sections/torn-band";
import AssessmentSection from "@/components/sections/assessment-section";
import WorkSection from "@/components/sections/work-section";
import ExperienceSection from "@/components/sections/experience-section";
import ToolkitSection from "@/components/sections/toolkit-section";
import NotesSection from "@/components/sections/notes-section";
import ContactSection from "@/components/sections/contact-section";

export default function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <TechMarquee />
      <TornBand />
      <AssessmentSection />
      <WorkSection />
      <ExperienceSection />
      <ToolkitSection />
      <NotesSection />
      <ContactSection />
    </main>
  );
}
