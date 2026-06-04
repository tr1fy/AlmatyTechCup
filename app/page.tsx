import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { StatsSection } from "@/components/StatsSection";
import { MissionSection } from "@/components/MissionSection";
import { LearningSection } from "@/components/LearningSection";
import { CompetitionsSection } from "@/components/CompetitionsSection";
import { PartnersSection } from "@/components/PartnersSection";
import { GallerySection } from "@/components/GallerySection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <MissionSection />
        <LearningSection />
        <CompetitionsSection />
        <PartnersSection />
        <GallerySection />
      </main>
      <Footer />
    </>
  );
}
