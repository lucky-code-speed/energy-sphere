import { HeroSection } from "@/features/home/components/HeroSection";
import { JourneyOfABarrel } from "@/features/home/components/JourneyOfABarrel";
import { IndustryInNumbers } from "@/features/home/components/IndustryInNumbers";
import { SegmentShowcase } from "@/features/home/components/SegmentShowcase";
import { EquipmentShowcase } from "@/features/home/components/EquipmentShowcase";
import { BeforeAfterDigital } from "@/features/home/components/BeforeAfterDigital";
import { DashboardPreview } from "@/features/home/components/DashboardPreview";
import { KnowledgeQuiz } from "@/features/home/components/KnowledgeQuiz";
import { AboutPoc } from "@/features/home/components/AboutPoc";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <JourneyOfABarrel />
      <IndustryInNumbers />
      <SegmentShowcase />
      <EquipmentShowcase />
      <BeforeAfterDigital />
      <DashboardPreview />
      <KnowledgeQuiz />
      <AboutPoc />
    </>
  );
}
