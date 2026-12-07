import React from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  UI_COPY,
  buildCallUrl,
  buildWhatsAppUrl,
  t,
} from '../config/siteConfig';
import type { Language } from '../types/language';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    BUSINESS_CONFIG.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const waUrl = buildWhatsAppUrl(t(UI_COPY.floatingWa.defaultMsg, lang));
  const callUrl = buildCallUrl();

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FBF8F0] text-[#0A1230]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p
            className={`text-xs font-semibold text-[#8E1B3A] mb-3 ${
              lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
            }`}
          >
            {t(UI_COPY.sections.contact.kicker, lang)}
          </p>
          <h2
            className={`text-[#0A1230] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance ${
              lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
            }`}
          >
            {t(UI_COPY.sections.contact.title, lang)}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Address & Direct Channels Card */}
          <div className="lg:col-span-5 border border-[#16285C]/20 bg-white p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#8E1B3A] shrink-0 mt-1" />
                <div>
                  <p
                    className={`text-xs text-[#16285C]/70 mb-1 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.18em]'
                    }`}
                  >
                    {t(UI_COPY.sections.contact.addressLabel, lang)}
                  </p>
                  <p className="text-lg font-medium text-[#0A1230]">
                    {BUSINESS_CONFIG.address}
                  </p>
                  <p
                    className={`text-sm text-[#16285C]/80 mt-1 ${
                      lang === 'ur' ? 'font-urdu' : ''
                    }`}
                  >
                    {lang === 'ur'
                      ? BUSINESS_CONFIG.urduAddressNote
                      : `${t(UI_COPY.sections.contact.suggestionLabel, lang)}: ${BUSINESS_CONFIG.addressSuggestion}`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#8E1B3A] shrink-0 mt-1" />
                <div>
                  <p
                    className={`text-xs text-[#16285C]/70 mb-1 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.18em]'
                    }`}
                  >
                    {t(UI_COPY.sections.contact.phoneLabel, lang)}
                  </p>
                  <p className="text-lg font-medium text-[#0A1230] tabular-nums" dir="ltr">
                    +{BUSINESS_CONFIG.whatsappNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#8E1B3A] shrink-0 mt-1" />
                <div>
                  <p
                    className={`text-xs text-[#16285C]/70 mb-1 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.18em]'
                    }`}
                  >
                    {t(UI_COPY.sections.contact.hoursLabel, lang)}
                  </p>
                  <p className={`text-sm sm:text-base text-[#0A1230] ${lang === 'ur' ? 'font-urdu' : ''}`}>
                    {t(BUSINESS_CONFIG.hoursPlaceholder, lang)}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#16285C]/15 flex flex-wrap gap-3">
              <MagneticButton
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="gold"
                lang={lang}
                className={`flex-1 ${lang === 'ur' ? 'font-urdu py-2.5' : ''}`}
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>{t(UI_COPY.sections.contact.waBtn, lang)}</span>
                </span>
              </MagneticButton>

              <MagneticButton
                href={callUrl}
                variant="outline-navy"
                lang={lang}
                showArrow={false}
                className={lang === 'ur' ? 'font-urdu py-2.5' : ''}
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{t(UI_COPY.sections.contact.callBtn, lang)}</span>
                </span>
              </MagneticButton>
            </div>
          </div>

          {/* Embedded Google Map of Faisalabad */}
          <div className="lg:col-span-7 min-h-[380px] lg:min-h-[460px] border border-[#16285C]/20 overflow-hidden bg-[#E9E4D8]">
            <iframe
              title="King Star Event Planner Faisalabad Location Map"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[380px] lg:min-h-[460px] border-0 grayscale-[20%] contrast-[1.04]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
