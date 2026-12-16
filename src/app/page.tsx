import { AuthorityAndLocationSection } from "@/components/AuthorityAndLocationSection";
import { FilmGrainOverlay } from "@/components/FilmGrainOverlay";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FooterCtaSection } from "@/components/FooterCtaSection";
import { HeroSection } from "@/components/HeroSection";
import { LandingExperience } from "@/components/LandingExperience";
import { Navbar } from "@/components/Navbar";
import { PortfolioAndArchitectSection } from "@/components/PortfolioAndArchitectSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";

export default function HomePage() {
  return (
    <>
      <FilmGrainOverlay />
      <Navbar />
      <LandingExperience>
        <HeroSection />
        <ServicesSection />
        <PortfolioAndArchitectSection />
        <ProcessSection />
        <AuthorityAndLocationSection />
        <FooterCtaSection />
      </LandingExperience>
      <FloatingWhatsApp />
    </>
  );
}
