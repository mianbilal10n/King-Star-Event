import React from 'react';
import {
  BUSINESS_CONFIG,
  SERVICES_LIST,
  UI_COPY,
  buildCallUrl,
  buildWhatsAppUrl,
  t,
} from '../config/siteConfig';
import type { Language } from '../types/language';
import { CrownStarEmblem } from './BrandEmblem';
import { ConstellationField } from './ConstellationField';

interface FooterProps {
  lang: Language;
  reducedMotion: boolean;
  onNavigate: (hash: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, reducedMotion, onNavigate }) => {
  const quickLinks = [
    { href: '#services', label: t(UI_COPY.nav.services, lang) },
    { href: '#themes', label: t(UI_COPY.nav.themes, lang) },
    { href: '#portfolio', label: t(UI_COPY.nav.portfolio, lang) },
    { href: '#packages', label: t(UI_COPY.nav.packages, lang) },
    { href: '#booking', label: t(UI_COPY.sections.booking.kicker, lang) },
    { href: '#contact', label: t(UI_COPY.nav.contact, lang) },
  ];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="relative bg-[#0A1230] text-[#FBF8F0] border-t border-[#D4AF5F]/25 overflow-hidden">
      <ConstellationField reducedMotion={reducedMotion} density="footer" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-12">
        {/* Multi-column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#D4AF5F]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <CrownStarEmblem className="w-9 h-9" />
              <div>
                <p className={`font-display text-2xl text-[#FBF8F0] ${lang === 'ur' ? 'font-urdu' : ''}`}>
                  {lang === 'ur' ? BUSINESS_CONFIG.urduName : BUSINESS_CONFIG.name}
                </p>
                <p className={`text-xs text-[#D4AF5F] ${lang === 'ur' ? 'font-urdu' : ''}`}>
                  {lang === 'ur' ? BUSINESS_CONFIG.urduCity : BUSINESS_CONFIG.city}
                </p>
              </div>
            </div>
            <p className={`text-sm text-[#C9D2E6] max-w-sm leading-relaxed ${lang === 'ur' ? 'font-urdu' : ''}`}>
              {t(UI_COPY.hero.subcopy, lang)}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3
              className={`text-xs text-[#D4AF5F] mb-4 ${
                lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.22em]'
              }`}
            >
              {t(UI_COPY.footer.quickLinksTitle, lang)}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C9D2E6]">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLink(e, link.href)}
                    className={`hover:text-[#F2DC9B] transition-colors ${lang === 'ur' ? 'font-urdu' : ''}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3
              className={`text-xs text-[#D4AF5F] mb-4 ${
                lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.22em]'
              }`}
            >
              {t(UI_COPY.footer.servicesTitle, lang)}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C9D2E6]">
              {SERVICES_LIST.map((srv) => (
                <li key={srv.id}>
                  <a
                    href={buildWhatsAppUrl(t(srv.whatsappContext, lang))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hover:text-[#F2DC9B] transition-colors ${lang === 'ur' ? 'font-urdu' : ''}`}
                  >
                    {t(srv.title, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3 text-sm text-[#C9D2E6]">
            <h3
              className={`text-xs text-[#D4AF5F] mb-4 ${
                lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.22em]'
              }`}
            >
              {t(UI_COPY.footer.contactTitle, lang)}
            </h3>
            <p className="text-[#FBF8F0]">{BUSINESS_CONFIG.address}</p>
            <p className={`text-xs text-[#C9D2E6]/80 ${lang === 'ur' ? 'font-urdu' : ''}`}>
              {lang === 'ur' ? BUSINESS_CONFIG.urduAddressNote : BUSINESS_CONFIG.addressSuggestion}
            </p>
            <p dir="ltr" className="pt-1 text-[#F2DC9B] tabular-nums">
              <a href={buildCallUrl()} className="hover:underline">
                +{BUSINESS_CONFIG.whatsappNumber}
              </a>
            </p>
            <p className="pt-1">
              <a
                href={buildWhatsAppUrl(t(UI_COPY.floatingWa.defaultMsg, lang))}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block text-[#D4AF5F] border-b border-[#D4AF5F]/50 hover:border-[#F2DC9B] pb-0.5 ${
                  lang === 'ur' ? 'font-urdu' : ''
                }`}
              >
                {t(UI_COPY.sections.contact.waBtn, lang)}
              </a>
            </p>
          </div>
        </div>

        {/* Dedicated Giant Outlined Wordmark Display Band under Stars */}
        <div className="py-10 sm:py-14 text-center select-none overflow-hidden">
          <p
            dir="ltr"
            className="font-display font-semibold tracking-[0.08em] text-[clamp(3.25rem,11.5vw,10.5rem)] leading-none text-stroke-gold"
          >
            KING STAR
          </p>
        </div>

        {/* Closing Urdu Blessing & Location Line */}
        <div className="pt-6 border-t border-[#D4AF5F]/15 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-start">
          <p dir="rtl" className="font-urdu text-base sm:text-lg text-[#F2DC9B]">
            {UI_COPY.footer.blessing}
          </p>
          <p className={`text-xs text-[#C9D2E6]/80 ${lang === 'ur' ? 'font-urdu' : 'tracking-wide'}`}>
            {t(UI_COPY.footer.rights, lang)}
          </p>
        </div>
      </div>
    </footer>
  );
};
