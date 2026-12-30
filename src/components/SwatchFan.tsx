import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import {
  BUSINESS,
  SWATCHES,
  type Locale,
  type SwatchId,
} from '../data/content';
import { WhatsAppButton } from './ActionButtons';

interface SwatchFanProps {
  locale: Locale;
}

const FAN_ANGLES_LTR = [-27, -16.2, -5.4, 5.4, 16.2, 27];

function SwatchTexture({
  swatch,
  locale,
  className = '',
}: {
  swatch: (typeof SWATCHES)[number];
  locale: Locale;
  className?: string;
}) {
  if (swatch.isLinenCss) {
    return (
      <div
        role="img"
        aria-label={swatch.alt[locale]}
        className={`linen-swatch-surface ${className}`}
      />
    );
  }
  return (
    <img
      src={swatch.image}
      alt={swatch.alt[locale]}
      width={600}
      height={600}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function SwatchFan({ locale }: SwatchFanProps) {
  const isUr = locale === 'ur';
  const prefersReduced = useReducedMotion();
  const fanContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(fanContainerRef, { once: true, amount: 0.25 });

  const [selectedId, setSelectedId] = useState<SwatchId>('velvet-sofa');
  const [hoveredId, setHoveredId] = useState<SwatchId | null>(null);
  const [hasOpened, setHasOpened] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setHasOpened(true);
      return;
    }
    if (isInView) {
      setHasOpened(true);
    }
  }, [isInView, prefersReduced]);

  const selectedIndex = SWATCHES.findIndex((s) => s.id === selectedId);
  const activeSwatch = SWATCHES[selectedIndex] || SWATCHES[0];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const dir = isUr ? -1 : 1;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (selectedIndex + dir + SWATCHES.length) % SWATCHES.length;
      setSelectedId(SWATCHES[next].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (selectedIndex - dir + SWATCHES.length) % SWATCHES.length;
      setSelectedId(SWATCHES[prev].id);
    }
  };

  return (
    <section
      id="materials"
      className="bg-[#EFE6D8] py-[72px] md:py-[128px] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-[680px] text-start"
        >
          <p className="mb-3 font-mono text-[12px] tracking-[0.06em] text-[#0F5C63]">
            {isUr
              ? 'ہر میٹیریل کی اپنی کلیننگ'
              : 'Every material, its own cleaning'}
          </p>
          <h2
            className={`text-[#1F1D1B] text-balance ${
              isUr
                ? 'font-ur-display text-[30px] sm:text-[38px] leading-[2.0]'
                : 'font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]'
            }`}
          >
            {isUr
              ? 'اپنا فیبرک یا میٹیریل دیکھیں'
              : 'Explore the six swatch materials'}
          </h2>
          <p className="mt-3 text-[16px] sm:text-[18px] text-[#5E5750] leading-[1.6]">
            {isUr
              ? 'کسی بھی سویچ کو منتخب کریں اور اس میٹیریل کے لیے درج سروسز دیکھیں۔'
              : 'Pick a swatch from the fan to inspect the texture and see the exact services listed for it.'}
          </p>
        </motion.div>

        {/* Interactive Swatch Stage: Selected texture on start side + panel on end side */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Enlarged Pulled-Out Swatch Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[380px] aspect-square">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSwatch.id}
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0,
                          x: isUr ? -28 : 28,
                          y: 16,
                          rotate: isUr ? 5 : -5,
                          scale: 0.94,
                        }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : {
                          opacity: 0,
                          x: isUr ? 20 : -20,
                          y: -8,
                          scale: 0.96,
                        }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 0.42,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="swatch-stitch relative h-full w-full overflow-hidden rounded-[22px] border-2 border-[#0F5C63] bg-[#FAF6EF] shadow-[0_24px_48px_-20px_rgba(31,29,27,0.34)]"
                >
                  <SwatchTexture swatch={activeSwatch} locale={locale} />
                  {/* Small brass eyelet corner pin echoing a physical fabric book */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 start-4 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#C9A24B] bg-[#FAF6EF]/90 shadow-sm"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#1F1D1B]/80" />
                  </span>
                  <span className="absolute bottom-4 end-4 rounded-[8px] bg-[#1F1D1B]/82 px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-[#FAF6EF] backdrop-blur-xs">
                    {activeSwatch.label[locale]}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Service Details Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`panel-${activeSwatch.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="swatch-card bg-[#FAF6EF] p-7 sm:p-9 text-start"
              >
                <p className="font-mono text-[12px] text-[#0F5C63]">
                  {isUr
                    ? `سویچ ${selectedIndex + 1} از 6`
                    : `0${selectedIndex + 1} / 06 · ${activeSwatch.label.en}`}
                </p>

                <h3
                  className={`mt-2 text-[#1F1D1B] ${
                    isUr
                      ? 'text-[24px] sm:text-[26px] font-bold leading-[1.6]'
                      : 'text-[24px] sm:text-[28px] font-semibold tracking-[-0.01em] leading-[1.2]'
                  }`}
                >
                  {activeSwatch.title[locale]}
                </h3>

                <p className="mt-3 text-[16px] sm:text-[17px] text-[#5E5750] leading-[1.65]">
                  {activeSwatch.intro[locale]}
                </p>

                {/* Exact services list from BUSINESS */}
                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 border-t border-[#1F1D1B]/10 pt-5">
                  {activeSwatch.services[locale].map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-[15px] text-[#1F1D1B] leading-[1.5]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C9A24B] shrink-0"
                      />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>

                {activeSwatch.extraNote && (
                  <p className="mt-5 text-[14px] text-[#5E5750]">
                    {activeSwatch.extraNote[locale]}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    locale={locale}
                    message={activeSwatch.whatsappText[locale]}
                    label={
                      isUr
                        ? `${activeSwatch.label.ur} کے لیے واٹس ایپ کریں`
                        : 'Send on WhatsApp'
                    }
                    source={`swatch_${activeSwatch.id}`}
                  />
                  <span className="text-[13px] text-[#5E5750]">
                    {isUr
                      ? 'قیمت کے لیے واٹس ایپ پر تصویر بھیج کر تصدیق کریں۔'
                      : 'Message us on WhatsApp to confirm pricing for your item.'}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* The Pivoting 6-Swatch Fan Deck */}
        <div
          ref={fanContainerRef}
          onKeyDown={handleKeyDown}
          role="tablist"
          aria-label={isUr ? 'میٹیریل سویچ فین' : 'Material swatch fan'}
          className="relative mt-14 flex flex-col items-center"
        >
          <div className="relative h-[220px] sm:h-[270px] w-full max-w-[680px] flex items-end justify-center">
            {SWATCHES.map((swatch, idx) => {
              const isSelected = swatch.id === selectedId;
              const isHovered = swatch.id === hoveredId;
              const baseAngle = isUr
                ? -FAN_ANGLES_LTR[idx]
                : FAN_ANGLES_LTR[idx];
              const targetRotate = hasOpened ? baseAngle : 0;
              const liftY = isSelected ? -26 : isHovered ? -12 : 0;

              return (
                <motion.button
                  key={swatch.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={swatch.label[locale]}
                  onClick={() => setSelectedId(swatch.id)}
                  onMouseEnter={() => setHoveredId(swatch.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  initial={
                    prefersReduced
                      ? { rotate: baseAngle, y: isSelected ? -26 : 0, opacity: 1 }
                      : { rotate: 0, y: 0, opacity: 0.9 }
                  }
                  animate={{
                    rotate: targetRotate,
                    y: liftY,
                    opacity: isSelected ? 0.98 : 1,
                    scale: isSelected ? 1.04 : 1,
                  }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : hasOpened
                        ? {
                            rotate: {
                              duration: 1.05,
                              delay: idx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            },
                            y: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                            scale: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                          }
                        : { duration: 0 }
                  }
                  style={{
                    transformOrigin: '50% 94%',
                    zIndex: isSelected ? 30 : isHovered ? 25 : 10 + idx,
                  }}
                  className={`swatch-stitch absolute bottom-3 h-[168px] w-[112px] sm:h-[212px] sm:w-[142px] overflow-hidden rounded-[16px] cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-[#0F5C63] ${
                    isSelected
                      ? 'border-2 border-[#0F5C63] shadow-[0_22px_38px_-14px_rgba(15,92,99,0.5)]'
                      : 'border border-[#1F1D1B]/22 shadow-[0_14px_26px_-14px_rgba(31,29,27,0.38)]'
                  }`}
                >
                  <SwatchTexture swatch={swatch} locale={locale} />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F1D1B]/85 via-[#1F1D1B]/45 to-transparent px-2 pb-2.5 pt-6 text-center font-mono text-[10px] sm:text-[11px] leading-tight text-[#FAF6EF]">
                    {swatch.label[locale]}
                  </span>
                </motion.button>
              );
            })}

            {/* Brass Pivot Rivet at the base of the fan */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-40 mb-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#C9A24B] bg-[#1F1D1B] shadow-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#C9A24B]" />
            </div>
          </div>

          {/* Six synchronized text buttons under the fan (horizontally scrollable on mobile) */}
          <div className="no-scrollbar mt-7 flex w-full max-w-[920px] items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2">
            {SWATCHES.map((swatch) => {
              const active = swatch.id === selectedId;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setSelectedId(swatch.id)}
                  className={`inline-flex h-11 items-center rounded-[12px] px-4 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F5C63] text-[#FAF6EF] border-2 border-[#0F5C63]'
                      : 'bg-[#FAF6EF] text-[#1F1D1B] border border-[#1F1D1B]/16 hover:border-[#0F5C63]'
                  }`}
                >
                  {swatch.label[locale]}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-center font-mono text-[11px] text-[#5E5750]">
            {isUr
              ? 'مثالی کپڑے کی تصاویر · سروس فہرست مالک سے تصدیق کریں'
              : `Illustrative textile swatches, not cleaning results · ${BUSINESS.brandEn} services to confirm with owner`}
          </p>
        </div>
      </div>
    </section>
  );
}
