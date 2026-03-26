import SpaceBackground from '@/components/SpaceBackground';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import TechStackSlider from '@/components/TechStackSlider';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import EducationSection from '@/components/EducationSection';
import CertificatesSection from '@/components/CertificatesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import IntroSplash from '@/components/IntroSplash';
import ScrollProgress from '@/components/ScrollProgress';
import useScrollReveal from '@/hooks/useScrollReveal';
import { useState } from 'react';

const Index = () => {
  useScrollReveal();
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      {!splashDone && <IntroSplash onDone={() => setSplashDone(true)} />}
      <ScrollProgress />
      <SpaceBackground />
      <CustomCursor />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <TechStackSlider />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificatesSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
};

export default Index;
