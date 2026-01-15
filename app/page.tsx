import { HeroSection } from "@/components/hero-section"
import { WhatIDoSection } from "@/components/what-i-do-section"
import { ProjectsSection } from "@/components/projects-section"
import { CurrentlyBuildingSection } from "@/components/currently-building-section"
import { SkillsSection } from "@/components/skills-section"
import { WhyWorkWithMeSection } from "@/components/why-work-with-me-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
// aa 
export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />
      <HeroSection />
      <WhatIDoSection />
      <ProjectsSection />
      <CurrentlyBuildingSection />
      <SkillsSection />
      <WhyWorkWithMeSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
