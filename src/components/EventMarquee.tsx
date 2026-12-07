import React from 'react';
import { UI_COPY, t } from '../config/siteConfig';
import type { Language } from '../types/language';

interface EventMarqueeProps {
  lang: Language;
}

export const EventMarquee: React.FC<EventMarqueeProps> = ({ lang }) => {
  const items = UI_COPY.marquee.items;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <section
      aria-label="Event Categories"
      dir="ltr"
      className="relative py-7 sm:py-9 bg-[#0A1230] border-y border-[#D4AF5F]/20 overflow-hidden select-none"
    >
      <div className="flex w-max animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item.en}-${idx}`} className="flex items-center shrink-0">
            <span
              className={`px-6 sm:px-10 text-stroke-gold font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight hover:text-[#D4AF5F] transition-colors duration-300 ${
                lang === 'ur' ? 'font-urdu text-3xl sm:text-4xl' : ''
              }`}
            >
              {t(item, lang)}
            </span>
            <span aria-hidden="true" className="text-[#D4AF5F]/75 text-lg">
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
