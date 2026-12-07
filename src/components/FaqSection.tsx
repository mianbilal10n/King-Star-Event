import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS, UI_COPY, t } from '../config/siteConfig';
import type { Language } from '../types/language';

interface FaqSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang, reducedMotion }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FBF8F0] text-[#0A1230]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p
              className={`text-xs font-semibold text-[#8E1B3A] mb-3 ${
                lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
              }`}
            >
              {t(UI_COPY.sections.faq.kicker, lang)}
            </p>
            <h2
              className={`text-[#0A1230] text-3xl sm:text-5xl leading-[1.1] text-balance ${
                lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
              }`}
            >
              {t(UI_COPY.sections.faq.title, lang)}
            </h2>
          </div>

          <div className="lg:col-span-7 border-t border-[#16285C]/20">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#16285C]/20">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-start group focus-visible:outline-2 focus-visible:outline-[#D4AF5F]"
                  >
                    <span
                      className={`text-lg sm:text-xl text-[#0A1230] group-hover:text-[#16285C] transition-colors ${
                        lang === 'ur' ? 'font-urdu text-lg' : 'font-display font-medium'
                      }`}
                    >
                      {t(item.question, lang)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 shrink-0 rounded-full border border-[#16285C]/25 flex items-center justify-center text-[#0A1230] group-hover:border-[#D4AF5F] group-hover:bg-[#D4AF5F]/15 transition-colors"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`pb-6 text-sm sm:text-base text-[#16285C] leading-relaxed max-w-2xl ${
                            lang === 'ur' ? 'font-urdu' : ''
                          }`}
                        >
                          {t(item.answer, lang)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
