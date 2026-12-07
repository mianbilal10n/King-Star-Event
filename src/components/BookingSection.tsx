import React, { useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { UI_COPY, buildWhatsAppUrl, t } from '../config/siteConfig';
import type { Language } from '../types/language';
import { MagneticButton } from './MagneticButton';

interface BookingSectionProps {
  lang: Language;
}

const EVENT_TYPES = [
  { en: 'Full Wedding (Mehndi, Barat & Walima)', ur: 'مکمل شادی (مہندی، بارات اور ولیمہ)' },
  { en: 'Mehndi / Dholki', ur: 'مہندی / ڈھولکی' },
  { en: 'Barat', ur: 'بارات' },
  { en: 'Walima', ur: 'ولیمہ' },
  { en: 'Nikah / Engagement', ur: 'نکاح / منگنی' },
  { en: 'Birthday Celebration', ur: 'سالگرہ کی تقریب' },
  { en: 'Corporate Event', ur: 'کارپوریٹ ایونٹ' },
];

export const BookingSection: React.FC<BookingSectionProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0].en);
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('');
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const hiddenAnchorRef = useRef<HTMLAnchorElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(
        lang === 'ur'
          ? 'براہ کرم اپنا نام درج کریں۔'
          : 'Please enter your name so we can address your inquiry properly.'
      );
      return;
    }
    setError('');

    const message =
      lang === 'ur'
        ? [
            'السلام علیکم! کنگ سٹار ایونٹ پلانر کے لیے بکنگ کی درخواست:',
            `نام: ${name.trim()}`,
            `تقریب: ${eventType}`,
            `تاریخ: ${eventDate || 'ابھی طے ہونی ہے'}`,
            `مہمانوں کی تعداد: ${guests.trim() || 'ابھی طے ہونی ہے'}`,
            `علاقہ / وینیو (فیصل آباد): ${area.trim() || 'فیصل آباد'}`,
            `تفصیلات: ${notes.trim() || 'مشاورت درکار ہے'}`,
          ].join('\n')
        : [
            'Assalam-o-Alaikum! New Event Inquiry for King Star Event Planner:',
            `Name: ${name.trim()}`,
            `Event Type: ${eventType}`,
            `Preferred Date: ${eventDate || 'To be confirmed'}`,
            `Guest Count: ${guests.trim() || 'To be confirmed'}`,
            `Area / Venue in Faisalabad: ${area.trim() || 'Faisalabad'}`,
            `Notes: ${notes.trim() || 'Would like to discuss theme & custom quote'}`,
          ].join('\n');

    const url = buildWhatsAppUrl(message);
    setGeneratedUrl(url);

    // Programmatic native anchor trigger (avoids window.open while opening WhatsApp smoothly)
    requestAnimationFrame(() => {
      hiddenAnchorRef.current?.click();
    });
  };

  const fields = UI_COPY.sections.booking.fields;

  return (
    <section
      id="booking"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#0A1230] starfield-gradient text-[#FBF8F0] border-t border-[#D4AF5F]/20"
    >
      <a
        ref={hiddenAnchorRef}
        href={generatedUrl ?? '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      >
        WhatsApp Redirect
      </a>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p
              className={`text-xs text-[#D4AF5F] mb-3 ${
                lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
              }`}
            >
              {t(UI_COPY.sections.booking.kicker, lang)}
            </p>
            <h2
              className={`text-[#FBF8F0] text-3xl sm:text-5xl leading-[1.08] text-balance mb-6 ${
                lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
              }`}
            >
              {t(UI_COPY.sections.booking.title, lang)}
            </h2>
            <p
              className={`text-sm sm:text-base text-[#C9D2E6] leading-relaxed mb-8 ${
                lang === 'ur' ? 'font-urdu' : ''
              }`}
            >
              {t(UI_COPY.sections.booking.intro, lang)}
            </p>

            <div className="border-t border-[#D4AF5F]/25 pt-6 space-y-3 text-sm text-[#C9D2E6]">
              <p className={lang === 'ur' ? 'font-urdu' : ''}>
                <span className="text-[#D4AF5F] me-2" aria-hidden="true">
                  ✦
                </span>
                {lang === 'ur'
                  ? 'فیصل آباد کے تمام مارکیز، ہالز اور گھریلو لان کے لیے دستیاب'
                  : 'Available for marquees, banquet halls & private residences across Faisalabad'}
              </p>
              <p className={lang === 'ur' ? 'font-urdu' : ''}>
                <span className="text-[#D4AF5F] me-2" aria-hidden="true">
                  ✦
                </span>
                {lang === 'ur'
                  ? 'آپ کی تقریب کے مطابق کسٹم کوٹیشن واٹس ایپ پر'
                  : 'Custom quote tailored to your venue & floral scale on WhatsApp'}
              </p>
            </div>
          </div>

          {/* Right Two-Column Inline Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#D4AF5F]/30 bg-[#101B44]/85 p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className={`block text-xs text-[#F2DC9B] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    {t(fields.name, lang)} *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t(fields.namePlaceholder, lang)}
                    className={`w-full min-h-[46px] px-4 py-3 bg-[#0A1230] border border-[#D4AF5F]/30 text-[#FBF8F0] placeholder:text-[#C9D2E6]/45 focus:outline-none focus:border-[#D4AF5F] transition-colors ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'text-sm'
                    }`}
                  />
                </div>

                {/* Event Type */}
                <div>
                  <label
                    htmlFor="booking-event-type"
                    className={`block text-xs text-[#F2DC9B] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    {t(fields.eventType, lang)}
                  </label>
                  <select
                    id="booking-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className={`w-full min-h-[46px] px-4 py-3 bg-[#0A1230] border border-[#D4AF5F]/30 text-[#FBF8F0] focus:outline-none focus:border-[#D4AF5F] transition-colors ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'text-sm'
                    }`}
                  >
                    {EVENT_TYPES.map((opt) => (
                      <option key={opt.en} value={lang === 'ur' ? opt.ur : opt.en}>
                        {t(opt, lang)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className={`block text-xs text-[#F2DC9B] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    {t(fields.date, lang)}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-3 bg-[#0A1230] border border-[#D4AF5F]/30 text-[#FBF8F0] text-sm focus:outline-none focus:border-[#D4AF5F] transition-colors [color-scheme:dark]"
                  />
                </div>

                {/* Guest Count */}
                <div>
                  <label
                    htmlFor="booking-guests"
                    className={`block text-xs text-[#F2DC9B] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    {t(fields.guests, lang)}
                  </label>
                  <input
                    id="booking-guests"
                    type="text"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder={t(fields.guestsPlaceholder, lang)}
                    className={`w-full min-h-[46px] px-4 py-3 bg-[#0A1230] border border-[#D4AF5F]/30 text-[#FBF8F0] placeholder:text-[#C9D2E6]/45 focus:outline-none focus:border-[#D4AF5F] transition-colors ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'text-sm'
                    }`}
                  />
                </div>

                {/* Area in Faisalabad */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-area"
                    className={`block text-xs text-[#F2DC9B] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    {t(fields.area, lang)}
                  </label>
                  <input
                    id="booking-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={t(fields.areaPlaceholder, lang)}
                    className={`w-full min-h-[46px] px-4 py-3 bg-[#0A1230] border border-[#D4AF5F]/30 text-[#FBF8F0] placeholder:text-[#C9D2E6]/45 focus:outline-none focus:border-[#D4AF5F] transition-colors ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'text-sm'
                    }`}
                  />
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className={`block text-xs text-[#F2DC9B] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    {t(fields.notes, lang)}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t(fields.notesPlaceholder, lang)}
                    className={`w-full px-4 py-3 bg-[#0A1230] border border-[#D4AF5F]/30 text-[#FBF8F0] placeholder:text-[#C9D2E6]/45 focus:outline-none focus:border-[#D4AF5F] transition-colors resize-y ${
                      lang === 'ur' ? 'font-urdu text-sm' : 'text-sm'
                    }`}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className={`mt-4 text-sm text-[#F2DC9B] ${lang === 'ur' ? 'font-urdu' : ''}`}>
                  {error}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <MagneticButton
                  type="submit"
                  variant="gold"
                  lang={lang}
                  className={`w-full sm:w-auto ${lang === 'ur' ? 'font-urdu py-2.5' : ''}`}
                >
                  {t(UI_COPY.sections.booking.submitBtn, lang)}
                </MagneticButton>
              </div>

              {generatedUrl && (
                <div className="mt-6 p-4 border border-[#D4AF5F]/50 bg-[#0A1230] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#25D366] shrink-0" />
                    <span className={`text-sm text-[#FBF8F0] ${lang === 'ur' ? 'font-urdu' : ''}`}>
                      {t(UI_COPY.sections.booking.readyTitle, lang)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 bg-[#25D366] text-[#0A1230] font-semibold text-xs sm:text-sm hover:brightness-110 transition whitespace-nowrap ${
                        lang === 'ur' ? 'font-urdu' : ''
                      }`}
                    >
                      {t(UI_COPY.sections.booking.readyOpenBtn, lang)}
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
