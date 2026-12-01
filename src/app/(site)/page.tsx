import Hero from '@/components/Hero';
import Services from '@/components/Services';
import CaseStudySection from '@/components/CaseStudySection';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <CaseStudySection />
      <About />
      <Contact />
    </>
  );
}
