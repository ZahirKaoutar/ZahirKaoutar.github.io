import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AmbientParticles } from './components/AmbientParticles';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { LibrarySection } from './components/LibrarySection';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE } from './data/portfolioData';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080c17] text-[#f3efe6]">
        <AmbientParticles />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <LibrarySection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <footer className="relative z-10 border-t border-[#f3efe6]/10 bg-[#080c17]/90 py-8 text-center text-xs text-[#c2bba8]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Conçu avec React, TypeScript, Tailwind CSS
            &amp; Framer Motion.
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;

