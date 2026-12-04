'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import SiteProvider from '@/components/SiteProvider';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Concept from '@/components/Concept';
import ArchServices from '@/components/ArchServices';
import Services from '@/components/Services';
import Solutions from '@/components/Solutions';
import Facts from '@/components/Facts';
import Project from '@/components/Project';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Clients from '@/components/Clients';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import Preloader from '@/components/Preloader';

export default function Home() {
  // re-measure all scroll animations once images and fonts have loaded
  useEffect(() => {
    let t;
    const refresh = () => {
      ScrollTrigger.refresh();
      t = setTimeout(() => ScrollTrigger.refresh(), 1200);
    };
    if (document.readyState === 'complete') refresh();
    else window.addEventListener('load', refresh, { once: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <SiteProvider>
      <Navbar />
      <Hero />
      <About />
      <Concept />
      <ArchServices />
      <Services />
      <Solutions />
      <Facts />
      <Project />
      <Testimonials />
      <Contact />
      <Clients />
      <Footer />
      <FloatingButtons />
      {/* rendered last so every section is ready before the reveal fires */}
      <Preloader />
    </SiteProvider>
  );
}
