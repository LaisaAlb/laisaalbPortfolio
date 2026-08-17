import HeroSection from "./Hero/Hero" 

import ProjectsSection from "./Projects/Projects"
import ExperienceSection from "./Experience/Experience"
import AboutSection from "./About/About"
import SkillsSection from "./Skills/SkillsSection"
import EducationSection from "./EducationSection/EducationSection"
import ContactSection from "./Contact/Contact"

import Footer from "../components/Footer/Footer"
import ServicesSection from "./Service/Services"

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <ServicesSection/>
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </>
  )
}