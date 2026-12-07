import type { BilingualText, Language, SiteImageAsset } from '../types/language';

/**
 * ============================================================================
 * KING STAR EVENT PLANNER — MASTER OWNER CONFIGURATION
 * Edit this single file to update business details, WhatsApp number, address,
 * service descriptions, packages, reviews, and photography across the website.
 * ============================================================================
 */
export const BUSINESS_CONFIG = {
  name: 'King Star Event Planner',
  urduName: 'کنگ سٹار ایونٹ پلانر',
  city: 'Faisalabad, Punjab, Pakistan',
  urduCity: 'فیصل آباد، پنجاب، پاکستان',

  // Replace "[ADD EXACT ADDRESS]" with your confirmed shop/office address.
  // Listing reference: Ghousia Masjid Market, near Mediacom, Faisalabad
  address: '[ADD EXACT ADDRESS]',
  addressSuggestion: 'Ghousia Masjid Market, near Mediacom, Faisalabad',
  urduAddressNote: 'غوثیہ مسجد مارکیٹ، نزد میڈیا کام، فیصل آباد (تصدیق شدہ پتہ درج کریں)',

  // IMPORTANT: Replace "[ADD NUMBER]" with your WhatsApp number in format 92XXXXXXXXXX (e.g. "923001234567")
  whatsappNumber: '[ADD NUMBER]',

  // Replace with your confirmed business hours
  hoursPlaceholder: {
    en: '[Add opening hours — e.g. Mon–Sun, 11:00 AM – 10:00 PM]',
    ur: '[کاروباری اوقات درج کریں — مثلاً پیر تا اتوار، صبح 11 تا رات 10 بجے]',
  },

  // Google Maps search query used for the embedded map
  mapQuery: 'Ghousia Masjid Market, near Mediacom, Faisalabad, Punjab, Pakistan',
} as const;

/**
 * Builds every WhatsApp link across the site from the single whatsappNumber constant.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds every telephone call link from the single whatsappNumber constant.
 */
export function buildCallUrl(): string {
  return `tel:+${BUSINESS_CONFIG.whatsappNumber}`;
}

/**
 * ============================================================================
 * CENTRAL IMAGE ASSET ARRAY
 * Swap any `url` below with your own studio photography or hosted image URLs.
 * ============================================================================
 */
export const SITE_IMAGES: SiteImageAsset[] = [
  {
    id: 'royal-stage',
    url: '/src/assets/images/hero_royal_stage_1796646669132.jpg',
    alt: {
      en: 'Royal midnight navy and antique gold Pakistani wedding Barat stage with crystal chandeliers and floral arches',
      ur: 'شاہی نیوی اور سنہری بارات سٹیج، کرسٹل فانوس اور پھولوں کی محرابوں کے ساتھ',
    },
    category: 'stage',
    objectPosition: 'center center',
  },
  {
    id: 'floral-entrance',
    url: '/src/assets/images/hero_floral_entrance_1796646669958.jpg',
    alt: {
      en: 'Grand South Asian wedding floral walkway with gold arches, white jasmine, red roses, and brass lanterns at night',
      ur: 'شادی کی تقریب کا پھولوں سے سجا شاہی داخلی راستہ، موتیا، گلاب اور پیتل کے فانوس',
    },
    category: 'floral',
    objectPosition: 'center center',
  },
  {
    id: 'starry-lighting',
    url: '/src/assets/images/hero_stage_lighting_1796646669323.jpg',
    alt: {
      en: 'Starlit canopy reception lighting with draped midnight ceiling, golden chandeliers, and floral banquet tables',
      ur: 'ستاروں بھری روشنیوں کی چھت، نیوی پردے اور گولڈن فانوسوں سے سجا ولیمہ ہال',
    },
    category: 'lighting',
    objectPosition: 'center center',
  },
  {
    id: 'mehndi-dholki',
    url: '/src/assets/images/mehndi_dholki_vibrant_1796646670051.jpg',
    alt: {
      en: 'Luxury Pakistani Mehndi and Dholki jhoola lounge adorned with marigold, jasmine garlands, and warm brass lanterns',
      ur: 'مہندی اور ڈھولکی کا دلکش جھولا، گیندے اور موتیا کے ہار اور روایتی روشنیاں',
    },
    category: 'mehndi',
    objectPosition: 'center center',
  },
  {
    id: 'table-candelabra',
    url: '/src/assets/images/table_decor_arch_1796646671196.jpg',
    alt: {
      en: 'Bespoke Pakistani Walima reception table setting with antique gold candelabra, ivory orchids, and navy velvet runner',
      ur: 'ولیمہ کی خصوصی میز سجاوٹ، سنہری شمع دان، سفید پھول اور نیوی مخملی رنر',
    },
    category: 'table',
    objectPosition: 'center center',
  },
  {
    id: 'empty-venue-before',
    url: '/src/assets/images/empty_venue_before_1796646671801.jpg',
    alt: {
      en: 'Unadorned Faisalabad marquee hall prior to stage architecture and floral transformation',
      ur: 'سجاوٹ سے قبل خالی شادی ہال اور مارکی کا منظر',
    },
    category: 'before',
    objectPosition: 'center center',
  },
];

export const getImageById = (id: string): SiteImageAsset =>
  SITE_IMAGES.find((img) => img.id === id) ?? SITE_IMAGES[0];

export interface ServiceItem {
  id: string;
  number: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  whatsappContext: BilingualText;
  imageId: string;
  spanClass: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'wedding-planning',
    number: '01',
    title: { en: 'Full Wedding Planning', ur: 'مکمل ویڈنگ پلاننگ' },
    subtitle: { en: 'End-to-End Choreography', ur: 'آغاز سے اختتام تک مکمل انتظام' },
    description: {
      en: 'From venue scouting across Faisalabad to timeline direction, vendor coordination, and seamless hospitality for multi-day family celebrations.',
      ur: 'فیصل آباد کے بہترین وینیوز کے انتخاب سے لے کر مہمان نوازی اور تقریب کے ہر لمحے کی منظم نگرانی۔',
    },
    whatsappContext: {
      en: 'Assalam-o-Alaikum! I would like to inquire about Full Wedding Planning with King Star Event Planner.',
      ur: 'السلام علیکم! میں کنگ سٹار ایونٹ پلانر سے مکمل ویڈنگ پلاننگ کے بارے میں معلومات حاصل کرنا چاہتا/چاہتی ہوں۔',
    },
    imageId: 'royal-stage',
    spanClass: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'stage-floral',
    number: '02',
    title: { en: 'Stage & Floral Decor', ur: 'سٹیج اور پھولوں کی سجاوٹ' },
    subtitle: { en: 'Architectural Couture Floristry', ur: 'تازہ پھولوں اور سٹیج کا شاہکار ڈیزائن' },
    description: {
      en: 'Sculptural Mughal arches, crystal drops, velvet backdrops, and abundant fresh rose, jasmine, and orchid arrangements tailored to your palette.',
      ur: 'مغل طرز کی محرابیں، کرسٹل فانوس، مخملی بیک ڈراپ اور تازہ گلاب و موتیا کی دلکش آرائش۔',
    },
    whatsappContext: {
      en: 'Assalam-o-Alaikum! I want to book Stage & Floral Decor for our upcoming event.',
      ur: 'السلام علیکم! میں اپنی آنے والی تقریب کے لیے سٹیج اور پھولوں کی سجاوٹ بک کروانا چاہتا/چاہتی ہوں۔',
    },
    imageId: 'table-candelabra',
    spanClass: 'lg:col-span-5 lg:row-span-2',
  },
  {
    id: 'mehndi-dholki',
    number: '03',
    title: { en: 'Mehndi & Dholki', ur: 'مہندی اور ڈھولکی' },
    subtitle: { en: 'Courtyard Heritage & Color', ur: 'روایتی رنگ اور دلکش جھولے' },
    description: {
      en: 'Handcrafted wooden jhoolas, marigold canopies, brass lanterns, embroidered diwans, and intimate folk ambience for vibrant evening gatherings.',
      ur: 'روایتی لکڑی کے جھولے، گیندے کے پھولوں کی چھتریاں، پیتل کے فانوس اور خوبصورت نشست گاہیں۔',
    },
    whatsappContext: {
      en: 'Assalam-o-Alaikum! I would like a custom Mehndi & Dholki decor quote.',
      ur: 'السلام علیکم! مجھے مہندی اور ڈھولکی کی سجاوٹ کے لیے کوٹیشن درکار ہے۔',
    },
    imageId: 'mehndi-dholki',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'barat-walima',
    number: '04',
    title: { en: 'Barat & Walima', ur: 'بارات اور ولیمہ' },
    subtitle: { en: 'Regal Reception Staging', ur: 'شاہانہ بارات اور نفیس ولیمہ' },
    description: {
      en: 'Commanding ceremonial stages, mirror aisles, fine tableware, and candlelit guest seating crafted for unforgettable family milestones.',
      ur: 'شاندار مرکزی سٹیج، آئینہ دار واک وے، نفیس ڈائننگ سیٹنگ اور شاہانہ ماحول۔',
    },
    whatsappContext: {
      en: 'Assalam-o-Alaikum! I am planning a Barat & Walima reception and would love to discuss decor.',
      ur: 'السلام علیکم! میں بارات اور ولیمہ کی سجاوٹ کے لیے مشاورت کرنا چاہتا/چاہتی ہوں۔',
    },
    imageId: 'royal-stage',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'lighting-entrances',
    number: '05',
    title: { en: 'Lighting & Entrances', ur: 'لائٹنگ اور داخلی راستے' },
    subtitle: { en: 'Starlit Canopies & Walkways', ur: 'ستاروں جیسی روشنیاں اور پھولوں کی گزرگاہ' },
    description: {
      en: 'Grand floral tunnels, pin-spot table illumination, warm ambient chandeliers, and dramatic arrival choreography.',
      ur: 'پھولوں سے سجی داخلی گزرگاہیں، پن سپاٹ لائٹنگ اور آسمان جیسی چمکتی روشنیوں کی چھت۔',
    },
    whatsappContext: {
      en: 'Assalam-o-Alaikum! I want to inquire about Lighting & Entrance Design.',
      ur: 'السلام علیکم! میں لائٹنگ اور اینٹرنس ڈیزائن کی تفصیلات جاننا چاہتا/چاہتی ہوں۔',
    },
    imageId: 'floral-entrance',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'birthdays-corporate',
    number: '06',
    title: { en: 'Birthdays, Engagements & Corporate', ur: 'سالگرہ، منگنی اور کارپوریٹ ایونٹس' },
    subtitle: { en: 'Milestones & Brand Galas', ur: 'خاندانی تقریبات اور کارپوریٹ گالا' },
    description: {
      en: 'Refined backdrop styling, formal gala seating, podium staging, and bespoke celebratory decor for Faisalabad families and businesses.',
      ur: 'منگنی، سالگرہ اور کارپوریٹ تقاریب کے لیے باوقار سٹیج، سیٹنگ اور خصوصی تھیم ڈیزائن۔',
    },
    whatsappContext: {
      en: 'Assalam-o-Alaikum! I would like to discuss decor for an Engagement / Birthday / Corporate event.',
      ur: 'السلام علیکم! میں منگنی، سالگرہ یا کارپوریٹ ایونٹ کی بکنگ کے لیے رابطہ کر رہا/رہی ہوں۔',
    },
    imageId: 'starry-lighting',
    spanClass: 'lg:col-span-12',
  },
];

export interface ThemeItem {
  id: string;
  name: BilingualText;
  tagline: BilingualText;
  description: BilingualText;
  palette: { label: string; hex: string }[];
  details: BilingualText[];
  imageId: string;
}

export const SIGNATURE_THEMES: ThemeItem[] = [
  {
    id: 'royal-mughal',
    name: { en: 'Royal Mughal', ur: 'شاہی مغل' },
    tagline: { en: 'Carved Gold Arches & Velvet Majesty', ur: 'سنہری محرابیں اور مخملی وقار' },
    description: {
      en: 'Inspired by classical subcontinental courts—intricate jali woodwork, antique gold framing, deep midnight drapes, and cascading ivory florals.',
      ur: 'برصغیر کے شاہی درباروں سے متاثر، نفیس جالی کا کام، سنہری فریم، نیوی مخمل اور سفید گلابوں کی آرائش۔',
    },
    palette: [
      { label: 'Midnight Navy', hex: '#0A1230' },
      { label: 'Antique Gold', hex: '#D4AF5F' },
      { label: 'Deep Ruby', hex: '#8E1B3A' },
      { label: 'Warm Ivory', hex: '#FBF8F0' },
    ],
    details: [
      { en: 'Custom carved Mughal arch backdrop', ur: 'مغل طرز کی نفیس تراشیدہ محرابیں' },
      { en: 'Crystal chandeliers & brass pedestal lanterns', ur: 'کرسٹل فانوس اور پیتل کے شمع دان' },
      { en: 'Mirrored royal walkway with candle clusters', ur: 'شمعوں سے سجا آئینہ دار شاہی راستہ' },
    ],
    imageId: 'royal-stage',
  },
  {
    id: 'modern-minimal',
    name: { en: 'Modern Minimal', ur: 'ماڈرن منیمل' },
    tagline: { en: 'Architectural Ivory & Brushed Brass', ur: 'نفیس سادگی اور برشڈ گولڈ' },
    description: {
      en: 'Clean contemporary geometry, ivory linen draping, sculptural white orchids, and warm architectural uplighting for refined Walima evenings.',
      ur: 'جدید سادہ خطوط، ہلکے آئیوری پردے، سفید آرکڈ پھول اور نرم سنہری روشنیوں کا حسین امتزاج۔',
    },
    palette: [
      { label: 'Warm Ivory', hex: '#FBF8F0' },
      { label: 'Brushed Gold', hex: '#D4AF5F' },
      { label: 'Ice Silver', hex: '#C9D2E6' },
      { label: 'Royal Sapphire', hex: '#16285C' },
    ],
    details: [
      { en: 'Monochrome ivory floral installations', ur: 'سفید اور آئیوری پھولوں کی دلکش تنصیبات' },
      { en: 'Slender brushed-brass candelabras', ur: 'نفیس پیتل کے پتلے شمع دان' },
      { en: 'Clean linen tablescapes with gold-rimmed glass', ur: 'سنہری کناروں والے برتن اور نفیس میز سجاوٹ' },
    ],
    imageId: 'table-candelabra',
  },
  {
    id: 'floral-garden',
    name: { en: 'Floral Garden', ur: 'فلورل گارڈن' },
    tagline: { en: 'Jasmine Tunnels & Botanical Canopy', ur: 'موتیا کی گزرگاہیں اور باغات کا حسن' },
    description: {
      en: 'Lush, fragrant walkways overflowing with fresh roses, motia garlands, and suspended brass lanterns that frame open-air lawns and marquees.',
      ur: 'تازہ گلابوں اور موتیا کے ہاروں سے مہکتی گزرگاہیں اور لٹکتے فانوس جو لان اور مارکی کو جنت نظیر بنا دیں۔',
    },
    palette: [
      { label: 'Ivory Petal', hex: '#FBF8F0' },
      { label: 'Crimson Rose', hex: '#8E1B3A' },
      { label: 'Marigold Gold', hex: '#D4AF5F' },
      { label: 'Garden Canopy', hex: '#16285C' },
    ],
    details: [
      { en: 'Multi-arch fresh flower entrance tunnel', ur: 'تازہ پھولوں کی متعدد محرابوں پر مشتمل داخلی ٹنل' },
      { en: 'Suspended motia & marigold curtains', ur: 'موتیا اور گیندے کے لٹکتے پردے' },
      { en: 'Courtyard seating with ambient lantern glow', ur: 'فانوسوں کی نرم روشنی میں آرام دہ نشست' },
    ],
    imageId: 'floral-entrance',
  },
  {
    id: 'starlit-night',
    name: { en: 'Starlit Night', ur: 'ستاروں بھری رات' },
    tagline: { en: 'Celestial Pin-Spots & Canopy of Light', ur: 'کہکشاں جیسی چھت اور دلکش روشنیاں' },
    description: {
      en: 'Our namesake signature—thousands of warm starry lights woven through midnight navy draping overhead, turning every reception into a night under the stars.',
      ur: 'ہماری خاص پہچان—گہرے نیوی پردوں میں جگمگاتے ہزاروں ستاروں جیسے قمقمے جو تقریب کو یادگار بنا دیں۔',
    },
    palette: [
      { label: 'Midnight Sky', hex: '#0A1230' },
      { label: 'Starlight Gold', hex: '#F2DC9B' },
      { label: 'Sapphire Drape', hex: '#16285C' },
      { label: 'Moonlight Silver', hex: '#C9D2E6' },
    ],
    details: [
      { en: 'Overhead twinkling canopy & draped ceiling', ur: 'جگمگاتی روشنیوں اور پردوں والی چھت' },
      { en: 'Focused pin-spot lighting on every table', ur: 'ہر میز پر فوکسڈ پن سپاٹ لائٹنگ' },
      { en: 'Grand chandelier focal alignment', ur: 'مرکزی فانوسوں کی شاندار ترتیب' },
    ],
    imageId: 'starry-lighting',
  },
];

export type PortfolioCategory = 'All' | 'Mehndi' | 'Barat' | 'Walima' | 'Birthdays' | 'Corporate';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  venueNote: BilingualText;
  imageId: string;
  aspectClass: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-barat-1',
    category: 'Barat',
    categoryLabel: { en: 'Barat', ur: 'بارات' },
    title: { en: 'Midnight & Gold Mughal Stage', ur: 'نیوی اور گولڈن مغل سٹیج' },
    venueNote: { en: 'Grand Marquee Staging · Faisalabad', ur: 'گرینڈ مارکی سٹیجنگ · فیصل آباد' },
    imageId: 'royal-stage',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'port-mehndi-1',
    category: 'Mehndi',
    categoryLabel: { en: 'Mehndi', ur: 'مہندی' },
    title: { en: 'Marigold & Brass Jhoola Courtyard', ur: 'گیندے اور پیتل کے فانوسوں کا جھولا' },
    venueNote: { en: 'Evening Courtyard Decor · Faisalabad', ur: 'شام کی محفل · فیصل آباد' },
    imageId: 'mehndi-dholki',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'port-walima-1',
    category: 'Walima',
    categoryLabel: { en: 'Walima', ur: 'ولیمہ' },
    title: { en: 'Orchid & Candelabra Reception Dining', ur: 'آرکڈ اور شمع دان ولیمہ ڈائننگ' },
    venueNote: { en: 'Bespoke Table Styling · Faisalabad', ur: 'خصوصی میز سجاوٹ · فیصل آباد' },
    imageId: 'table-candelabra',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'port-barat-2',
    category: 'Barat',
    categoryLabel: { en: 'Barat', ur: 'بارات' },
    title: { en: 'Jasmine & Crimson Arch Walkway', ur: 'موتیا اور گلاب کی داخلی محراب' },
    venueNote: { en: 'Grand Entrance Tunnel · Faisalabad', ur: 'شاہی داخلی راستہ · فیصل آباد' },
    imageId: 'floral-entrance',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'port-corporate-1',
    category: 'Corporate',
    categoryLabel: { en: 'Corporate', ur: 'کارپوریٹ' },
    title: { en: 'Starlit Pavilion Gala Night', ur: 'ستاروں بھرا کارپوریٹ گالا' },
    venueNote: { en: 'Canopy Lighting & Banquet · Faisalabad', ur: 'کینوپی لائٹنگ اور بینکوئٹ · فیصل آباد' },
    imageId: 'starry-lighting',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'port-birthday-1',
    category: 'Birthdays',
    categoryLabel: { en: 'Birthdays', ur: 'سالگرہ' },
    title: { en: 'Candlelit Milestone Celebration', ur: 'شمعوں سے سجی خصوصی تقریب' },
    venueNote: { en: 'Intimate Family Lounge · Faisalabad', ur: 'خاندانی تقریب · فیصل آباد' },
    imageId: 'mehndi-dholki',
    aspectClass: 'aspect-[4/3]',
  },
];

export interface PackageTier {
  id: string;
  tier: BilingualText;
  tagline: BilingualText;
  featured?: boolean;
  priceLabel: BilingualText;
  features: BilingualText[];
  whatsappMessage: BilingualText;
}

export const PACKAGES_LIST: PackageTier[] = [
  {
    id: 'silver',
    tier: { en: 'Silver', ur: 'سلور پیکج' },
    tagline: {
      en: 'Refined essentials for intimate family gatherings & Nikkah events',
      ur: 'نکاح اور گھریلو تقریبات کے لیے نفیس اور باوقار انتظامات',
    },
    priceLabel: { en: 'Custom quote on WhatsApp', ur: 'واٹس ایپ پر کسٹم کوٹیشن' },
    features: [
      { en: 'Custom focal stage backdrop & seating', ur: 'خوبصورت مرکزی سٹیج اور نشست' },
      { en: 'Fresh seasonal floral accents', ur: 'تازہ موسمی پھولوں کی آرائش' },
      { en: 'Coordinated entrance frame & lighting', ur: 'داخلی فریم اور مناسب لائٹنگ' },
      { en: '[Editable — add or adjust deliverables]', ur: '[قابل ترمیم — اپنی ضروریات کے مطابق شامل کریں]' },
    ],
    whatsappMessage: {
      en: 'Assalam-o-Alaikum! Please share a custom quote for the Silver Event Package.',
      ur: 'السلام علیکم! براہ کرم سلور ایونٹ پیکج کے لیے کسٹم کوٹیشن فراہم کریں۔',
    },
  },
  {
    id: 'gold',
    tier: { en: 'Gold', ur: 'گولڈ پیکج' },
    tagline: {
      en: 'Signature stage architecture, floral entrance & ambient lighting',
      ur: 'مکمل سٹیج ڈیزائن، پھولوں کا داخلی راستہ اور دلکش لائٹنگ',
    },
    featured: true,
    priceLabel: { en: 'Custom quote on WhatsApp', ur: 'واٹس ایپ پر کسٹم کوٹیشن' },
    features: [
      { en: 'Architectural Mughal or Modern stage build', ur: 'شاہی یا جدید طرز کا مرکزی سٹیج' },
      { en: 'Full floral walkway & hanging lanterns', ur: 'پھولوں کی گزرگاہ اور لٹکتے فانوس' },
      { en: 'Themed guest table centerpieces & lighting', ur: 'مہمانوں کی میزوں کی سجاوٹ اور لائٹنگ' },
      { en: 'On-site event setup supervision', ur: 'موقع پر مکمل سجاوٹ اور نگرانی' },
    ],
    whatsappMessage: {
      en: 'Assalam-o-Alaikum! Please share a custom quote for the Gold Event Package.',
      ur: 'السلام علیکم! براہ کرم گولڈ ایونٹ پیکج کے لیے کسٹم کوٹیشن فراہم کریں۔',
    },
  },
  {
    id: 'royal',
    tier: { en: 'Royal', ur: 'رائل پیکج' },
    tagline: {
      en: 'Complete multi-day wedding direction & starlit marquee transformation',
      ur: 'متعدد روزہ شادی کی مکمل پلاننگ اور مارکی کی شاہانہ تبدیلی',
    },
    priceLabel: { en: 'Custom quote on WhatsApp', ur: 'واٹس ایپ پر کسٹم کوٹیشن' },
    features: [
      { en: 'Full marquee ceiling draping & starry canopy', ur: 'مکمل چھت کے پردے اور ستاروں بھری لائٹنگ' },
      { en: 'Multi-event custom design (Mehndi, Barat, Walima)', ur: 'مہندی، بارات اور ولیمہ کے منفرد تھیمز' },
      { en: 'Bespoke couture floristry & crystal chandeliers', ur: 'خصوصی پھولوں کی آرائش اور کرسٹل فانوس' },
      { en: 'Dedicated planning & timeline team', ur: 'مکمل پلاننگ اور ایونٹ مینجمنٹ ٹیم' },
    ],
    whatsappMessage: {
      en: 'Assalam-o-Alaikum! Please share a custom quote for the Royal Event Package.',
      ur: 'السلام علیکم! براہ کرم رائل ایونٹ پیکج کے لیے کسٹم کوٹیشن فراہم کریں۔',
    },
  },
];

export interface ProcessStep {
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: { en: 'Message Us', ur: 'رابطہ کریں' },
    description: {
      en: 'Share your event dates, Faisalabad venue, and vision directly on WhatsApp or via our booking form.',
      ur: 'واٹس ایپ یا بکنگ فارم کے ذریعے اپنی تقریب کی تاریخ، مقام اور خواہشات شیئر کریں۔',
    },
  },
  {
    number: '02',
    title: { en: 'Concept & Moodboard', ur: 'تصور اور موڈ بورڈ' },
    description: {
      en: 'We curate a bespoke color palette, stage sketch, floral selection, and lighting plan tailored to your budget.',
      ur: 'ہم آپ کے بجٹ اور ذوق کے مطابق رنگ، سٹیج ڈیزائن، پھول اور لائٹنگ کا مکمل پلان تیار کرتے ہیں۔',
    },
  },
  {
    number: '03',
    title: { en: 'Setup & Decor', ur: 'تیاری اور سجاوٹ' },
    description: {
      en: 'Our Faisalabad craftsmen, florists, and lighting crew transform the venue smoothly ahead of guest arrival.',
      ur: 'ہماری ماہر ٹیم مہمانوں کی آمد سے قبل وینیو کو بروقت اور نفیس انداز میں سجا دیتی ہے۔',
    },
  },
  {
    number: '04',
    title: { en: 'Enjoy Your Event', ur: 'تقریب کا لطف اٹھائیں' },
    description: {
      en: 'Step into your celebration with peace of mind while our team manages cues, lighting, and hospitality.',
      ur: 'بے فکر ہو کر اپنے پیاروں کے ساتھ خوشیاں منائیں، باقی تمام انتظامات ہماری ذمہ داری ہیں۔',
    },
  },
];

export interface TestimonialPlaceholder {
  id: string;
  quote: BilingualText;
  attribution: BilingualText;
  eventTag: BilingualText;
}

export const TESTIMONIALS_LIST: TestimonialPlaceholder[] = [
  {
    id: 'review-1',
    quote: {
      en: '[Add real review — e.g. Share verified client feedback here about your wedding stage, floral detail, and seamless execution in Faisalabad.]',
      ur: '[یہاں کلائنٹ کا اصل تبصرہ شامل کریں — مثلاً سٹیج کی سجاوٹ، پھولوں کی تازگی اور بہترین انتظامات کے بارے میں تاثرات۔]',
    },
    attribution: {
      en: '[Add client family name]',
      ur: '[خاندان یا میزبان کا نام درج کریں]',
    },
    eventTag: {
      en: '[Event type · Faisalabad]',
      ur: '[تقریب کی نوعیت · فیصل آباد]',
    },
  },
  {
    id: 'review-2',
    quote: {
      en: '[Add real review — e.g. Highlight how your team handled Mehndi, Barat, or Walima lighting and timely setup.]',
      ur: '[یہاں دوسرا حقیقی تبصرہ شامل کریں — مثلاً مہندی، بارات یا ولیمہ کی لائٹنگ اور بروقت تیاری کے بارے میں۔]',
    },
    attribution: {
      en: '[Add client name]',
      ur: '[کلائنٹ کا نام درج کریں]',
    },
    eventTag: {
      en: '[Event type · Venue]',
      ur: '[تقریب کی نوعیت · وینیو]',
    },
  },
  {
    id: 'review-3',
    quote: {
      en: '[Add real review — e.g. Feature feedback from a corporate gala or engagement celebration.]',
      ur: '[یہاں تیسرا حقیقی تبصرہ شامل کریں — مثلاً کارپوریٹ ایونٹ یا منگنی کی تقریب کے تاثرات۔]',
    },
    attribution: {
      en: '[Add client or organization]',
      ur: '[کلائنٹ یا ادارے کا نام درج کریں]',
    },
    eventTag: {
      en: '[Event type · Punjab]',
      ur: '[تقریب کی نوعیت · پنجاب]',
    },
  },
];

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'advance-booking',
    question: {
      en: 'How far in advance should we book our wedding dates?',
      ur: 'شادی یا تقریب کی بکنگ کتنے عرصے پہلے کروانی چاہیے؟',
    },
    answer: {
      en: 'We recommend reaching out as soon as your venue and dates are finalized, especially during peak wedding seasons in Faisalabad, so we can reserve your preferred design crew and floral inventory. [Editable by owner]',
      ur: 'بہتر ہے کہ وینیو اور تاریخ طے ہوتے ہی رابطہ کریں، خاص طور پر شادی کے مصروف سیزن میں، تاکہ آپ کی تاریخ محفوظ کی جا سکے۔ [قابل ترمیم]',
    },
  },
  {
    id: 'outside-venues',
    question: {
      en: 'Do you work at private homes, farmhouses, and any marquee in Faisalabad?',
      ur: 'کیا آپ گھر، فارم ہاؤس اور فیصل آباد کے تمام مارکیز و ہالز میں کام کرتے ہیں؟',
    },
    answer: {
      en: 'Yes. We design and execute decor across marquees, hotel banquet halls, private residences, and outdoor lawns throughout Faisalabad, adapting our structures to each venue’s rules and dimensions. [Editable by owner]',
      ur: 'جی ہاں، ہم فیصل آباد کے تمام مارکیز، بینکوئٹ ہالز، فارم ہاؤسز اور گھریلو لان میں جگہ کی مناسبت سے سجاوٹ کرتے ہیں۔ [قابل ترمیم]',
    },
  },
  {
    id: 'custom-themes',
    question: {
      en: 'Can we customize a theme, color palette, or stage layout?',
      ur: 'کیا ہم اپنی پسند کے مطابق رنگ، تھیم اور سٹیج ڈیزائن تبدیل کروا سکتے ہیں؟',
    },
    answer: {
      en: 'Every celebration is tailored to your preferences. You may choose from our signature aesthetics or bring inspiration photos so we can craft a bespoke moodboard together on WhatsApp or in person. [Editable by owner]',
      ur: 'بالکل، ہر تقریب آپ کے ذوق کے مطابق ڈیزائن کی جاتی ہے۔ آپ ہمارے تھیمز میں تبدیلی کروا سکتے ہیں یا اپنی پسند کا ڈیزائن بنوا سکتے ہیں۔ [قابل ترمیم]',
    },
  },
  {
    id: 'outside-faisalabad',
    question: {
      en: 'Do you travel outside Faisalabad for events in nearby cities?',
      ur: 'کیا آپ فیصل آباد سے باہر قریبی شہروں میں بھی سروسز فراہم کرتے ہیں؟',
    },
    answer: {
      en: 'We regularly plan celebrations in Faisalabad and can arrange outstation coverage across nearby Punjab cities upon discussion of event scale and logistics. Message us on WhatsApp with your location. [Editable by owner]',
      ur: 'فیصل آباد کے علاوہ پنجاب کے دیگر قریبی شہروں میں بھی تقریب کی نوعیت اور انتظامات کے مطابق سروسز فراہم کی جا سکتی ہیں۔ تفصیلات کے لیے واٹس ایپ پر رابطہ کریں۔ [قابل ترمیم]',
    },
  },
  {
    id: 'payment-plans',
    question: {
      en: 'How do consultations, quotes, and payment schedules work?',
      ur: 'کوٹیشن اور ادائیگی کا طریقہ کار کیا ہے؟',
    },
    answer: {
      en: 'Every quote is prepared individually based on guest count, floral volume, and stage scale. Once your design is finalized, dates are confirmed with an advance deposit and balanced according to an agreed milestone schedule. [Editable by owner]',
      ur: 'ہر تقریب کی لاگت مہمانوں کی تعداد اور ڈیزائن کے مطابق طے ہوتی ہے۔ ڈیزائن فائنل ہونے پر ایڈوانس بکنگ کے بعد طے شدہ شیڈول کے مطابق ادائیگی کی جاتی ہے۔ [قابل ترمیم]',
    },
  },
];

export const UI_COPY = {
  nav: {
    services: { en: 'Services', ur: 'خدمات' },
    themes: { en: 'Themes', ur: 'تھیمز' },
    portfolio: { en: 'Portfolio', ur: 'پورٹ فولیو' },
    packages: { en: 'Packages', ur: 'پیکجز' },
    contact: { en: 'Contact', ur: 'رابطہ' },
    bookCta: { en: 'Book on WhatsApp', ur: 'واٹس ایپ بکنگ' },
  },
  hero: {
    locationLabel: {
      en: 'Faisalabad · Punjab · Bespoke Celebrations',
      ur: 'فیصل آباد · پنجاب · شاہانہ تقریبات',
    },
    headlinePrefix: { en: 'Crowning Every', ur: 'ہر خوشی کا' },
    headlineAccent: { en: 'Celebration', ur: 'تاج' },
    urduSubline: 'ہر خوشی کا تاج — کنگ سٹار ایونٹ پلانر، فیصل آباد',
    subcopy: {
      en: 'Art-directed Pakistani weddings, royal stage architecture, fresh floral design, and celestial lighting crafted in Faisalabad.',
      ur: 'فیصل آباد میں شاہانہ پاکستانی شادیاں، منفرد سٹیج ڈیزائن، تازہ پھولوں کی آرائش اور ستاروں جیسی لائٹنگ۔',
    },
    primaryCta: { en: 'Book on WhatsApp', ur: 'واٹس ایپ پر بکنگ کریں' },
    secondaryCta: { en: 'View Our Work', ur: 'ہمارا کام دیکھیں' },
    scrollCue: { en: 'Scroll to explore', ur: 'مزید دیکھنے کے لیے سکرول کریں' },
    whatsappHeroMsg: {
      en: 'Assalam-o-Alaikum! I visited the King Star Event Planner website and would like to plan an event in Faisalabad.',
      ur: 'السلام علیکم! میں نے کنگ سٹار ایونٹ پلانر کی ویب سائٹ دیکھی ہے اور فیصل آباد میں ایک تقریب کا انتظام کروانا چاہتا/چاہتی ہوں۔',
    },
  },
  marquee: {
    items: [
      { en: 'Mehndi', ur: 'مہندی' },
      { en: 'Barat', ur: 'بارات' },
      { en: 'Walima', ur: 'ولیمہ' },
      { en: 'Nikah', ur: 'نکاح' },
      { en: 'Engagement', ur: 'منگنی' },
      { en: 'Birthday', ur: 'سالگرہ' },
      { en: 'Corporate', ur: 'کارپوریٹ' },
    ],
  },
  statement: {
    kicker: { en: 'Our Philosophy', ur: 'ہمارا فلسفہ' },
    text: {
      en: 'A Pakistani wedding is never just an event—it is a family legacy told in jasmine, candlelight, gold filigree, and warm hospitality. At King Star, we compose every arch, aisle, and chandelier so your celebration feels regal, intimate, and unmistakably yours.',
      ur: 'پاکستانی شادی محض ایک تقریب نہیں بلکہ خاندان کی محبت، روایت، موتیا کی خوشبو اور مہمان نوازی کی ایک داستان ہے۔ کنگ سٹار میں ہم ہر محراب، راستے اور فانوس کو اس نفاست سے سجاتے ہیں کہ آپ کی خوشی ہمیشہ یاد رہے۔',
    },
    caption: {
      en: 'Crafted with architectural poise in Faisalabad',
      ur: 'فیصل آباد میں نفاست اور وقار کے ساتھ ترتیب دی گئی',
    },
  },
  sections: {
    services: {
      kicker: { en: '01 / Services', ur: '01 / ہماری خدمات' },
      title: { en: 'Curated Event Mastery', ur: 'تقریبات کا مکمل فن' },
      subtitle: {
        en: 'Every celebration is tailored around your family traditions, venue proportions, and aesthetic vision.',
        ur: 'ہر تقریب آپ کی خاندانی روایات، وینیو اور ذوق کے مطابق ترتیب دی جاتی ہے۔',
      },
      bookBtn: { en: 'Book on WhatsApp', ur: 'واٹس ایپ پر بک کریں' },
    },
    themes: {
      kicker: { en: '02 / Signature Themes', ur: '02 / نمایاں تھیمز' },
      title: { en: 'Four Worlds of Atmosphere', ur: 'سجاوٹ کے چار شاہکار انداز' },
      cta: { en: 'Request This Theme on WhatsApp', ur: 'اس تھیم کے لیے واٹس ایپ کریں' },
    },
    portfolio: {
      kicker: { en: '03 / Portfolio', ur: '03 / منتخب کام' },
      title: { en: 'Moments Under the Stars', ur: 'ستاروں تلے یادگار لمحات' },
      hint: {
        en: 'Click any piece to inspect in full detail · Swap with your real Faisalabad gallery photos anytime',
        ur: 'تفصیل دیکھنے کے لیے کسی بھی تصویر پر کلک کریں · اپنی حقیقی تصاویر آسانی سے شامل کریں',
      },
      viewLabel: { en: 'View', ur: 'دیکھیں' },
      inquireBtn: { en: 'Inquire About This Look on WhatsApp', ur: 'اس ڈیزائن کے لیے واٹس ایپ پر رابطہ کریں' },
    },
    beforeAfter: {
      kicker: { en: '04 / Transformation', ur: '04 / حیرت انگیز تبدیلی' },
      title: { en: 'From Blank Hall to Royal Pavilion', ur: 'خالی ہال سے شاہی دربار تک' },
      subtitle: {
        en: 'Drag the gold divider across the canvas to reveal how bare marquee walls become a candlelit wedding stage.',
        ur: 'سلائیڈر کو دائیں بائیں کھینچ کر دیکھیں کہ کس طرح ایک سادہ ہال شاہی سٹیج میں تبدیل ہوتا ہے۔',
      },
      beforeLabel: { en: 'Before · Bare Venue', ur: 'پہلے · خالی ہال' },
      afterLabel: { en: 'After · King Star Stage', ur: 'بعد میں · کنگ سٹار سٹیج' },
    },
    packages: {
      kicker: { en: '05 / Event Packages', ur: '05 / ایونٹ پیکجز' },
      title: { en: 'Tailored Tiers, Transparent Craft', ur: 'آپ کے ذوق کے مطابق پیکجز' },
      subtitle: {
        en: 'Because every venue and floral volume is unique, all quotes are customized directly with you on WhatsApp.',
        ur: 'ہر وینیو اور سجاوٹ کی تفصیل منفرد ہوتی ہے، اس لیے ہر پیکج کی قیمت واٹس ایپ پر آپ کی ضرورت کے مطابق طے کی جاتی ہے۔',
      },
      recommended: { en: 'Most Requested', ur: 'سب سے مقبول' },
      cta: { en: 'Get Quote on WhatsApp', ur: 'واٹس ایپ پر کوٹیشن لیں' },
    },
    process: {
      kicker: { en: '06 / How It Works', ur: '06 / کام کا طریقہ کار' },
      title: { en: 'From First Message to Last Applause', ur: 'پہلے پیغام سے تقریب کے اختتام تک' },
    },
    testimonials: {
      kicker: { en: '07 / Client Words', ur: '07 / کلائنٹس کی رائے' },
      title: { en: 'Trusted by Families in Faisalabad', ur: 'فیصل آباد کے خاندانوں کا اعتماد' },
    },
    faq: {
      kicker: { en: '08 / Common Questions', ur: '08 / عام سوالات' },
      title: { en: 'Planning With Clarity', ur: 'اہم معلومات اور وضاحتیں' },
    },
    booking: {
      kicker: { en: '09 / Reserve Your Date', ur: '09 / تاریخ محفوظ کریں' },
      title: { en: 'Begin Your Celebration Plan', ur: 'اپنی تقریب کی منصوبہ بندی شروع کریں' },
      intro: {
        en: 'Share a few details about your upcoming celebration in Faisalabad. Submitting prepares a structured WhatsApp inquiry so our planning desk can respond promptly.',
        ur: 'اپنی آنے والی تقریب کی مختصر تفصیلات درج کریں۔ فارم جمع کرتے ہی آپ کا پیغام واٹس ایپ پر فوری مشاورت کے لیے تیار ہو جائے گا۔',
      },
      fields: {
        name: { en: 'Your Full Name', ur: 'آپ کا پورا نام' },
        namePlaceholder: { en: 'e.g. Tariq Mahmood / Ayesha Khan', ur: 'مثلاً طارق محمود / عائشہ خان' },
        eventType: { en: 'Event Type', ur: 'تقریب کی نوعیت' },
        date: { en: 'Preferred Event Date', ur: 'تقریب کی تاریخ' },
        guests: { en: 'Estimated Guest Count', ur: 'مہمانوں کی متوقع تعداد' },
        guestsPlaceholder: { en: 'e.g. 350 guests', ur: 'مثلاً 350 مہمان' },
        area: { en: 'Area / Venue in Faisalabad', ur: 'فیصل آباد کا علاقہ یا وینیو' },
        areaPlaceholder: { en: 'e.g. Canal Road, Peoples Colony, Madina Town', ur: 'مثلاً کینال روڈ، پیپلز کالونی، مدینہ ٹاؤن' },
        notes: { en: 'Theme Ideas & Notes', ur: 'تھیم اور اضافی تفصیلات' },
        notesPlaceholder: {
          en: 'Tell us about colors, stage vision, or multi-day functions...',
          ur: 'پسندیدہ رنگ، سٹیج کا انداز یا دیگر تقریبات کی تفصیل لکھیں...',
        },
      },
      submitBtn: { en: 'Send Inquiry on WhatsApp', ur: 'واٹس ایپ پر پیغام بھیجیں' },
      readyTitle: { en: 'Inquiry Ready for WhatsApp', ur: 'آپ کا پیغام واٹس ایپ کے لیے تیار ہے' },
      readyOpenBtn: { en: 'Open in WhatsApp Now', ur: 'ابھی واٹس ایپ کھولیں' },
      editBtn: { en: 'Edit Details', ur: 'تفصیلات تبدیل کریں' },
    },
    contact: {
      kicker: { en: '10 / Studio & Location', ur: '10 / دفتر اور مقام' },
      title: { en: 'Visit Us in Faisalabad', ur: 'فیصل آباد میں تشریف لائیں' },
      addressLabel: { en: 'Address', ur: 'پتہ' },
      suggestionLabel: { en: 'Suggested listing reference', ur: 'متوقع پتہ (تصدیق طلب)' },
      phoneLabel: { en: 'WhatsApp & Phone', ur: 'واٹس ایپ اور فون' },
      hoursLabel: { en: 'Studio Hours', ur: 'دفتری اوقات' },
      callBtn: { en: 'Call Now', ur: 'فون کریں' },
      waBtn: { en: 'Chat on WhatsApp', ur: 'واٹس ایپ پر بات کریں' },
    },
  },
  floatingWa: {
    bubble: {
      en: 'Assalam-o-Alaikum! Planning an event? Chat with us 👋',
      ur: 'السلام علیکم! کوئی تقریب پلان کر رہے ہیں؟ ہم سے بات کریں 👋',
    },
    defaultMsg: {
      en: 'Assalam-o-Alaikum! I am interested in booking an event with King Star Event Planner in Faisalabad.',
      ur: 'السلام علیکم! میں فیصل آباد میں کنگ سٹار ایونٹ پلانر کے ساتھ اپنی تقریب بک کروانا چاہتا/چاہتی ہوں۔',
    },
  },
  footer: {
    blessing: 'ربِّ یسّر ولا تعسّر — ہر تقریب میں برکت اور خوشی',
    rights: {
      en: 'King Star Event Planner · Faisalabad, Punjab, Pakistan',
      ur: 'کنگ سٹار ایونٹ پلانر · فیصل آباد، پنجاب، پاکستان',
    },
    quickLinksTitle: { en: 'Navigation', ur: 'اہم لنکس' },
    servicesTitle: { en: 'Celebrations', ur: 'تقریبات' },
    contactTitle: { en: 'Studio Desk', ur: 'رابطہ ڈیسک' },
  },
};

export function t(item: BilingualText, lang: Language): string {
  return item[lang];
}
