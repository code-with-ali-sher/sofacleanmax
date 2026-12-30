import { useCallback, useEffect, useRef, useState } from 'react';
import { BUSINESS, type Locale } from '../data/content';

interface StitchLoaderProps {
  locale: Locale;
  heroLoaded: boolean;
}

const LOADER_KEY = 'scm_loader_seen_v1';

export function StitchLoader({ locale, heroLoaded }: StitchLoaderProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      if (window.sessionStorage.getItem(LOADER_KEY) === '1') {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  });
  const [fading, setFading] = useState(false);
  const dismissedRef = useRef(false);
  const hideTimerRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setFading(true);
    try {
      window.sessionStorage.setItem(LOADER_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 260);
  }, []);

  useEffect(() => {
    if (!visible) return;
    // Hard ceiling of 1.1s so the loader never stalls or delays the page
    const maxTimer = window.setTimeout(dismiss, 1080);
    return () => {
      window.clearTimeout(maxTimer);
    };
  }, [visible, dismiss]);

  useEffect(() => {
    if (!visible || !heroLoaded) return;
    const minTimer = window.setTimeout(dismiss, 520);
    return () => window.clearTimeout(minTimer);
  }, [visible, heroLoaded, dismiss]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF6EF] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <svg
          width="240"
          height="56"
          viewBox="0 0 240 56"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 30 H176 C198 30 206 14 190 14 C174 14 176 42 198 42 H228"
            stroke="#C9A24B"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="loader-stitch-line"
          />
          <circle
            cx="190"
            cy="28"
            r="7"
            fill="#0F5C63"
            className="loader-knot"
          />
          <circle
            cx="190"
            cy="28"
            r="2.4"
            fill="#FAF6EF"
            className="loader-knot"
          />
        </svg>

        <span
          className={`text-[#1F1D1B] tracking-tight ${
            locale === 'ur'
              ? 'font-ur-display text-[28px] leading-[2]'
              : 'font-serif text-[28px] leading-none'
          }`}
        >
          {locale === 'ur' ? BUSINESS.brandUr : BUSINESS.brandEn}
        </span>

        <button
          type="button"
          onClick={dismiss}
          className="mt-2 font-mono text-[12px] text-[#5E5750] underline underline-offset-4 hover:text-[#0F5C63] transition-colors cursor-pointer"
        >
          {locale === 'ur' ? 'آگے بڑھیں' : 'Skip'}
        </button>
      </div>
    </div>
  );
}
