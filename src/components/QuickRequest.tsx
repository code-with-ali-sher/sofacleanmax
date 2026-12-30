import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Armchair,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Layers,
  PanelTop,
  Phone,
} from 'lucide-react';
import {
  BUSINESS,
  ISLAMABAD_GROUPS,
  RAWALPINDI_GROUPS,
  trackContactClick,
  type ItemKey,
  type Locale,
} from '../data/content';
import { WhatsAppButton } from './ActionButtons';

interface QuickRequestProps {
  locale: Locale;
  selectedItem: ItemKey;
  onItemChange: (item: ItemKey) => void;
  preselectedArea?: string;
}

const ITEM_OPTIONS: {
  key: ItemKey;
  label: Record<Locale, string>;
  Icon: typeof Armchair;
}[] = [
  { key: 'sofa', label: { en: 'Sofa', ur: 'صوفہ' }, Icon: Armchair },
  {
    key: 'carpet',
    label: { en: 'Carpet and rug', ur: 'کارپٹ اور قالین' },
    Icon: Layers,
  },
  { key: 'mattress', label: { en: 'Mattress', ur: 'میٹریس (گدا)' }, Icon: BedDouble },
  { key: 'curtains', label: { en: 'Curtains', ur: 'پردے' }, Icon: PanelTop },
];

const CONCERN_OPTIONS: { key: string; label: Record<Locale, string> }[] = [
  {
    key: 'tea-coffee',
    label: { en: 'Tea or coffee stain', ur: 'چائے یا کافی کا داغ' },
  },
  {
    key: 'pet',
    label: { en: 'Pet stain or odour', ur: 'پالتو جانوروں کا داغ یا بدبو' },
  },
  { key: 'odour', label: { en: 'Odour removal', ur: 'بدبو کا خاتمہ' } },
  { key: 'general', label: { en: 'General cleaning', ur: 'عام صفائی' } },
];

const WHEN_OPTIONS: { key: string; label: Record<Locale, string> }[] = [
  { key: 'today', label: { en: 'Today', ur: 'آج' } },
  { key: 'tomorrow', label: { en: 'Tomorrow', ur: 'کل' } },
  { key: 'this-week', label: { en: 'This week', ur: 'اس ہفتے' } },
  { key: 'flexible', label: { en: 'Flexible', ur: 'کسی بھی دن' } },
];

export function QuickRequest({
  locale,
  selectedItem,
  onItemChange,
  preselectedArea,
}: QuickRequestProps) {
  const isUr = locale === 'ur';
  const prefersReduced = useReducedMotion();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Item-specific details
  const [sofaMaterial, setSofaMaterial] = useState<'fabric' | 'velvet' | 'leather' | 'unsure'>('fabric');
  const [sofaSeats, setSofaSeats] = useState('5');
  const [carpetType, setCarpetType] = useState<'wall-to-wall' | 'rug' | 'several'>('wall-to-wall');
  const [carpetCount, setCarpetCount] = useState('1');
  const [mattressSize, setMattressSize] = useState<'single' | 'double' | 'king'>('king');
  const [curtainPanels, setCurtainPanels] = useState('4');
  const [curtainOnSite, setCurtainOnSite] = useState(true);
  const [concerns, setConcerns] = useState<string[]>(['general']);

  // Area & time
  const [area, setArea] = useState<string>(preselectedArea || 'DHA Islamabad Phase 2');
  const [otherAreaText, setOtherAreaText] = useState('');
  const [whenKey, setWhenKey] = useState('flexible');

  useEffect(() => {
    if (preselectedArea) {
      setArea(preselectedArea);
    }
  }, [preselectedArea]);

  const toggleConcern = (key: string) => {
    setConcerns((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const allRwpAreas = useMemo(
    () => RAWALPINDI_GROUPS.flatMap((g) => g.areas),
    [],
  );
  const allIsbAreas = useMemo(
    () => ISLAMABAD_GROUPS.flatMap((g) => g.areas),
    [],
  );

  const resolvedArea =
    area === 'other'
      ? otherAreaText.trim() || (isUr ? 'دوسرا علاقہ' : 'Other area')
      : area;

  const whenLabel =
    WHEN_OPTIONS.find((w) => w.key === whenKey)?.label[locale] || '';

  const detailsSummary = useMemo(() => {
    const concernLabels = concerns
      .map((c) => CONCERN_OPTIONS.find((o) => o.key === c)?.label[locale])
      .filter(Boolean)
      .join(isUr ? '، ' : ', ');

    if (selectedItem === 'sofa') {
      const matMap = {
        fabric: isUr ? 'فیبرک' : 'Fabric',
        velvet: isUr ? 'ویلوٹ' : 'Velvet',
        leather: isUr ? 'لیدر' : 'Leather',
        unsure: isUr ? 'یقین نہیں' : 'Not sure',
      };
      return isUr
        ? `صوفہ (${matMap[sofaMaterial]}، ${sofaSeats} سیٹیں)${concernLabels ? ` · ${concernLabels}` : ''}`
        : `Sofa (${matMap[sofaMaterial]}, ${sofaSeats} seats)${concernLabels ? ` · ${concernLabels}` : ''}`;
    }
    if (selectedItem === 'carpet') {
      const cMap = {
        'wall-to-wall': isUr ? 'وال ٹو وال' : 'Wall-to-wall',
        rug: isUr ? 'قالین / رگ' : 'A rug',
        several: isUr ? 'کئی کمرے یا قالین' : 'Several rooms/rugs',
      };
      return isUr
        ? `کارپٹ (${cMap[carpetType]}، تعداد: ${carpetCount})${concernLabels ? ` · ${concernLabels}` : ''}`
        : `Carpet/rug (${cMap[carpetType]}, qty: ${carpetCount})${concernLabels ? ` · ${concernLabels}` : ''}`;
    }
    if (selectedItem === 'mattress') {
      const mMap = {
        single: isUr ? 'سنگل' : 'Single',
        double: isUr ? 'ڈبل' : 'Double',
        king: isUr ? 'کنگ' : 'King',
      };
      return isUr
        ? `میٹریس (${mMap[mattressSize]})${concernLabels ? ` · ${concernLabels}` : ''}`
        : `Mattress (${mMap[mattressSize]})${concernLabels ? ` · ${concernLabels}` : ''}`;
    }
    return isUr
      ? `پردے (${curtainPanels} پینلز${curtainOnSite ? '، ممکن ہو تو موقع پر' : ''})${concernLabels ? ` · ${concernLabels}` : ''}`
      : `Curtains (${curtainPanels} panels${curtainOnSite ? ', on site if possible' : ''})${concernLabels ? ` · ${concernLabels}` : ''}`;
  }, [
    selectedItem,
    sofaMaterial,
    sofaSeats,
    carpetType,
    carpetCount,
    mattressSize,
    curtainPanels,
    curtainOnSite,
    concerns,
    locale,
    isUr,
  ]);

  const whatsappMessage = isUr
    ? `السلام علیکم، مجھے صفائی کی سروس درکار ہے۔\nتفصیل: ${detailsSummary}\nعلاقہ: ${resolvedArea}\nکب: ${whenLabel}\nمیں جلد تصویر بھی بھیج دوں گا/گی۔`
    : `Assalam-o-Alaikum, I would like to request a cleaning quote.\nItem: ${detailsSummary}\nArea: ${resolvedArea}\nPreferred time: ${whenLabel}\nI can share a photo here too.`;

  const NextIcon = isUr ? ArrowLeft : ArrowRight;
  const PrevIcon = isUr ? ArrowRight : ArrowLeft;

  const chipClass = (active: boolean) =>
    `inline-flex min-h-[44px] items-center justify-center rounded-[12px] border px-4 py-2 text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
      active
        ? 'border-[#0F5C63] border-2 bg-[#0F5C63] text-[#FAF6EF]'
        : 'border-[#1F1D1B]/18 bg-[#FAF6EF] text-[#1F1D1B] hover:border-[#0F5C63]'
    }`;

  return (
    <section
      id="quick-request"
      className="bg-[#FAF6EF] py-[72px] md:py-[128px] scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-[680px] text-start"
        >
          <p className="mb-3 font-mono text-[12px] tracking-[0.06em] text-[#0F5C63]">
            {isUr ? 'یہاں سے شروع کریں' : 'Start here'}
          </p>
          <h2
            className={`text-[#1F1D1B] text-balance ${
              isUr
                ? 'font-ur-display text-[30px] sm:text-[38px] leading-[2.0]'
                : 'font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]'
            }`}
          >
            {isUr
              ? 'واٹس ایپ کے لیے تفصیل تیار کریں'
              : 'Send your details in three quick steps'}
          </h2>
          <p className="mt-3 text-[16px] sm:text-[18px] text-[#5E5750] leading-[1.6]">
            {isUr
              ? 'اپنا صوفہ، کارپٹ، میٹریس یا پردہ منتخب کریں اور بنا کسی اندازے کے سیدھا واٹس ایپ پر بھیج دیں۔'
              : 'Pick what needs cleaning, note the material and your area, and open a ready-to-send WhatsApp message.'}
          </p>
        </motion.div>

        {/* Single stitched card */}
        <div className="swatch-card bg-[#FAF6EF] p-6 sm:p-9">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between gap-2 text-[13px] font-medium">
              {([1, 2, 3] as const).map((s) => {
                const labels = {
                  1: isUr ? '1. چیز' : '1. Item',
                  2: isUr ? '2. تفصیل' : '2. Details',
                  3: isUr ? '3. علاقہ اور وقت' : '3. Area & when',
                };
                const active = step === s;
                const done = step > s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStep(s)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-[#0F5C63] font-semibold'
                        : done
                          ? 'text-[#1F1D1B]'
                          : 'text-[#5E5750]'
                    }`}
                  >
                    {done && (
                      <Check className="h-3.5 w-3.5 text-[#0F5C63]" strokeWidth={2.2} />
                    )}
                    <span>{labels[s]}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#EFE6D8]">
              <div
                className="h-full bg-[#0F5C63] transition-transform duration-300 ease-out origin-left rtl:origin-right"
                style={{ transform: `scaleX(${step / 3})` }}
              />
            </div>
          </div>

          {/* Step bodies */}
          <div className="min-h-[260px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={prefersReduced ? false : { opacity: 0, x: isUr ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isUr ? 12 : -12 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="mb-4 text-[15px] font-medium text-[#1F1D1B]">
                    {isUr
                      ? 'آپ کیا صاف کروانا چاہتے ہیں؟'
                      : 'What would you like cleaned?'}
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {ITEM_OPTIONS.map(({ key, label, Icon }) => {
                      const active = selectedItem === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            onItemChange(key);
                            setStep(2);
                          }}
                          className={`flex min-h-[112px] flex-col items-start justify-between rounded-[16px] p-5 text-start transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'border-2 border-[#0F5C63] bg-[#EFE6D8]'
                              : 'border border-[#1F1D1B]/15 bg-[#FAF6EF] hover:border-[#0F5C63]'
                          }`}
                        >
                          <Icon
                            className="h-6 w-6 text-[#0F5C63]"
                            strokeWidth={1.75}
                          />
                          <span className="mt-4 text-[17px] font-semibold text-[#1F1D1B]">
                            {label[locale]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={prefersReduced ? false : { opacity: 0, x: isUr ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isUr ? 12 : -12 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {selectedItem === 'sofa' && (
                    <>
                      <div>
                        <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                          {isUr ? 'صوفے کا میٹیریل' : 'Sofa material'}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {(
                            [
                              ['fabric', isUr ? 'فیبرک' : 'Fabric'],
                              ['velvet', isUr ? 'ویلوٹ' : 'Velvet'],
                              ['leather', isUr ? 'لیدر' : 'Leather'],
                              ['unsure', isUr ? 'یقین نہیں' : 'Not sure'],
                            ] as const
                          ).map(([val, lbl]) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => setSofaMaterial(val)}
                              className={chipClass(sofaMaterial === val)}
                            >
                              {lbl}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                          {isUr ? 'سیٹوں کی تعداد' : 'Number of seats'}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {['3', '5', '7', isUr ? '8 یا ایل شیپ' : 'L-shape / 8+'].map(
                            (cnt) => (
                              <button
                                key={cnt}
                                type="button"
                                onClick={() => setSofaSeats(cnt)}
                                className={chipClass(sofaSeats === cnt)}
                              >
                                <span className="tabular-nums">{cnt}</span>
                              </button>
                            ),
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {selectedItem === 'carpet' && (
                    <>
                      <div>
                        <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                          {isUr ? 'کارپٹ کی قسم' : 'Carpet or rug type'}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {(
                            [
                              ['wall-to-wall', isUr ? 'وال ٹو وال' : 'Wall-to-wall'],
                              ['rug', isUr ? 'ایک قالین / رگ' : 'A rug'],
                              ['several', isUr ? 'کئی کمرے یا قالین' : 'Several'],
                            ] as const
                          ).map(([val, lbl]) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => setCarpetType(val)}
                              className={chipClass(carpetType === val)}
                            >
                              {lbl}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                          {isUr ? 'کمروں یا قالین کی تعداد' : 'Number of rooms or pieces'}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {['1', '2', '3', '4+'].map((cnt) => (
                            <button
                              key={cnt}
                              type="button"
                              onClick={() => setCarpetCount(cnt)}
                              className={chipClass(carpetCount === cnt)}
                            >
                              <span className="tabular-nums">{cnt}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {selectedItem === 'mattress' && (
                    <div>
                      <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                        {isUr ? 'گدے کا سائز' : 'Mattress size'}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {(
                          [
                            ['single', isUr ? 'سنگل' : 'Single'],
                            ['double', isUr ? 'ڈبل' : 'Double'],
                            ['king', isUr ? 'کنگ' : 'King'],
                          ] as const
                        ).map(([val, lbl]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setMattressSize(val)}
                            className={chipClass(mattressSize === val)}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedItem === 'curtains' && (
                    <>
                      <div>
                        <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                          {isUr ? 'پردوں کے پینلز کی تعداد' : 'Number of panels'}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {['2', '4', '6', '8+'].map((cnt) => (
                            <button
                              key={cnt}
                              type="button"
                              onClick={() => setCurtainPanels(cnt)}
                              className={chipClass(curtainPanels === cnt)}
                            >
                              <span className="tabular-nums">{cnt}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <label className="inline-flex items-center gap-3 text-[15px] text-[#1F1D1B] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={curtainOnSite}
                          onChange={(e) => setCurtainOnSite(e.target.checked)}
                          className="h-5 w-5 accent-[#0F5C63] rounded"
                        />
                        <span>
                          {isUr
                            ? 'اگر ممکن ہو تو موقع پر (آن سائٹ) صفائی'
                            : 'On site if possible'}
                        </span>
                      </label>
                    </>
                  )}

                  {/* Concerns listed on Google Business Profile */}
                  <div>
                    <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                      {isUr
                        ? 'خاص توجہ (اختیاری)'
                        : 'What needs attention? (optional)'}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {CONCERN_OPTIONS.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => toggleConcern(opt.key)}
                          className={chipClass(concerns.includes(opt.key))}
                        >
                          {opt.label[locale]}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={prefersReduced ? false : { opacity: 0, x: isUr ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isUr ? 12 : -12 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <p className="text-[15px] font-medium text-[#1F1D1B]">
                      {isUr ? 'راولپنڈی' : 'Rawalpindi'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {allRwpAreas.map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => setArea(a)}
                          className={chipClass(area === a)}
                        >
                          <span dir="ltr">{a}</span>
                        </button>
                      ))}
                    </div>

                    <p className="pt-2 text-[15px] font-medium text-[#1F1D1B]">
                      {isUr ? 'اسلام آباد' : 'Islamabad'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {allIsbAreas.map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => setArea(a)}
                          className={chipClass(area === a)}
                        >
                          <span dir="ltr">{a}</span>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setArea('other')}
                        className={chipClass(area === 'other')}
                      >
                        {isUr ? 'دوسرا علاقہ' : 'Other area'}
                      </button>
                    </div>

                    {area === 'other' && (
                      <input
                        type="text"
                        value={otherAreaText}
                        onChange={(e) => setOtherAreaText(e.target.value)}
                        placeholder={
                          isUr ? 'اپنا علاقہ لکھیں' : 'Type your area'
                        }
                        className="mt-2 h-12 w-full max-w-[360px] rounded-[12px] border border-[#1F1D1B]/25 bg-[#FAF6EF] px-4 text-[15px] text-[#1F1D1B] placeholder:text-[#5E5750]"
                      />
                    )}
                  </div>

                  <div>
                    <p className="mb-3 text-[15px] font-medium text-[#1F1D1B]">
                      {isUr ? 'کب کروانا چاہتے ہیں؟' : 'When?'}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {WHEN_OPTIONS.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setWhenKey(opt.key)}
                          className={chipClass(whenKey === opt.key)}
                        >
                          {opt.label[locale]}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary & Footer controls */}
          <div className="mt-8 flex flex-col gap-5 border-t border-[#1F1D1B]/12 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-start">
              <p className="font-mono text-[12px] text-[#5E5750]">
                {isUr ? 'آپ کی منتخب تفصیل' : 'Your request'}
              </p>
              <p className="mt-1 text-[16px] font-medium text-[#1F1D1B]">
                {detailsSummary} · <span dir="ltr">{resolvedArea}</span> · {whenLabel}
              </p>
              <p className="mt-1 text-[13px] text-[#5E5750]">
                {isUr
                  ? 'تصویر ساتھ بھیجنے سے ہم بہتر رہنمائی کر سکتے ہیں'
                  : 'A photo helps us advise you'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((step - 1) as 1 | 2)}
                  className="inline-flex h-14 items-center gap-2 rounded-[14px] border border-[#1F1D1B]/20 px-5 text-[15px] font-medium text-[#1F1D1B] hover:border-[#0F5C63] transition-colors cursor-pointer"
                >
                  <PrevIcon className="h-4 w-4" strokeWidth={1.75} />
                  <span>{isUr ? 'پیچھے' : 'Back'}</span>
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((step + 1) as 2 | 3)}
                  className="inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#0F5C63] px-7 text-[15px] font-semibold text-[#FAF6EF] hover:bg-[#0A4348] transition-colors cursor-pointer"
                >
                  <span>{isUr ? 'اگلا قدم' : 'Next step'}</span>
                  <NextIcon className="h-4 w-4" strokeWidth={1.75} />
                </button>
              ) : (
                <>
                  <WhatsAppButton
                    locale={locale}
                    message={whatsappMessage}
                    label={isUr ? 'واٹس ایپ پر بھیجیں' : 'Send on WhatsApp'}
                    source="quick_request"
                  />
                  <a
                    href={BUSINESS.phoneHref}
                    onClick={() =>
                      trackContactClick('call', 'quick_request_quiet', locale)
                    }
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0F5C63] underline underline-offset-4 hover:text-[#0A4348]"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                    <span>{isUr ? 'یا کال کریں' : 'or call us'}</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
