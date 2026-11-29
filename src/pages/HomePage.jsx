import { AboutSection } from '../components/about/AboutSection'
import { ContactSection } from '../components/contact/ContactSection'
import { ContentCreationSection } from '../components/content/ContentCreationSection'
import { HeroSection } from '../components/home/HeroSection'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { ProjectsSection } from '../components/projects/ProjectsSection'
import { ServicesSection } from '../components/services/ServicesSection'

/**
 * Portfolio landing page with Navbar, all editorial sections, ContactSection, and Footer.
 */
export function HomePage() {
  return (
    <div className="min-h-svh bg-[#ffffff] text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContentCreationSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
