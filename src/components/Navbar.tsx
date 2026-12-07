import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { BUSINESS_CONFIG, UI_COPY, buildWhatsAppUrl, t } from '../config/siteConfig';
import type { Language } from '../types/language';
import { CrownStarEmblem } from './BrandEmblem';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onNavigate: (hash: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#services', label: t(UI_COPY.nav.services, lang) },
    { href: '#themes', label: t(UI_COPY.nav.themes, lang) },
    { href: '#portfolio', label: t(UI_COPY.nav.portfolio, lang) },
    { href: '#packages', label: t(UI_COPY.nav.packages, lang) },
    { href: '#contact', label: t(UI_COPY.nav.contact, lang) },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  const navWaUrl = buildWhatsAppUrl(t(UI_COPY.hero.whatsappHeroMsg, lang));

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0A1230]/90 backdrop-blur-md border-b border-[#D4AF5F]/20 shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-[#0A1230]/75 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="flex items-center gap-2.5 text-[#FBF8F0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF5F]"
        >
          <CrownStarEmblem className="w-7 h-7 lg:w-8 lg:h-8 shrink-0" />
          <span
            className={`font-display text-lg lg:text-xl tracking-wide font-semibold ${
              lang === 'ur' ? 'font-urdu text-base lg:text-lg leading-none pt-1' : ''
            }`}
          >
            {lang === 'ur' ? BUSINESS_CONFIG.urduName : 'King Star'}
          </span>
        </a>

        {/* Zone 2: Horizontal Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`relative py-1 text-sm text-[#C9D2E6] hover:text-[#F2DC9B] transition-colors whitespace-nowrap shrink-0 group ${
                lang === 'ur' ? 'font-urdu text-sm leading-normal' : 'tracking-wide'
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-px bg-[#D4AF5F] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary WhatsApp CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
            className="min-h-[40px] px-3 py-1.5 text-xs font-medium tracking-wider border border-[#D4AF5F]/40 text-[#F2DC9B] hover:bg-[#D4AF5F]/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF5F]"
          >
            {lang === 'en' ? 'EN / اردو' : 'اردو / EN'}
          </button>

          <a
            href={navWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className={`hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 lg:px-5 py-2 text-xs lg:text-sm font-semibold bg-[#D4AF5F] text-[#0A1230] hover:bg-[#F2DC9B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF5F] ${
              lang === 'ur' ? 'font-urdu leading-normal py-1' : ''
            }`}
          >
            {t(UI_COPY.nav.bookCta, lang)}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FBF8F0] border border-[#D4AF5F]/30 hover:border-[#D4AF5F] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Thin Gold Scroll-Progress Line directly beneath navbar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] w-full bg-gradient-to-r from-[#9C762C] via-[#F2DC9B] to-[#D4AF5F] origin-left"
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#0A1230]/98 border-t border-[#D4AF5F]/20 px-6 py-6 flex flex-col gap-2"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`min-h-[44px] flex items-center text-base text-[#FBF8F0] hover:text-[#D4AF5F] border-b border-[#D4AF5F]/10 py-2 ${
                lang === 'ur' ? 'font-urdu' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={navWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className={`mt-3 min-h-[48px] flex items-center justify-center bg-[#D4AF5F] text-[#0A1230] font-semibold text-sm ${
              lang === 'ur' ? 'font-urdu' : ''
            }`}
          >
            {t(UI_COPY.nav.bookCta, lang)}
          </a>
        </nav>
      )}
    </header>
  );
};
