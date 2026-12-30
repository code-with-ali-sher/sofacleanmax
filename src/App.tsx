/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Phone } from 'lucide-react';
import {
  BUSINESS,
  buildWhatsAppUrl,
  trackContactClick,
  type ItemKey,
  type Locale,
} from './data/content';
import { StitchLoader } from './components/StitchLoader';
import { HeroSection } from './components/HeroSection';
import { QuickRequest } from './components/QuickRequest';
import { SwatchFan } from './components/SwatchFan';
import { WhereWeClean } from './components/WhereWeClean';
import { ProofFaqContact } from './components/ProofFaqContact';
import { WhatsAppGlyph } from './components/ActionButtons';

function detectLocale(): Locale {
  if (typeof document !== 'undefined') {
    if (document.documentElement.lang === 'ur') return 'ur';
  }
  if (typeof window !== 'undefined') {
    if (window.location.pathname.startsWith('/ur')) return 'ur';
  }
  return 'en';
}

export default function App() {
  const locale = detectLocale();
  const isUr = locale === 'ur';

  const [heroLoaded, setHeroLoaded] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ItemKey>('sofa');
  const [preselectedArea, setPreselectedArea] = useState<string | undefined>(
    undefined,
  );

  const handleHeroTileSelect = (item: ItemKey) => {
    setSelectedItem(item);
    const el = document.getElementById('quick-request');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stickyMsg = isUr
    ? 'السلام علیکم، مجھے صوفہ، کارپٹ، میٹریس یا پردوں کی کلیننگ کے بارے میں معلوم کرنا ہے۔'
    : 'Assalam-o-Alaikum, I would like to ask about sofa, carpet, mattress or curtain cleaning.';

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={isUr ? 'rtl' : 'ltr'}
        lang={locale}
        className="min-h-screen bg-[#FAF6EF] text-[#1F1D1B]"
      >
        <StitchLoader locale={locale} heroLoaded={heroLoaded} />

        <main>
          <HeroSection
            locale={locale}
            onSelectQuickItem={handleHeroTileSelect}
            onHeroLoaded={() => setHeroLoaded(true)}
          />

          <QuickRequest
            locale={locale}
            selectedItem={selectedItem}
            onItemChange={setSelectedItem}
            preselectedArea={preselectedArea}
          />

          <SwatchFan locale={locale} />

          <WhereWeClean
            locale={locale}
            onSelectAreaForRequest={(area) => setPreselectedArea(area)}
          />

          <ProofFaqContact locale={locale} />
        </main>

        {/* Mobile Sticky Bottom Bar — two equal buttons (WhatsApp + Call) */}
        <div
          aria-label={isUr ? 'فوری رابطہ' : 'Quick contact'}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#1F1D1B]/12 bg-[#FAF6EF]/95 px-3 py-2.5 backdrop-blur-sm md:hidden"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={buildWhatsAppUrl(stickyMsg)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick('whatsapp', 'mobile_sticky', locale)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[#25D366] text-[15px] font-semibold text-[#062B12] active:scale-[0.98]"
            >
              <WhatsAppGlyph className="h-5 w-5 shrink-0" />
              <span>{isUr ? 'واٹس ایپ' : 'WhatsApp'}</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              onClick={() => trackContactClick('call', 'mobile_sticky', locale)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[#0F5C63] text-[15px] font-semibold text-[#FAF6EF] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>{isUr ? 'کال کریں' : 'Call'}</span>
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
