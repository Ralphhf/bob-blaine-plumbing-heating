import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import AboutSection from '@/components/sections/About';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AboutSection />
      <Testimonials />
      <CTA />
    </>
  );
}
