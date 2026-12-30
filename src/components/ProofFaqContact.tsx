import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  BUSINESS,
  FAQS,
  ISLAMABAD_GROUPS,
  RAWALPINDI_GROUPS,
  saveLanguagePreference,
  trackContactClick,
  type Locale,
} from '../data/content';
import { CallButton, WhatsAppButton } from './ActionButtons';

interface ProofFaqContactProps {
  locale: Locale;
}

export function ProofFaqContact({ locale }: ProofFaqContactProps) {
  const isUr = locale === 'ur';
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const generalWhatsAppMsg = isUr
    ? 'السلام علیکم، مجھے راولپنڈی/اسلام آباد میں صوفہ، کارپٹ، میٹریس یا پردوں کی کلیننگ کے لیے بات کرنی ہے۔'
    : 'Assalam-o-Alaikum, I would like to ask about sofa, carpet, mattress or curtain cleaning.';

  const alternateHref = isUr ? '/' : '/ur/';

  return (
    <>
      {/* SECTION 5A: PROOF & FAQ on Charcoal (#1F1D1B) */}
      <section
        id="reviews-faq"
        className="dark-surface bg-[#1F1D1B] py-[72px] md:py-[128px] text-[#FAF6EF]"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          {/* Reviews Block */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
          >
            {/* Left Rating Summary */}
            <div className="lg:col-span-5 text-start">
              <p className="mb-3 font-mono text-[12px] tracking-[0.06em] text-[#C9C1B6]">
                {isUr ? 'گوگل ریویوز' : 'Google reviews'}
              </p>
              <h2
                className={`text-[#FAF6EF] text-balance ${
                  isUr
                    ? 'font-ur-display text-[30px] sm:text-[38px] leading-[2.0]'
                    : 'font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]'
                }`}
              >
                {isUr
                  ? 'گوگل بزنس پروفائل پر درج ریٹنگ'
                  : 'What customers left on Google'}
              </h2>

              <div className="mt-8 flex items-baseline gap-4">
                <span className="font-serif text-[68px] leading-none text-[#FAF6EF] tabular-nums">
                  {BUSINESS.rating}
                </span>
                <div>
                  <div
                    className="flex items-center gap-1 text-[#C9A24B]"
                    aria-label={`${BUSINESS.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-current"
                        strokeWidth={1.75}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-[15px] text-[#C9C1B6] tabular-nums">
                    {isUr
                      ? `${BUSINESS.reviewCount} گوگل ریویوز`
                      : `${BUSINESS.reviewCount} Google reviews`}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick('review', 'see_all', locale)}
                  className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-[#FAF6EF]/30 px-5 text-[14px] font-medium text-[#FAF6EF] hover:bg-[#FAF6EF]/10 transition-colors"
                >
                  <span>
                    {isUr
                      ? 'گوگل پر تمام ریویوز دیکھیں'
                      : 'See all reviews on Google'}
                  </span>
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                </a>

                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackContactClick('review', 'leave_review', locale)
                  }
                  className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-[#FAF6EF] px-5 text-[14px] font-semibold text-[#1F1D1B] hover:bg-[#EFE6D8] transition-colors"
                >
                  <span>
                    {isUr
                      ? 'سروس لی ہے؟ ریویو دیں'
                      : 'Used our service? Leave a review'}
                  </span>
                </a>
              </div>
            </div>

            {/* Right Honest Reviews Placeholder Card (zero fabricated reviews) */}
            <div className="lg:col-span-7">
              <div className="swatch-card-dark bg-[#292623] p-7 sm:p-9 text-start">
                <p className="font-mono text-[12px] text-[#C9C1B6]">
                  {isUr ? 'گوگل ریویوز کا اندراج' : 'Verbatim Google reviews'}
                </p>
                <p className="mt-4 text-[17px] leading-[1.7] text-[#FAF6EF]/92">
                  {isUr
                    ? 'یہ ویب سائٹ جعلی ریویوز نہیں دکھاتی۔ گوگل بزنس پروفائل سے اصل کسٹمر ریویوز اور مالک کے جوابات یہاں شامل کرنے کے لیے ابھی درکار ہیں۔ تب تک آپ اوپر دیے گئے لنک سے گوگل پر اصل ریویوز پڑھ سکتے ہیں۔'
                    : 'Only real, verbatim Google reviews belong here. The full review texts, reviewer names, and owner replies from the Google Business Profile are not pasted in yet. You can read them directly on Google using the link alongside.'}
                </p>
                <p className="mt-5 font-mono text-[12px] text-[#C9C1B6]">
                  {isUr
                    ? 'واٹس ایپ پر میسج کریں اور مالک سے مزید معلومات یا کام کی تصاویر مانگیں۔'
                    : 'Message us on WhatsApp to confirm details or ask for work photos.'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="my-16 border-t border-[#FAF6EF]/12 md:my-24" />

          {/* FAQ Accordion */}
          <div id="faq" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 text-start">
              <p className="mb-3 font-mono text-[12px] tracking-[0.06em] text-[#C9C1B6]">
                {isUr ? 'عام سوالات' : 'FAQ'}
              </p>
              <h2
                className={`text-[#FAF6EF] text-balance ${
                  isUr
                    ? 'font-ur-display text-[28px] sm:text-[34px] leading-[2.0]'
                    : 'font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12]'
                }`}
              >
                {isUr
                  ? 'اکثر پوچھے جانے والے سوالات'
                  : 'Questions before you message'}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#FAF6EF]/14 border-y border-[#FAF6EF]/14">
              {FAQS[locale].map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-start text-[#FAF6EF] hover:text-[#EFE6D8] transition-colors cursor-pointer"
                    >
                      <span
                        className={
                          isUr
                            ? 'text-[18px] font-semibold leading-[1.7]'
                            : 'text-[17px] font-medium leading-[1.4]'
                        }
                      >
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#C9A24B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReduced
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReduced
                              ? undefined
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: 0.24,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p
                            className={`pb-5 pe-8 text-[#C9C1B6] ${
                              isUr
                                ? 'text-[17px] leading-[1.9]'
                                : 'text-[16px] leading-[1.65]'
                            }`}
                          >
                            {item.a}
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

      {/* SECTION 5B: CONTACT on Cream (#FAF6EF) */}
      <section
        id="contact"
        className="bg-[#FAF6EF] py-[72px] md:py-[128px]"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left info */}
            <div className="lg:col-span-5 text-start">
              <p className="mb-3 font-mono text-[12px] tracking-[0.06em] text-[#0F5C63]">
                {isUr ? 'رابطہ' : 'Contact'}
              </p>
              <h2
                className={`text-[#1F1D1B] text-balance ${
                  isUr
                    ? 'font-ur-display text-[30px] sm:text-[38px] leading-[2.0]'
                    : 'font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]'
                }`}
              >
                {isUr ? 'پتہ اور رابطہ نمبر' : 'Find or message us'}
              </h2>

              <div className="mt-8 space-y-5 text-[16px] text-[#1F1D1B]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#0F5C63]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p dir="ltr" className="font-medium leading-[1.5]">
                      {BUSINESS.address}
                    </p>
                    <a
                      href={BUSINESS.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackContactClick('directions', 'contact', locale)
                      }
                      className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0F5C63] underline underline-offset-4 hover:text-[#0A4348]"
                    >
                      <span>{isUr ? 'راستہ دیکھیں' : 'Get directions'}</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock
                    className="h-5 w-5 shrink-0 text-[#0F5C63]"
                    strokeWidth={1.75}
                  />
                  <span>
                    {isUr
                      ? '24 گھنٹے کھلا ہے (گوگل پروفائل کے مطابق)'
                      : 'Open 24 hours'}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    className="h-5 w-5 shrink-0 text-[#0F5C63]"
                    strokeWidth={1.75}
                  />
                  <a
                    href={BUSINESS.phoneHref}
                    dir="ltr"
                    onClick={() =>
                      trackContactClick('call', 'contact_text', locale)
                    }
                    className="font-semibold tabular-nums hover:text-[#0F5C63] transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  locale={locale}
                  message={generalWhatsAppMsg}
                  label={isUr ? 'واٹس ایپ کریں' : 'WhatsApp us'}
                  source="contact"
                />
                <CallButton
                  locale={locale}
                  label={isUr ? 'کال کریں' : 'Call Now'}
                  source="contact"
                  variant="teal"
                />
              </div>
            </div>

            {/* Right lazy-loaded Google Map */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[24px] border border-[#1F1D1B]/14 bg-[#EFE6D8] aspect-[4/3] w-full">
                <iframe
                  title={
                    isUr
                      ? 'صوفہ کلین میکس راولپنڈی کا نقشہ'
                      : 'Sofa Clean Max Rawalpindi map'
                  }
                  src={BUSINESS.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <p className="mt-2.5 text-end font-mono text-[11px] text-[#5E5750]">
                {isUr
                  ? 'چاہ سلطان، راولپنڈی (درست گلی کا پن مالک سے تصدیق کریں)'
                  : 'Chah Sultan, Rawalpindi 46000 (confirm exact street pin with owner)'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Charcoal CTA Band */}
      <section className="dark-surface bg-[#1F1D1B] py-[72px] md:py-[96px] text-[#FAF6EF]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <h2
            className={`max-w-[660px] text-[#FAF6EF] text-balance text-start ${
              isUr
                ? 'font-ur-display text-[28px] sm:text-[36px] leading-[2.0]'
                : 'font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.1]'
            }`}
          >
            {isUr
              ? 'صوفہ، کارپٹ، میٹریس یا پردے؟ ابھی واٹس ایپ پر میسج کریں۔'
              : 'Sofa, carpet, mattress or curtains? Message us now.'}
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <WhatsAppButton
              locale={locale}
              message={generalWhatsAppMsg}
              label={isUr ? 'واٹس ایپ کریں' : 'WhatsApp us'}
              source="closing_band"
            />
            <CallButton
              locale={locale}
              label={BUSINESS.phoneDisplay}
              source="closing_band"
              variant="cream"
            />
          </div>
        </div>
      </section>

      {/* Footer on Charcoal */}
      <footer className="dark-surface bg-[#1F1D1B] border-t border-[#FAF6EF]/12 pb-28 pt-14 text-[#C9C1B6] md:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5 text-start">
              <p
                className={`text-[#FAF6EF] ${
                  isUr
                    ? 'font-ur-display text-[28px] leading-[1.9]'
                    : 'font-serif text-[28px] leading-none'
                }`}
              >
                {isUr ? BUSINESS.brandUr : BUSINESS.brandEn}
              </p>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#C9C1B6]">
                {isUr
                  ? `گوگل پر درج نام: ${BUSINESS.googleName}`
                  : `Listed on Google as ${BUSINESS.googleName}`}
              </p>
              <p dir="ltr" className="mt-3 text-[14px] text-[#FAF6EF]/90">
                {BUSINESS.address}
              </p>
              <a
                href={BUSINESS.phoneHref}
                dir="ltr"
                onClick={() => trackContactClick('call', 'footer', locale)}
                className="mt-1 inline-block text-[15px] font-medium text-[#FAF6EF] tabular-nums hover:underline"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div className="md:col-span-5 text-start text-[13px] leading-[1.7] text-[#C9C1B6]">
              <p className="font-mono text-[11px] text-[#FAF6EF]/80 mb-2">
                {isUr ? 'راولپنڈی اور اسلام آباد' : 'Areas listed'}
              </p>
              <p dir="ltr">
                {[
                  ...RAWALPINDI_GROUPS.flatMap((g) => g.areas),
                  ...ISLAMABAD_GROUPS.flatMap((g) => g.areas),
                ].join(' · ')}
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col items-start md:items-end gap-3">
              <a
                href={alternateHref}
                onClick={() => saveLanguagePreference(isUr ? 'en' : 'ur')}
                className="inline-flex h-10 items-center rounded-[10px] border border-[#FAF6EF]/25 px-4 text-[14px] font-medium text-[#FAF6EF] hover:bg-[#FAF6EF]/10 transition-colors"
              >
                {isUr ? 'English' : 'اردو'}
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick('review', 'footer', locale)}
                className="text-[14px] text-[#FAF6EF]/85 underline underline-offset-4 hover:text-[#FAF6EF]"
              >
                {isUr ? 'گوگل ریویوز' : 'Google reviews'}
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#FAF6EF]/10 pt-6 text-[13px] text-[#C9C1B6] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {BUSINESS.brandEn}.{' '}
              {isUr ? 'جملہ حقوق محفوظ ہیں۔' : 'All rights reserved.'}
            </p>
            <p className="font-mono text-[11px]">
              {isUr
                ? 'اردو نام اور تفصیلات مالک سے تصدیق کریں'
                : 'Confirm Urdu name, logo & prices with owner'}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
