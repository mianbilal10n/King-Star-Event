import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { UI_COPY, buildWhatsAppUrl, getImageById, t } from '../config/siteConfig';
import type { Language } from '../types/language';
import { ConstellationField } from './ConstellationField';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  lang: Language;
  reducedMotion: boolean;
  onNavigate: (hash: string) => void;
}

const HERO_IMAGE_IDS = ['royal-stage', 'floral-entrance', 'starry-lighting'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  reducedMotion,
  onNavigate,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], reducedMotion ? [0, 0] : [0, 140]);
  const contentOpacity = useTransform(scrollY, [0, 560], [1, 0.2]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_IMAGE_IDS.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const prefixWords = t(UI_COPY.hero.headlinePrefix, lang).split(' ');
  const accentText = t(UI_COPY.hero.headlineAccent, lang);
  const waUrl = buildWhatsAppUrl(t(UI_COPY.hero.whatsappHeroMsg, lang));

  return (
    <section
      id="top"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex items-end lg:items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-[#0A1230]"
    >
      {/* Parallax Ken Burns Crossfade Layer */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-12 -bottom-16 pointer-events-none"
      >
        {HERO_IMAGE_IDS.map((imgId, idx) => {
          const asset = getImageById(imgId);
          const isCurrent = idx === activeSlide;
          return (
            <motion.div
              key={imgId}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: reducedMotion ? 1 : isCurrent ? 1.07 : 1.01,
              }}
              transition={{
                opacity: { duration: 1.6, ease: 'easeInOut' },
                scale: { duration: 7.5, ease: 'linear' },
              }}
              className="absolute inset-0"
            >
              <img
                src={asset.url}
                alt={t(asset.alt, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Measured Celestial Scrim for High-Contrast Editorial Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A1230] via-[#0A1230]/62 to-[#0A1230]/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0A1230]/85 via-[#0A1230]/35 to-transparent"
      />

      {/* Interactive Constellation & Drifting Gold Dust */}
      <ConstellationField reducedMotion={reducedMotion} density="hero" />

      {/* Main Content Container */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-5xl">
          {/* Location Micro-Label */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className={`text-xs sm:text-sm text-[#F2DC9B] mb-5 ${
              lang === 'ur'
                ? 'font-urdu tracking-normal'
                : 'uppercase tracking-[0.26em]'
            }`}
          >
            {t(UI_COPY.hero.locationLabel, lang)}
          </motion.p>

          {/* Split-Text Word-by-Word Reveal Oversized Display Headline */}
          <h1
            className={`text-[#FBF8F0] leading-[0.98] tracking-tight text-balance mb-6 ${
              lang === 'ur'
                ? 'font-urdu text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.45]'
                : 'font-display text-[clamp(3.15rem,7.8vw,8.25rem)] font-medium'
            }`}
          >
            {prefixWords.map((word, index) => (
              <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom me-[0.26em]">
                <motion.span
                  initial={reducedMotion ? false : { y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.1 + index * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}

            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                initial={reducedMotion ? false : { y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.1 + prefixWords.length * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block gold-foil-text ${
                  lang === 'en' ? 'italic font-normal pr-2' : ''
                }`}
              >
                {accentText}
              </motion.span>
            </span>
          </h1>

          {/* Authentic Urdu Line Beneath */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            dir="rtl"
            className="font-urdu text-lg sm:text-2xl text-[#D4AF5F] mb-5 text-start"
          >
            {UI_COPY.hero.urduSubline}
          </motion.p>

          {/* Editorial Subcopy */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`max-w-2xl text-base sm:text-lg text-[#C9D2E6] leading-relaxed mb-9 ${
              lang === 'ur' ? 'font-urdu text-base sm:text-lg' : ''
            }`}
          >
            {t(UI_COPY.hero.subcopy, lang)}
          </motion.p>

          {/* Two Hero CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
              lang={lang}
              className={lang === 'ur' ? 'font-urdu py-2.5' : ''}
            >
              {t(UI_COPY.hero.primaryCta, lang)}
            </MagneticButton>

            <MagneticButton
              href="#portfolio"
              onClick={() => onNavigate('#portfolio')}
              variant="outline-gold"
              lang={lang}
              className={lang === 'ur' ? 'font-urdu py-2.5' : ''}
            >
              {t(UI_COPY.hero.secondaryCta, lang)}
            </MagneticButton>
          </motion.div>
        </div>

        {/* Slide Indicators + Scroll Cue */}
        <div className="mt-14 lg:mt-16 pt-6 border-t border-[#D4AF5F]/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3" role="tablist" aria-label="Hero showcase slides">
            {HERO_IMAGE_IDS.map((id, idx) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Showcase slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 transition-all duration-300 ${
                  idx === activeSlide
                    ? 'w-10 bg-[#D4AF5F]'
                    : 'w-4 bg-[#C9D2E6]/35 hover:bg-[#D4AF5F]/70'
                }`}
              />
            ))}
          </div>

          <a
            href="#statement"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#statement');
            }}
            className="inline-flex items-center gap-2 text-xs text-[#C9D2E6] hover:text-[#F2DC9B] transition-colors uppercase tracking-[0.2em]"
          >
            <span className={lang === 'ur' ? 'font-urdu tracking-normal normal-case text-sm' : ''}>
              {t(UI_COPY.hero.scrollCue, lang)}
            </span>
            <ChevronDown className="w-4 h-4 text-[#D4AF5F] animate-bounce" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
