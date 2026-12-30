import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ISLAMABAD_GROUPS,
  RAWALPINDI_GROUPS,
  type AreaGroup,
  type Locale,
} from '../data/content';
import { WhatsAppButton } from './ActionButtons';

interface WhereWeCleanProps {
  locale: Locale;
  onSelectAreaForRequest: (area: string) => void;
}

export function WhereWeClean({
  locale,
  onSelectAreaForRequest,
}: WhereWeCleanProps) {
  const isUr = locale === 'ur';
  const prefersReduced = useReducedMotion();
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const handleChipClick = (area: string) => {
    setSelectedArea((prev) => (prev === area ? null : area));
    onSelectAreaForRequest(area);
  };

  let staggerIndex = 0;

  const renderColumn = (cityTitle: string, groups: AreaGroup[]) => (
    <div className="swatch-card bg-[#FAF6EF] p-7 sm:p-9 text-start">
      <h3
        className={`text-[#1F1D1B] border-b border-[#1F1D1B]/10 pb-4 ${
          isUr
            ? 'text-[24px] font-bold leading-[1.6]'
            : 'font-serif text-[28px] leading-[1.15]'
        }`}
      >
        {cityTitle}
      </h3>

      <div className="mt-6 space-y-6">
        {groups.map((group) => (
          <div key={group.groupLabel.en}>
            <p className="mb-2.5 font-mono text-[12px] text-[#5E5750]">
              {group.groupLabel[locale]}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.areas.map((area) => {
                const idx = staggerIndex++;
                const active = selectedArea === area;
                return (
                  <motion.button
                    key={area}
                    type="button"
                    onClick={() => handleChipClick(area)}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : {
                            duration: 0.35,
                            delay: Math.min(idx * 0.04, 0.8),
                            ease: [0.16, 1, 0.3, 1],
                          }
                    }
                    className={`inline-flex min-h-[40px] items-center rounded-[10px] border px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'border-2 border-[#0F5C63] bg-[#0F5C63] text-[#FAF6EF]'
                        : 'border-[#1F1D1B]/16 bg-[#EFE6D8]/55 text-[#1F1D1B] hover:border-[#0F5C63] hover:bg-[#EFE6D8]'
                    }`}
                  >
                    <span dir="ltr">{area}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const areaMessage = selectedArea
    ? isUr
      ? `السلام علیکم، میں ${selectedArea} میں کلیننگ بک کروانا چاہتا/چاہتی ہوں۔ برائے مہربانی تفصیل بتا دیں۔`
      : `Assalam-o-Alaikum, I would like to book cleaning in ${selectedArea}. Please share availability.`
    : '';

  return (
    <section
      id="areas"
      className="bg-[#FAF6EF] py-[72px] md:py-[128px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-[680px] text-start"
        >
          <p className="mb-3 font-mono text-[12px] tracking-[0.06em] text-[#0F5C63]">
            {isUr ? 'سروس کے علاقے' : 'Service areas'}
          </p>
          <h2
            className={`text-[#1F1D1B] text-balance ${
              isUr
                ? 'font-ur-display text-[30px] sm:text-[38px] leading-[2.0]'
                : 'font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]'
            }`}
          >
            {isUr ? 'ہم کہاں کلیننگ کرتے ہیں' : 'Where we clean'}
          </h2>
          <p className="mt-3 text-[16px] sm:text-[18px] text-[#5E5750] leading-[1.6]">
            {isUr
              ? 'اپنے علاقے پر ٹیپ کریں اور سیدھا واٹس ایپ پر پیغام بھیجیں۔'
              : 'Tap your neighbourhood in Rawalpindi or Islamabad to open a pre-filled WhatsApp message.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {renderColumn(isUr ? 'راولپنڈی' : 'Rawalpindi', RAWALPINDI_GROUPS)}
          {renderColumn(isUr ? 'اسلام آباد' : 'Islamabad', ISLAMABAD_GROUPS)}
        </div>

        {/* Inline selected-area booking line */}
        <AnimatePresence>
          {selectedArea && (
            <motion.div
              key={selectedArea}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-8 flex flex-col gap-4 rounded-[18px] border-2 border-[#0F5C63] bg-[#EFE6D8] p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-[17px] font-medium text-[#1F1D1B]">
                <span dir="ltr" className="font-semibold">
                  {selectedArea}
                </span>
                {isUr ? ': بکنگ کے لیے میسج کریں' : ': message us to book'}
              </p>
              <WhatsAppButton
                locale={locale}
                message={areaMessage}
                label={isUr ? 'واٹس ایپ پر بھیجیں' : 'Send on WhatsApp'}
                source={`area_${selectedArea}`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex flex-col gap-2 text-[15px] text-[#5E5750] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {isUr
              ? 'آپ کا علاقہ فہرست میں نہیں؟ واٹس ایپ پر اپنے علاقے کا نام لکھ کر بھیجیں۔'
              : 'Not listed? Message us your area.'}
          </p>
          <p className="font-mono text-[11px]">
            {isUr ? 'مالک سے تصدیق کریں' : 'Confirm service areas with owner'}
          </p>
        </div>
      </div>
    </section>
  );
}
