import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICES_LIST,
  UI_COPY,
  buildWhatsAppUrl,
  getImageById,
  t,
  type ServiceItem,
} from '../config/siteConfig';
import type { Language } from '../types/language';
import { LuxuryImage } from './LuxuryImage';

interface ServicesSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

const ServiceBentoCard: React.FC<{
  service: ServiceItem;
  lang: Language;
  reducedMotion: boolean;
  index: number;
}> = ({ service, lang, reducedMotion, index }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const asset = getImageById(service.imageId);
  const waUrl = buildWhatsAppUrl(t(service.whatsappContext, lang));
  const ArrowIcon = lang === 'ur' ? ArrowLeft : ArrowRight;

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const onMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-cursor="view"
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`group relative overflow-hidden border border-[#D4AF5F]/25 bg-[#101B44] min-h-[340px] sm:min-h-[380px] flex flex-col justify-end ${service.spanClass}`}
    >
      <div className="absolute inset-0">
        <LuxuryImage
          src={asset.url}
          alt={t(asset.alt, lang)}
          className="w-full h-full"
          imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
          objectPosition={asset.objectPosition}
          fallbackTitle={t(service.title, lang)}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A1230] via-[#0A1230]/72 to-[#0A1230]/20 group-hover:via-[#0A1230]/80 transition-colors duration-300"
        />
      </div>

      <div className="relative z-10 p-6 sm:p-8 flex flex-col gap-3">
        <div className="flex items-center gap-3 text-xs text-[#D4AF5F] tabular-nums">
          <span className="font-semibold tracking-[0.2em]">{service.number}</span>
          <span aria-hidden="true">·</span>
          <span className={lang === 'ur' ? 'font-urdu text-xs' : 'uppercase tracking-[0.18em]'}>
            {t(service.subtitle, lang)}
          </span>
        </div>

        <h3
          className={`text-[#FBF8F0] text-2xl sm:text-3xl font-medium ${
            lang === 'ur' ? 'font-urdu text-xl sm:text-2xl leading-[1.7]' : 'font-display'
          }`}
        >
          {t(service.title, lang)}
        </h3>

        <p
          className={`text-sm sm:text-[15px] text-[#C9D2E6] max-w-xl leading-relaxed ${
            lang === 'ur' ? 'font-urdu' : ''
          }`}
        >
          {t(service.description, lang)}
        </p>

        <div className="pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F2DC9B] hover:text-[#FBF8F0] border-b border-[#D4AF5F]/45 hover:border-[#F2DC9B] pb-1 transition-colors whitespace-nowrap ${
              lang === 'ur' ? 'font-urdu' : 'tracking-wide'
            }`}
          >
            <span>{t(UI_COPY.sections.services.bookBtn, lang)}</span>
            <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, reducedMotion }) => {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#0A1230] starfield-gradient text-[#FBF8F0]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <p
              className={`text-xs text-[#D4AF5F] mb-3 ${
                lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
              }`}
            >
              {t(UI_COPY.sections.services.kicker, lang)}
            </p>
            <h2
              className={`text-[#FBF8F0] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance ${
                lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
              }`}
            >
              {t(UI_COPY.sections.services.title, lang)}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p
              className={`text-sm sm:text-base text-[#C9D2E6] leading-relaxed ${
                lang === 'ur' ? 'font-urdu' : ''
              }`}
            >
              {t(UI_COPY.sections.services.subtitle, lang)}
            </p>
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {SERVICES_LIST.map((service, idx) => (
            <ServiceBentoCard
              key={service.id}
              service={service}
              lang={lang}
              reducedMotion={reducedMotion}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
