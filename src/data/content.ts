export type Locale = 'en' | 'ur';
export type ItemKey = 'sofa' | 'carpet' | 'mattress' | 'curtains';
export type SwatchId =
  | 'fabric-sofa'
  | 'velvet-sofa'
  | 'leather-sofa'
  | 'carpet-rug'
  | 'mattress'
  | 'curtains';

export const BUSINESS = {
  brandEn: 'Sofa Clean Max',
  brandUr: 'صوفہ کلین میکس', // Confirm Urdu display name with owner
  googleName:
    'Sofa Clean Max Sofa and Carpet Cleaning Service in Rawalpindi & Islamabad',
  address: 'Sultan, Street No. 1, Chah (Chah Sultan), Rawalpindi 46000',
  phoneDisplay: '+92 341 8963309',
  phoneHref: 'tel:+923418963309',
  whatsappNumber: '923418963309', // Confirm WhatsApp link number with owner
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sofa+Clean+Max+Chah+Sultan+Rawalpindi+46000',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=33.62445,73.07243',
  embedMapUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=73.0604%2C33.6165%2C73.0844%2C33.6325&layer=mapnik&marker=33.62445%2C73.07243',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=33.62445,73.07243&z=15&output=embed',
  coords: { lat: 33.62445, lng: 73.07243 }, // Chah Sultan area pin — confirm exact street pin with owner
  rating: '4.9',
  reviewCount: 10,
  // User-supplied hero background photograph
  heroImage: '/assets/aistudio/d5f43b6b-c6b2-4880-8f33-fb8c07ecefde_98c427cc.png',
};

export interface SwatchItem {
  id: SwatchId;
  itemKey: ItemKey;
  label: Record<Locale, string>;
  title: Record<Locale, string>;
  intro: Record<Locale, string>;
  image?: string;
  isLinenCss?: boolean;
  alt: Record<Locale, string>;
  services: Record<Locale, string[]>;
  extraNote?: Record<Locale, string>;
  whatsappText: Record<Locale, string>;
  accentTone: string;
}

export const SWATCHES: SwatchItem[] = [
  {
    id: 'fabric-sofa',
    itemKey: 'sofa',
    label: { en: 'Fabric sofa', ur: 'فیبرک صوفہ' },
    title: { en: 'Fabric sofa cleaning', ur: 'فیبرک صوفہ کلیننگ' },
    intro: {
      en: 'Woven cotton, linen-blend and everyday upholstery cleaned carefully according to the weave.',
      ur: 'کاٹن، لینن بلینڈ اور روزمرہ استعمال کے فیبرک صوفوں کی ان کے کپڑے کے مطابق صفائی۔',
    },
    image: '/src/assets/images/swatch_fabric_sofa_1798641348450.jpg',
    alt: {
      en: 'Grey-beige woven fabric upholstery macro texture swatch',
      ur: 'سرمئی بیج بنے ہوئے فیبرک صوفے کے کپڑے کی قریبی تصویر',
    },
    services: {
      en: [
        'Fabric sofa shampooing',
        'Sofa dry cleaning',
        'Upholstery cleaning',
        'Sofa stain removal (including tea and coffee stains)',
        'Sofa odour removal',
        'Sofa dust mite treatment',
        'Sofa cleaning at your home',
        'Pet stain and odour removal for sofas',
      ],
      ur: [
        'فیبرک صوفہ شیمپوئنگ',
        'صوفہ ڈرائی کلیننگ',
        'اپولسٹری کلیننگ',
        'صوفے سے چائے اور کافی کے داغوں کی صفائی',
        'صوفے سے بدبو کا خاتمہ',
        'صوفے کا ڈسٹ مائٹ ٹریٹمنٹ',
        'گھر پر صوفہ کلیننگ',
        'صوفے کے لیے پالتو جانوروں کے داغ اور بدبو کی صفائی',
      ],
    },
    whatsappText: {
      en: 'Assalam-o-Alaikum, I would like to ask about fabric sofa cleaning. My area is:',
      ur: 'السلام علیکم، میں فیبرک صوفہ کلیننگ کے بارے میں معلوم کرنا چاہتا/چاہتی ہوں۔ میرا علاقہ:',
    },
    accentTone: '#8C8479',
  },
  {
    id: 'velvet-sofa',
    itemKey: 'sofa',
    label: { en: 'Velvet sofa', ur: 'ویلوٹ صوفہ' },
    title: { en: 'Velvet sofa cleaning', ur: 'ویلوٹ صوفہ کلیننگ' },
    intro: {
      en: 'Plush pile upholstery listed for velvet sofa deep clean across Rawalpindi and Islamabad.',
      ur: 'راولپنڈی اور اسلام آباد میں ویلوٹ اور مخملی صوفوں کی گہری صفائی۔',
    },
    image: '/src/assets/images/swatch_velvet_sofa_1798641348116.jpg',
    alt: {
      en: 'Deep teal velvet upholstery macro texture swatch',
      ur: 'گہرے ٹیل رنگ کے ویلوٹ صوفے کی قریبی تصویر',
    },
    services: {
      en: [
        'Velvet sofa deep clean',
        'Sofa dry cleaning',
        'Upholstery cleaning',
        'Sofa stain removal (including tea and coffee stains)',
        'Sofa odour removal',
        'Sofa dust mite treatment',
        'Sofa cleaning at your home',
        'Pet stain and odour removal for sofas',
      ],
      ur: [
        'ویلوٹ صوفہ ڈیپ کلین',
        'صوفہ ڈرائی کلیننگ',
        'اپولسٹری کلیننگ',
        'صوفے سے چائے اور کافی کے داغوں کی صفائی',
        'صوفے سے بدبو کا خاتمہ',
        'صوفے کا ڈسٹ مائٹ ٹریٹمنٹ',
        'گھر پر صوفہ کلیننگ',
        'صوفے کے لیے پالتو جانوروں کے داغ اور بدبو کی صفائی',
      ],
    },
    whatsappText: {
      en: 'Assalam-o-Alaikum, I would like to ask about velvet sofa cleaning in Rawalpindi/Islamabad. My area is:',
      ur: 'السلام علیکم، میں ویلوٹ صوفہ کلیننگ کے بارے میں معلوم کرنا چاہتا/چاہتی ہوں۔ میرا علاقہ:',
    },
    accentTone: '#0F5C63',
  },
  {
    id: 'leather-sofa',
    itemKey: 'sofa',
    label: { en: 'Leather sofa', ur: 'لیدر صوفہ' },
    title: { en: 'Leather sofa cleaning', ur: 'لیدر صوفہ کلیننگ' },
    intro: {
      en: 'Listed for leather sofa cleaning at home in Rawalpindi and Islamabad.',
      ur: 'راولپنڈی اور اسلام آباد میں لیدر صوفوں کی صفائی کی سروس۔',
    },
    image: '/src/assets/images/swatch_leather_sofa_1798641348850.jpg',
    alt: {
      en: 'Tan leather fine grain upholstery macro texture swatch',
      ur: 'بادامی رنگ کے باریک دانے دار لیدر صوفے کی قریبی تصویر',
    },
    services: {
      en: [
        'Leather sofa cleaning',
        'Upholstery cleaning',
        'Sofa stain removal (including tea and coffee stains)',
        'Sofa odour removal',
        'Sofa cleaning at your home',
        'Pet stain and odour removal for sofas',
      ],
      ur: [
        'لیدر صوفہ کلیننگ',
        'اپولسٹری کلیننگ',
        'چائے اور کافی کے داغوں کی صفائی',
        'صوفے سے بدبو کا خاتمہ',
        'گھر پر صوفہ کلیننگ',
        'صوفے کے لیے پالتو جانوروں کے داغ اور بدبو کی صفائی',
      ],
    },
    whatsappText: {
      en: 'Assalam-o-Alaikum, I would like to ask about leather sofa cleaning. My area is:',
      ur: 'السلام علیکم، میں لیدر صوفہ کلیننگ کے بارے میں معلوم کرنا چاہتا/چاہتی ہوں۔ میرا علاقہ:',
    },
    accentTone: '#A56A3B',
  },
  {
    id: 'carpet-rug',
    itemKey: 'carpet',
    label: { en: 'Carpet & rug', ur: 'کارپٹ اور قالین' },
    title: { en: 'Carpet and rug cleaning', ur: 'کارپٹ اور قالین کی دھلائی' },
    intro: {
      en: 'Wall-to-wall carpets, area rugs and commercial carpet cleaning listed for Blue Area.',
      ur: 'وال ٹو وال کارپٹ، قالین کی دھلائی اور بلیو ایریا کے دفاتر کے لیے کمرشل کارپٹ کلیننگ۔',
    },
    image: '/src/assets/images/swatch_wool_carpet_1798641348894.jpg',
    alt: {
      en: 'Muted patterned wool carpet pile macro texture swatch',
      ur: 'ہلکے نقش و نگار والے اونی قالین کے ریشوں کی قریبی تصویر',
    },
    services: {
      en: [
        'Carpet cleaning',
        'Wall-to-wall carpet cleaning',
        'Rug cleaning',
        'Carpet shampooing',
        'Anti-allergen deep carpet extraction',
        'Commercial carpet cleaning (Blue Area)',
        'Pet stain and odour removal for carpets',
      ],
      ur: [
        'کارپٹ کلیننگ',
        'وال ٹو وال کارپٹ کلیننگ',
        'قالین کی دھلائی (راولپنڈی اور اسلام آباد)',
        'کارپٹ شیمپوئنگ',
        'اینٹی الرجن ڈیپ کارپٹ ایکسٹریکشن',
        'کمرشل کارپٹ کلیننگ (بلیو ایریا)',
        'کارپٹ کے لیے پالتو جانوروں کے داغ اور بدبو کی صفائی',
      ],
    },
    extraNote: {
      en: 'Commercial carpet cleaning is listed for Blue Area. Message us with room sizes or office details.',
      ur: 'بلیو ایریا کے لیے کمرشل کارپٹ کلیننگ درج ہے۔ کمرے کا سائز یا دفتر کی تفصیل واٹس ایپ کریں۔',
    },
    whatsappText: {
      en: 'Assalam-o-Alaikum, I would like to ask about carpet or rug cleaning. My area is:',
      ur: 'السلام علیکم، میں کارپٹ یا قالین کی دھلائی کے بارے میں معلوم کرنا چاہتا/چاہتی ہوں۔ میرا علاقہ:',
    },
    accentTone: '#6F7568',
  },
  {
    id: 'mattress',
    itemKey: 'mattress',
    label: { en: 'Mattress', ur: 'میٹریس (گدا)' },
    title: { en: 'Mattress cleaning', ur: 'گدے کی صفائی (میٹریس کلیننگ)' },
    intro: {
      en: 'Single, double and king mattresses listed for doorstep mattress wash and steam cleaning.',
      ur: 'سنگل، ڈبل اور کنگ سائز گدوں کی صفائی، اسٹیم کلیننگ اور ڈور اسٹیپ میٹریس واش۔',
    },
    image: '/src/assets/images/swatch_mattress_ticking_1798641348851.jpg',
    alt: {
      en: 'White quilted mattress ticking fabric macro texture swatch',
      ur: 'سفید کوئلٹڈ میٹریس کے کپڑے کی قریبی تصویر',
    },
    services: {
      en: [
        'Mattress cleaning',
        'Mattress steam cleaning',
        'Mattress sanitization',
        'UV sanitization and disinfection',
        'Dust mite mattress cleaning',
        'Doorstep mattress wash',
        'Pet stain and odour removal for mattresses',
      ],
      ur: [
        'میٹریس کلیننگ (گدے کی صفائی)',
        'میٹریس اسٹیم کلیننگ',
        'میٹریس سینیٹائزیشن',
        'یو وی سینیٹائزیشن اور ڈس انفیکشن',
        'ڈسٹ مائٹ میٹریس کلیننگ',
        'ڈور اسٹیپ میٹریس واش',
        'میٹریس کے لیے پالتو جانوروں کے داغ اور بدبو کی صفائی',
      ],
    },
    whatsappText: {
      en: 'Assalam-o-Alaikum, I would like to ask about mattress cleaning. My area is:',
      ur: 'السلام علیکم، میں گدے کی صفائی (میٹریس کلیننگ) کے بارے میں معلوم کرنا چاہتا/چاہتی ہوں۔ میرا علاقہ:',
    },
    accentTone: '#C8C1B4',
  },
  {
    id: 'curtains',
    itemKey: 'curtains',
    label: { en: 'Curtains', ur: 'پردے' },
    title: { en: 'Curtain cleaning', ur: 'پردوں کی کلیننگ' },
    intro: {
      en: 'Sheer, lined and heavy curtain panels listed for steam, dry cleaning and on-site wash.',
      ur: 'ہلکے اور بھاری پردوں کے لیے اسٹیم کلیننگ، ڈرائی کلیننگ اور آن سائٹ کرٹن واش۔',
    },
    isLinenCss: true,
    alt: {
      en: 'Sheer warm cream linen curtain fabric texture swatch',
      ur: 'باریک کریم رنگ کے لینن پردے کے کپڑے کی قریبی تصویر',
    },
    services: {
      en: [
        'Curtain cleaning',
        'Curtain steam cleaning',
        'Doorstep curtain dry cleaning',
        'On-site curtain wash',
      ],
      ur: [
        'پردوں کی کلیننگ',
        'کرٹن اسٹیم کلیننگ',
        'ڈور اسٹیپ کرٹن ڈرائی کلیننگ',
        'آن سائٹ کرٹن واش',
      ],
    },
    whatsappText: {
      en: 'Assalam-o-Alaikum, I would like to ask about curtain cleaning. My area is:',
      ur: 'السلام علیکم، میں پردوں کی کلیننگ کے بارے میں معلوم کرنا چاہتا/چاہتی ہوں۔ میرا علاقہ:',
    },
    accentTone: '#B8AD9C',
  },
];

export interface AreaGroup {
  groupLabel: Record<Locale, string>;
  areas: string[];
}

export const RAWALPINDI_GROUPS: AreaGroup[] = [
  {
    groupLabel: { en: 'DHA Rawalpindi', ur: 'ڈی ایچ اے راولپنڈی' },
    areas: [
      'DHA Rawalpindi Phase 1',
      'DHA Rawalpindi Phase 2',
      'DHA Rawalpindi Phase 4',
      'DHA Rawalpindi Phase 5',
    ],
  },
  {
    groupLabel: { en: 'Bahria Town', ur: 'بحریہ ٹاؤن' },
    areas: ['Bahria Town Phase 4', 'Bahria Town Phase 7', 'Bahria Town Phase 8'],
  },
  {
    groupLabel: { en: 'Central & Cantonment', ur: 'مرکزی علاقے اور کینٹ' },
    areas: [
      'Chaklala Scheme 3',
      'Satellite Town',
      'Saddar',
      'Askari (1 to 14)',
      'Westridge',
    ],
  },
];

export const ISLAMABAD_GROUPS: AreaGroup[] = [
  {
    groupLabel: { en: 'DHA & Bahria', ur: 'ڈی ایچ اے اور بحریہ' },
    areas: ['DHA Islamabad Phase 2', 'Bahria Enclave', 'Gulberg Greens'],
  },
  {
    groupLabel: { en: 'F Sectors', ur: 'ایف سیکٹرز' },
    areas: ['F-6', 'F-7', 'F-8', 'F-10', 'F-11'],
  },
  {
    groupLabel: { en: 'E, G, I & Commercial', ur: 'ای، جی، آئی اور کمرشل' },
    areas: ['E-7', 'E-11', 'G-10', 'G-11', 'I-8', 'Blue Area (commercial)'],
  },
];

export interface FaqEntry {
  q: string;
  a: string;
}

export const FAQS: Record<Locale, FaqEntry[]> = {
  en: [
    {
      q: 'Which materials do you clean?',
      a: 'Fabric sofas, velvet sofas, leather sofas, carpets and rugs, mattresses, and curtains. Message us if you are unsure about your fabric.',
    },
    {
      q: 'Do you clean at my home?',
      a: 'The profile lists sofa cleaning at your home, doorstep mattress wash and on-site curtain wash. Message us to confirm for your address.',
    },
    {
      q: 'Do you remove stains?',
      a: 'Tea and coffee stains, pet stains and odours are listed for sofas, mattresses and carpets. Results depend on the stain and the fabric.',
    },
    {
      q: 'What is mattress sanitization and UV sanitization?',
      a: 'Message us and we will explain what is included.',
    },
    {
      q: 'What is dust mite treatment?',
      a: 'Message us and we will explain what is included.',
    },
    {
      q: 'Do you clean wall-to-wall carpets and rugs?',
      a: 'Yes, wall-to-wall carpet cleaning, rug cleaning, carpet shampooing, and commercial carpet cleaning in Blue Area are listed. Message us with the room count or rug sizes.',
    },
    {
      q: 'Do you clean curtains, and can it be done on site?',
      a: 'Curtain cleaning, curtain steam cleaning, doorstep curtain dry cleaning and on-site curtain wash are listed. Send the panel count on WhatsApp to confirm.',
    },
    {
      q: 'Which areas do you serve?',
      a: 'Rawalpindi and Islamabad, including DHA, Bahria Town, Chaklala Scheme 3, Satellite Town, Saddar, Askari, Westridge, Bahria Enclave, Gulberg Greens, F, E, G and I sectors, and Blue Area. Message your area to confirm.',
    },
    {
      q: 'Are you open 24 hours?',
      a: 'Yes, our Google Business Profile lists us as open 24 hours, every day. You can call +92 341 8963309 or send a WhatsApp message anytime.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Message us the item, the material, your area and a photo and we will advise.',
    },
  ],
  ur: [
    {
      q: 'آپ کون کون سے میٹیریل صاف کرتے ہیں؟',
      a: 'فیبرک صوفہ، ویلوٹ صوفہ، لیدر صوفہ، کارپٹ اور قالین، گدے (میٹریس) اور پردے۔ اگر کپڑے کے بارے میں شک ہو تو واٹس ایپ پر تصویر بھیج دیں۔',
    },
    {
      q: 'کیا آپ گھر آ کر کلیننگ کرتے ہیں؟',
      a: 'پروفائل پر گھر پر صوفہ کلیننگ، ڈور اسٹیپ میٹریس واش اور آن سائٹ پردوں کی کلیننگ درج ہے۔ اپنے پتے کے لیے واٹس ایپ پر تصدیق کر لیں۔',
    },
    {
      q: 'کیا آپ داغ صاف کرتے ہیں؟',
      a: 'چائے اور کافی کے داغ، پالتو جانوروں کے داغ اور بدبو دور کرنے کی سروس درج ہے۔ نتیجہ داغ کی نوعیت اور کپڑے پر منحصر ہوتا ہے۔',
    },
    {
      q: 'میٹریس سینیٹائزیشن اور یو وی سینیٹائزیشن کیا ہے؟',
      a: 'واٹس ایپ پر میسج کریں، ہم آپ کو تفصیل بتا دیں گے۔',
    },
    {
      q: 'ڈسٹ مائٹ ٹریٹمنٹ کیا ہوتا ہے؟',
      a: 'واٹس ایپ پر میسج کریں، ہم آپ کو بتا دیں گے کہ اس میں کیا شامل ہے۔',
    },
    {
      q: 'کیا آپ وال ٹو وال کارپٹ اور قالین بھی صاف کرتے ہیں؟',
      a: 'جی ہاں، وال ٹو وال کارپٹ کلیننگ، قالین کی دھلائی، کارپٹ شیمپوئنگ اور بلیو ایریا میں کمرشل کارپٹ کلیننگ درج ہے۔ کمروں کی تعداد یا سائز میسج کر دیں۔',
    },
    {
      q: 'کیا پردوں کی کلیننگ موقع پر ہو جاتی ہے؟',
      a: 'کرٹن کلیننگ، اسٹیم کلیننگ، ڈور اسٹیپ ڈرائی کلیننگ اور آن سائٹ کرٹن واش درج ہیں۔ پردوں کے پینلز کی تعداد بتا کر تصدیق کر لیں۔',
    },
    {
      q: 'آپ کن علاقوں میں سروس دیتے ہیں؟',
      a: 'راولپنڈی اور اسلام آباد کے مختلف علاقے، بشمول ڈی ایچ اے، بحریہ ٹاؤن، چکلالہ اسکیم 3، سیٹلائٹ ٹاؤن، صدر، عسکری، ویسٹ رج، بحریہ انکلیو، گلبرگ گرینز، F، E، G، I سیکٹرز اور بلیو ایریا۔',
    },
    {
      q: 'کیا آپ 24 گھنٹے کھلے ہیں؟',
      a: 'جی ہاں، گوگل بزنس پروفائل کے مطابق 24 گھنٹے کھلے ہیں۔ کسی بھی وقت +92 341 8963309 پر کال یا واٹس ایپ کر سکتے ہیں۔',
    },
    {
      q: 'قیمت یا تخمینہ کیسے معلوم کریں؟',
      a: 'چیز کا نام، میٹیریل، اپنا علاقہ اور تصویر واٹس ایپ پر بھیج دیں، ہم آپ کو بتا دیں گے۔',
    },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Placeholder click-tracking hooks (GA4 + Meta Pixel) — safe no-op if scripts are not installed
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackContactClick(
  channel: 'whatsapp' | 'call' | 'directions' | 'review',
  source: string,
  locale: Locale,
) {
  try {
    if (typeof window !== 'undefined') {
      if (typeof window.gtag === 'function') {
        window.gtag('event', `${channel}_click`, {
          event_category: 'contact',
          event_label: source,
          language: locale,
        });
      }
      if (typeof window.fbq === 'function') {
        window.fbq('track', channel === 'whatsapp' || channel === 'call' ? 'Contact' : 'ViewContent', {
          content_name: source,
          channel,
          language: locale,
        });
      }
    }
  } catch {
    // Ignore analytics errors
  }
}

export function saveLanguagePreference(locale: Locale) {
  try {
    document.cookie = `scm_lang=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted contexts
  }
}
