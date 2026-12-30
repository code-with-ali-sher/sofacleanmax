import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Armchair,
  ArrowDown,
  BedDouble,
  Layers,
  PanelTop,
  Phone,
  Star,
} from 'lucide-react';
import {
  BUSINESS,
  saveLanguagePreference,
  trackContactClick,
  type ItemKey,
  type Locale,
} from '../data/content';
import { CallButton, WhatsAppButton } from './ActionButtons';

interface HeroSectionProps {
  locale: Locale;
  onSelectQuickItem: (item: ItemKey) => void;
  onHeroLoaded: () => void;
}

const TILE_ITEMS: {
  key: ItemKey;
  label: Record<Locale, string>;
  Icon: typeof Armchair;
}[] = [
  { key: 'sofa', label: { en: 'Sofa', ur: 'صوفہ' }, Icon: Armchair },
  { key: 'carpet', label: { en: 'Carpet and rug', ur: 'کارپٹ اور قالین' }, Icon: Layers },
  { key: 'mattress', label: { en: 'Mattress', ur: 'میٹریس' }, Icon: BedDouble },
  { key: 'curtains', label: { en: 'Curtains', ur: 'پردے' }, Icon: PanelTop },
];

export function HeroSection({
  locale,
  onSelectQuickItem,
  onHeroLoaded,
}: HeroSectionProps) {
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const isUr = locale === 'ur';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroWhatsAppMsg = isUr
    ? 'السلام علیکم، مجھے راولپنڈی/اسلام آباد میں صوفہ، کارپٹ، میٹریس یا پردوں کی کلیننگ کے بارے میں معلوم کرنا ہے۔'
    : 'Assalam-o-Alaikum, I would like to ask about sofa, carpet, mattress or curtain cleaning in Rawalpindi/Islamabad.';

  const alternateHref = isUr ? '/' : '/ur/';

  const lineVariants = {
    hidden: { opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: prefersReduced
        ? { duration: 0 }
        : {
            duration: 0.6,
            delay: 0.08 * i,
            ease: [0.16, 1, 0.3, 1] as const,
          },
    }),
  };

  return (
    <>
      {/* Fixed Header — transparent over hero, solid cream after 40px scroll */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#FAF6EF]/95 backdrop-blur-sm border-b border-[#1F1D1B]/10 text-[#1F1D1B]'
            : 'bg-transparent text-[#FAF6EF]'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6">
          {/* Brand Wordmark */}
          <a
            href={isUr ? '/ur/' : '/'}
            className={`whitespace-nowrap shrink-0 tracking-tight transition-colors ${
              isUr
                ? 'font-ur-display text-[22px] sm:text-[26px] leading-[1.8]'
                : 'font-serif text-[22px] sm:text-[25px] leading-none'
            }`}
          >
            {isUr ? BUSINESS.brandUr : BUSINESS.brandEn}
          </a>

          {/* Controls */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <a
              href={alternateHref}
              onClick={() => saveLanguagePreference(isUr ? 'en' : 'ur')}
              className={`inline-flex h-10 items-center justify-center rounded-[10px] border px-3 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                scrolled
                  ? 'border-[#1F1D1B]/20 text-[#1F1D1B] hover:border-[#0F5C63] hover:text-[#0F5C63]'
                  : 'border-[#FAF6EF]/40 text-[#FAF6EF] hover:bg-[#FAF6EF]/15'
              }`}
              aria-label={isUr ? 'Switch to English' : 'اردو میں دیکھیں'}
            >
              {isUr ? 'English' : 'اردو'}
            </a>

            <span
              className={`hidden md:inline-block font-mono text-[12px] whitespace-nowrap shrink-0 ${
                scrolled ? 'text-[#5E5750]' : 'text-[#FAF6EF]/90'
              }`}
            >
              {isUr ? '24 گھنٹے دستیاب' : 'Open 24 hours'}
            </span>

            {/* Desktop Call button */}
            <a
              href={BUSINESS.phoneHref}
              onClick={() => trackContactClick('call', 'header', locale)}
              className={`hidden sm:inline-flex h-11 items-center gap-2 rounded-[12px] px-4 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                scrolled
                  ? 'bg-[#0F5C63] text-[#FAF6EF] hover:bg-[#0A4348]'
                  : 'bg-[#FAF6EF] text-[#1F1D1B] hover:bg-[#EFE6D8]'
              }`}
            >
              <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>{isUr ? 'کال کریں' : 'Call Now'}</span>
            </a>

            {/* Mobile Call icon button */}
            <a
              href={BUSINESS.phoneHref}
              onClick={() => trackContactClick('call', 'header_mobile', locale)}
              aria-label={isUr ? `کال کریں ${BUSINESS.phoneDisplay}` : `Call ${BUSINESS.phoneDisplay}`}
              className={`inline-flex sm:hidden h-10 w-10 items-center justify-center rounded-[10px] shrink-0 transition-colors ${
                scrolled
                  ? 'bg-[#0F5C63] text-[#FAF6EF]'
                  : 'bg-[#FAF6EF] text-[#1F1D1B]'
              }`}
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </header>

      {/* Full-bleed Hero */}
      <section
        aria-label={isUr ? 'صوفہ اور کارپٹ کلیننگ' : 'Sofa and carpet cleaning'}
        className="relative flex min-h-[680px] h-[100svh] max-h-[940px] w-full flex-col justify-end md:justify-center overflow-hidden bg-[#1F1D1B]"
      >
        {/* Background LCP photograph */}
        <picture className="pointer-events-none absolute inset-0 block h-full w-full">
          <img
            src={BUSINESS.heroImage}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={onHeroLoaded}
            onError={onHeroLoaded}
            referrerPolicy="no-referrer"
            alt={
              isUr
                ? 'صوفہ کلین میکس کا ٹیکنیشن ایک صاف ستھرے کمرے میں کریم فیبرک صوفے کی مشین سے صفائی کرتے ہوئے'
                : 'Sofa Clean Max technician deep-cleaning a cream fabric sofa with teal velvet cushions in a bright living room'
            }
            className={`h-full w-full object-cover object-[72%_20%] md:object-[76%_18%] ${
              prefersReduced ? '' : 'hero-settle'
            }`}
          />
        </picture>

        {/* Functional Charcoal Scrim for AA contrast (stays on left calm space on desktop so technician & logo on right stay crisp) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(31,29,27,0.9)_0%,rgba(31,29,27,0.62)_52%,rgba(31,29,27,0.22)_100%)] md:bg-[linear-gradient(to_right,rgba(31,29,27,0.86)_0%,rgba(31,29,27,0.68)_44%,rgba(31,29,27,0.18)_68%,rgba(31,29,27,0.06)_100%)]"
        />
        {/* Extra top band scrim for header clarity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#1F1D1B]/60 to-transparent"
        />

        {/* Hero Copy — pinned to left calm wall on desktop so the technician and shirt logo remain unobscured in both EN and UR */}
        <div dir="ltr" className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pt-24 pb-24 sm:px-6 md:pb-28">
          <div
            dir={isUr ? 'rtl' : 'ltr'}
            className={`max-w-[620px] ${isUr ? 'text-right' : 'text-left'}`}
          >
            <motion.p
              custom={0}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className="mb-4 font-mono text-[12px] tracking-[0.08em] text-[#FAF6EF]/90"
            >
              {isUr
                ? 'راولپنڈی · اسلام آباد · 24 گھنٹے دستیاب'
                : 'RAWALPINDI · ISLAMABAD · OPEN 24 HOURS'}
            </motion.p>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className={`text-[#FAF6EF] text-balance ${
                isUr
                  ? 'font-ur-display text-[32px] sm:text-[42px] lg:text-[52px] leading-[2.05]'
                  : 'font-serif text-[clamp(2.5rem,5.8vw,4.9rem)] leading-[1.03] tracking-[-0.01em]'
              }`}
            >
              {isUr ? (
                'راولپنڈی اور اسلام آباد میں صوفہ اور کارپٹ کلیننگ'
              ) : (
                <>
                  Sofa and <em className="italic font-normal">carpet</em> cleaning
                  in Rawalpindi and Islamabad
                </>
              )}
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className={`mt-5 max-w-[540px] text-[#FAF6EF]/90 ${
                isUr
                  ? 'text-[18px] leading-[1.9]'
                  : 'text-[16px] sm:text-[18px] leading-[1.6]'
              }`}
            >
              {isUr
                ? 'گدے (میٹریس) اور پردوں کی کلیننگ بھی۔ اپنا میٹیریل اور علاقہ واٹس ایپ پر بتائیں۔'
                : 'Mattress and curtain cleaning too. Tell us the material and your area on WhatsApp.'}
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <WhatsAppButton
                locale={locale}
                message={heroWhatsAppMsg}
                label={isUr ? 'واٹس ایپ کریں' : 'WhatsApp us'}
                source="hero"
                className="w-full sm:w-auto"
              />
              <CallButton
                locale={locale}
                label={isUr ? `کال ${BUSINESS.phoneDisplay}` : `Call ${BUSINESS.phoneDisplay}`}
                source="hero"
                variant="cream"
                className="w-full sm:w-auto"
              />
            </motion.div>

            <motion.p
              custom={4}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className={`mt-5 text-[#FAF6EF]/85 ${
                isUr ? 'text-[15px] leading-[1.8]' : 'text-[14px] leading-[1.5]'
              }`}
            >
              {isUr
                ? '1 چیز منتخب کریں · 2 واٹس ایپ پر تفصیل بھیجیں · 3 ہم آپ سے رابطہ کرتے ہیں'
                : '1 Choose what to clean · 2 Send details on WhatsApp · 3 We get back to you.'}
            </motion.p>

            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className="mt-4 inline-flex items-center gap-2 text-[14px] text-[#FAF6EF]/90"
            >
              <span className="inline-flex items-center gap-0.5 text-[#C9A24B]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" strokeWidth={1.75} />
                ))}
              </span>
              <span className="tabular-nums">
                {isUr
                  ? `گوگل پر ${BUSINESS.rating} · ${BUSINESS.reviewCount} ریویوز`
                  : `${BUSINESS.rating} on Google · ${BUSINESS.reviewCount} reviews`}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Desktop bottom 4-tile bar joined in one rounded container */}
        <div className="absolute inset-x-0 bottom-0 z-20 hidden md:block">
          <div className="mx-auto max-w-[1200px] px-6">
            <div
              role="group"
              aria-label={isUr ? 'صفائی کے لیے چیز منتخب کریں' : 'Choose what to clean'}
              className="grid grid-cols-4 overflow-hidden rounded-t-[20px] border border-b-0 border-[#1F1D1B]/12 bg-[#FAF6EF] text-[#1F1D1B]"
            >
              {TILE_ITEMS.map(({ key, label, Icon }, idx) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectQuickItem(key)}
                  className={`group flex h-[74px] items-center justify-center gap-3 px-4 text-[15px] font-medium transition-colors duration-200 hover:bg-[#EFE6D8] hover:text-[#0F5C63] cursor-pointer ${
                    idx !== 0 ? 'border-s border-[#1F1D1B]/10' : ''
                  }`}
                >
                  <Icon
                    className="h-5 w-5 text-[#0F5C63] transition-transform duration-200 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                  <span className="whitespace-nowrap">{label[locale]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile bottom link */}
        <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center md:hidden">
          <a
            href="#quick-request"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FAF6EF] underline underline-offset-4"
          >
            <span>{isUr ? 'منتخب کریں کیا صاف کروانا ہے' : 'Choose what to clean'}</span>
            <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>
      </section>
    </>
  );
}
