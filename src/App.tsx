/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { BookingSection } from './components/BookingSection';
import { BrandStatementSection } from './components/BrandStatementSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EventMarquee } from './components/EventMarquee';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ThemesSection } from './components/ThemesSection';
import type { Language } from './types/language';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [reducedMotion, setReducedMotion] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Sync RTL direction and lang attribute on <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Initialize Lenis smooth scrolling while preserving native body scroll
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback((hash: string) => {
    const target = document.querySelector(hash);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#0A1230] text-[#FBF8F0]">
        {/* Architectural Film-Grain Overlay */}
        <div aria-hidden="true" className="fixed inset-0 z-[60] film-grain-overlay" />

        {/* Desktop Custom Blend-Mode & Magnetic Cursor */}
        <CustomCursor lang={lang} reducedMotion={reducedMotion} />

        {/* 1. Sticky Frosted Navbar + Gold Progress Line */}
        <Navbar
          lang={lang}
          onToggleLang={toggleLanguage}
          onNavigate={handleNavigate}
        />

        <main>
          {/* 2. Full-Screen Cinematic Hero */}
          <HeroSection
            lang={lang}
            reducedMotion={reducedMotion}
            onNavigate={handleNavigate}
          />

          {/* 3. Infinite Outlined Event Marquee */}
          <EventMarquee lang={lang} />

          {/* 4. Scroll-Highlighted Brand Statement + Arch Image */}
          <BrandStatementSection lang={lang} reducedMotion={reducedMotion} />

          {/* 5. Asymmetrical Services Bento Grid */}
          <ServicesSection lang={lang} reducedMotion={reducedMotion} />

          {/* 6. Signature Themes Tabbed Gallery */}
          <ThemesSection lang={lang} reducedMotion={reducedMotion} />

          {/* 7. Pinned Horizontal Portfolio + Lightbox */}
          <PortfolioSection lang={lang} reducedMotion={reducedMotion} />

          {/* 8. Before / After Venue Transformation Slider */}
          <BeforeAfterSection lang={lang} />

          {/* 9. Event Packages (Silver, Featured Gold, Royal) */}
          <PackagesSection lang={lang} reducedMotion={reducedMotion} />

          {/* 10. How It Works Constellation Steps */}
          <ProcessSection lang={lang} reducedMotion={reducedMotion} />

          {/* 11. Client Testimonials Placeholder Carousel */}
          <TestimonialsSection lang={lang} reducedMotion={reducedMotion} />

          {/* 12. FAQ Accordion */}
          <FaqSection lang={lang} reducedMotion={reducedMotion} />

          {/* 13. Inline Two-Column WhatsApp Booking Form */}
          <BookingSection lang={lang} />

          {/* 14. Faisalabad Contact Card + Embedded Google Map */}
          <ContactSection lang={lang} />
        </main>

        {/* 15. Ornate Starfield Footer */}
        <Footer
          lang={lang}
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
        />

        {/* Always-On Floating WhatsApp Concierge Button */}
        <FloatingWhatsApp lang={lang} reducedMotion={reducedMotion} />
      </div>
    </MotionConfig>
  );
}
