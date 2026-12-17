export type SwatchThemeId = 'champagne' | 'cherry' | 'matcha' | 'rosewood' | 'espresso';

export interface SwatchTheme {
  id: SwatchThemeId;
  name: string;
  subtitle: string;
  hex: string;
  ringHex: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  viName: string;
  category: 'manicures' | 'enhancements' | 'pedicures' | 'nail-art' | 'addons';
  price: number;
  priceLabel: string;
  durationMin: number;
  bestFor: string;
  description: string;
  featured?: boolean;
  badge?: string;
}

export interface NailArtTier {
  tier: 0 | 1 | 2 | 3 | 4;
  name: string;
  shortName: string;
  viName: string;
  priceFull: number;
  priceAccent: number;
  durationFull: number;
  durationAccent: number;
  examples: string;
  previewImage: string;
}

export interface Artist {
  id: string;
  name: string;
  role: string;
  experience: string;
  languages: string;
  vibe: string;
  bio: string;
  specialties: string[];
  portrait: string;
  featuredTier: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  image: string;
  vibe: 'Minimalist' | 'Chrome & Cat-Eye' | 'French' | 'Floral & 3D' | 'Bridal';
  shape: 'Almond' | 'Squoval' | 'Square' | 'Coffin' | 'Oval';
  length: 'Short' | 'Medium' | 'Long';
  baseServiceId: string;
  baseServiceName: string;
  artTier: 1 | 2 | 3 | 4;
  estPriceMin: number;
  estPriceMax: number;
  estMinutes: number;
  artistId: string;
  artistName: string;
  finish: 'glossy' | 'matte' | 'jelly' | 'cateye' | 'chrome';
  polishHex: string;
  notes: string;
  isNewUpload?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  neighborhood: string;
  date: string;
  serviceTag: string;
  artistName: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const SALON_INFO = {
  name: 'Polishes Nail & Spa',
  shortName: 'Polishes',
  tagline: 'Modern Nail Artistry & Calm Care in Greenleigh',
  addressLine1: '750 Concourse Cir, Suite 105',
  addressLine2: 'Middle River, MD 21220',
  community: 'Greenleigh at Crossroads',
  phoneDisplay: '(410) 344-1116',
  phoneHref: 'tel:+14103441116',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Polishes+Nail+and+Spa+750+Concourse+Cir+Suite+105+Middle+River+MD+21220',
  appleMapsUrl:
    'https://maps.apple.com/?q=Polishes+Nail+%26+Spa&address=750+Concourse+Cir+Suite+105,Middle+River,MD+21220',
  parkingNote:
    'Effortless complimentary plaza parking directly outside Suite 105 in Greenleigh at Crossroads, minutes off White Marsh Blvd (MD-43) beside The UPS Store.',
  walkInPolicy:
    'Appointments recommended for BIAB, Gel-X, Russian manicures & custom nail art. Walk-ins are warmly welcomed daily as chair availability allows.',
  hours: [
    { days: 'Monday – Friday', time: '10:30 AM – 7:00 PM', schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:30', closes: '19:00' },
    { days: 'Saturday', time: '10:00 AM – 6:00 PM', schemaDays: ['Saturday'], opens: '10:00', closes: '18:00' },
    { days: 'Sunday', time: 'Closed', schemaDays: [], opens: '', closes: '' },
  ],
};

export const SWATCH_THEMES: SwatchTheme[] = [
  { id: 'champagne', name: 'Oat Champagne', subtitle: 'Signature Warm Glow', hex: '#C6A372', ringHex: '#96703D' },
  { id: 'cherry', name: 'Cherry Mocha', subtitle: 'Editorial Gloss', hex: '#8C333C', ringHex: '#7A2B33' },
  { id: 'matcha', name: 'Matcha Glaze', subtitle: 'Botanical Calm', hex: '#678069', ringHex: '#475E49' },
  { id: 'rosewood', name: 'Rosewood Veil', subtitle: 'Velvet Cat-Eye', hex: '#B57477', ringHex: '#8D4B4E' },
  { id: 'espresso', name: 'Espresso Noir', subtitle: 'Minimalist Ink', hex: '#3D302A', ringHex: '#231B17' },
];

export const SERVICES: ServiceItem[] = [
  // Manicures
  {
    id: 'classic-mani',
    name: 'Classic Studio Manicure',
    viName: 'Làm móng tay thường (cắt da, sơn thường)',
    category: 'manicures',
    price: 26,
    priceLabel: '$26',
    durationMin: 25,
    bestFor: 'Clean weekly maintenance & breathable regular lacquer',
    description: 'Precision cuticle grooming, nail shaping, warm towel compress, nourishing hand massage, and 10-free polish.',
  },
  {
    id: 'gel-mani',
    name: 'Signature Gel Manicure',
    viName: 'Sơn gel tay (cắt da, sơn gel)',
    category: 'manicures',
    price: 40,
    priceLabel: '$40',
    durationMin: 40,
    featured: true,
    badge: 'Client Favorite',
    bestFor: 'Mirror-gloss 2–3 week chip-resistant wear',
    description: 'Detailed cuticle care, gentle buffing, HEMA-free soft gel color cured to glass shine, and botanical cuticle oil.',
  },
  {
    id: 'biab-mani',
    name: 'Structured BIAB / Builder Gel',
    viName: 'Sơn Builder Gel / BIAB (tạo dáng cứng móng thật)',
    category: 'manicures',
    price: 55,
    priceLabel: '$55',
    durationMin: 60,
    featured: true,
    badge: 'Trending',
    bestFor: 'Growing thin, peeling natural nails strong without extensions',
    description: 'Self-leveling builder gel sculpted into a delicate natural apex for flexible strength and 3–4 week clean grow-out.',
  },
  {
    id: 'russian-mani',
    name: 'Russian / Dry E-File Manicure',
    viName: 'Cắt da khô kiểu Nga (E-file) + Sơn gel',
    category: 'manicures',
    price: 68,
    priceLabel: '$68',
    durationMin: 75,
    badge: 'Precision Craft',
    bestFor: 'Ultra-clean, seamless cuticle polish that stays crisp for 4 weeks',
    description: 'Waterless diamond-bit cuticle exfoliation paired with a structured soft-gel overlay tucked seamlessly beneath the cuticle line.',
  },

  // Extensions & Enhancements
  {
    id: 'gel-x',
    name: 'Aprés Gel-X Full Set',
    viName: 'Nối móng úp Gel-X',
    category: 'enhancements',
    price: 65,
    priceLabel: '$65',
    durationMin: 65,
    featured: true,
    badge: 'Most Requested',
    bestFor: 'Featherlight, natural-feeling length with gentle soak-off removal',
    description: 'Full-coverage soft gel extensions bonded with builder gel—zero harsh odor, ultra-thin profile, and crisp shaping.',
  },
  {
    id: 'dip-powder',
    name: 'Hygienic Pour-Over Dip (SNS)',
    viName: 'Đắp bột nhúng Dip (rắc bột sạch)',
    category: 'enhancements',
    price: 50,
    priceLabel: '$50',
    durationMin: 45,
    bestFor: 'UV-free, rock-solid strength on natural nails (Tips +$8)',
    description: 'Applied exclusively via sterile pour-over or single-use cups—never communal jar double-dipping.',
  },
  {
    id: 'sculpted-acrylic',
    name: 'MMA-Free Sculpted Acrylic Set',
    viName: 'Đắp móng bột Acrylic (không MMA)',
    category: 'enhancements',
    price: 55,
    priceLabel: '$55',
    durationMin: 60,
    bestFor: 'Long-wear durability & custom sculpted shapes (Fill $45)',
    description: '100% EMA salon-grade liquid monomer sculpted thin with a balanced apex for crisp 4-week retention.',
  },
  {
    id: 'biab-fill',
    name: 'Structured BIAB / Gel Fill',
    viName: 'Dặm lại móng Builder Gel / BIAB',
    category: 'enhancements',
    price: 48,
    priceLabel: '$48',
    durationMin: 55,
    bestFor: 'Maintaining your existing Polishes structured gel overlay',
    description: 'Gentle e-file rebalance of your 3-week grow-out, fresh cuticle prep, and new color glaze.',
  },

  // Spa Pedicures
  {
    id: 'classic-pedi',
    name: 'Classic Calm Pedicure',
    viName: 'Làm móng chân cơ bản (Pedicure)',
    category: 'pedicures',
    price: 38,
    priceLabel: '$38',
    durationMin: 35,
    bestFor: 'Clean, unhurried foot refresh in a fresh single-use tub liner',
    description: 'Warm mineral soak, cuticle & nail shaping, heel smoothing, soothing lotion massage, warm towel wrap, and regular polish.',
  },
  {
    id: 'hot-stone-pedi',
    name: 'Signature Hot Stone Pedicure',
    viName: 'Móng chân đá nóng thư giãn',
    category: 'pedicures',
    price: 52,
    priceLabel: '$52',
    durationMin: 45,
    featured: true,
    badge: 'Popular',
    bestFor: 'Deep tension relief & silky exfoliation',
    description: 'Includes sugar crystal exfoliation, hydrating marine mask, 10-minute warm basalt hot-stone massage, and steamed towels.',
  },
  {
    id: 'botanical-pedi',
    name: 'Botanical Herbal Detox Pedicure',
    viName: 'Móng chân thảo mộc thải độc',
    category: 'pedicures',
    price: 66,
    priceLabel: '$66',
    durationMin: 55,
    badge: 'Signature Ritual',
    bestFor: 'Aromatic eucalyptus, ginger & lemongrass wellness soak',
    description: 'Fresh steeped botanical infusion, callus refinement, herbal clay wrap, 15-minute reflexology & hot-stone massage.',
  },
  {
    id: 'ultimate-pedi',
    name: 'Ultimate Paraffin & Collagen Pedicure',
    viName: 'Móng chân sáp nóng & mặt nạ Collagen',
    category: 'pedicures',
    price: 78,
    priceLabel: '$78',
    durationMin: 65,
    bestFor: 'Maximum heel restoration & special-occasion luxury',
    description: 'Botanical soak, advanced callus smoothing, warm peach paraffin dip, collagen serum booties, and 20-minute hot-stone massage.',
  },

  // Nail Art Tiers (also mapped in NAIL_ART_TIERS)
  {
    id: 'art-tier-1',
    name: 'Tier 1 — Minimal & Glazed',
    viName: 'Vẽ Cấp 1 — Đơn giản',
    category: 'nail-art',
    price: 12,
    priceLabel: '+$12',
    durationMin: 15,
    bestFor: 'Classic/micro-French, glazed chrome, velvet cat-eye, or 1–2 accent nails',
    description: 'Effortless quiet-luxury finishes and clean geometric line work across a set.',
  },
  {
    id: 'art-tier-2',
    name: 'Tier 2 — Trend & Texture',
    viName: 'Vẽ Cấp 2 — Xu hướng',
    category: 'nail-art',
    price: 24,
    priceLabel: '+$24',
    durationMin: 25,
    bestFor: 'Airbrushed aura, tortoiseshell, ombré fade, marble, or organic swirls',
    description: 'Multi-layered trend designs blending sheer pigments, magnetic effects, and hand-painted accents.',
  },
  {
    id: 'art-tier-3',
    name: 'Tier 3 — Detailed Botanical & 3D',
    viName: 'Vẽ Cấp 3 — Tỉ mỉ',
    category: 'nail-art',
    price: 40,
    priceLabel: '+$40',
    durationMin: 45,
    bestFor: 'Fine-line hand-painted florals, sculpted 3D dewdrops, gold leaf, curated charms',
    description: 'Intricate editorial artistry across multiple nails using Japanese art gels and fine detail brushes.',
  },
  {
    id: 'art-tier-4',
    name: 'Tier 4 — Bridal & Couture Custom',
    viName: 'Vẽ Cấp 4 — Thiết kế cao cấp',
    category: 'nail-art',
    price: 60,
    priceLabel: '+$60',
    durationMin: 60,
    bestFor: 'Bespoke bridal pearl sets, isolated chrome framing, or 10-nail mixed-media art',
    description: 'Our highest bespoke artistry tier—every nail individually composed to your mood board.',
  },

  // Transparent Add-Ons & Removals
  {
    id: 'addon-gel-pedi',
    name: 'Gel Polish Upgrade (Pedicure)',
    viName: 'Nâng cấp sơn gel móng chân',
    category: 'addons',
    price: 15,
    priceLabel: '+$15',
    durationMin: 10,
    bestFor: 'Walk out in closed-toe shoes immediately with zero smudge risk',
    description: 'Instant LED-cured gloss on any spa pedicure tier.',
  },
  {
    id: 'addon-inhouse-removal',
    name: 'In-House Gel Removal (With Service)',
    viName: 'Tháo sơn gel làm tại tiệm',
    category: 'addons',
    price: 0,
    priceLabel: 'Complimentary',
    durationMin: 10,
    bestFor: 'Returning Polishes gel manicure guests',
    description: 'Gentle foil soak-off included free with your next Polishes gel manicure ($10 standalone).',
  },
  {
    id: 'addon-foreign-removal',
    name: 'Foreign Gel / Dip / Acrylic Removal',
    viName: 'Tháo gel / bột từ tiệm khác',
    category: 'addons',
    price: 15,
    priceLabel: '+$15',
    durationMin: 20,
    bestFor: 'Safe, patient removal of prior work from another salon',
    description: 'Zero-rush soak-off protecting your natural nail plate—disclosed upfront with zero surprises.',
  },
  {
    id: 'addon-shape-length',
    name: 'Custom Shape / Long–XL Length',
    viName: 'Dáng đặc biệt / Độ dài Long–XL',
    category: 'addons',
    price: 8,
    priceLabel: '+$5–$15',
    durationMin: 10,
    bestFor: 'Almond, Coffin, Stiletto (+$5) or Long/XL extensions (+$8–$15)',
    description: 'Transparent shaping & length pricing previewed before your artist begins.',
  },
  {
    id: 'addon-paraffin-callus',
    name: 'Warm Paraffin Dip or Callus Smoothing',
    viName: 'Ủ sáp nóng Paraffin / Chà gót chân',
    category: 'addons',
    price: 10,
    priceLabel: '+$10',
    durationMin: 10,
    bestFor: 'Softening dry hands or winter heels',
    description: 'Single-use hygienic paraffin bag or targeted botanical heel treatment.',
  },
  {
    id: 'addon-repair',
    name: 'Single Nail Silk / Gel Repair',
    viName: 'Sửa móng gãy (mỗi ngón)',
    category: 'addons',
    price: 5,
    priceLabel: '$5 / nail',
    durationMin: 10,
    bestFor: 'Saving a cracked natural nail without cutting down the whole set',
    description: 'Invisible builder-gel reinforcement or seamless replacement tip.',
  },
];

export const NAIL_ART_TIERS: NailArtTier[] = [
  {
    tier: 0,
    name: 'Solid Gloss / Sheer',
    shortName: 'No Art',
    viName: 'Sơn trơn một màu (không vẽ)',
    priceFull: 0,
    priceAccent: 0,
    durationFull: 0,
    durationAccent: 0,
    examples: 'Single clean lacquer, milky sheer, or rich espresso gloss',
    previewImage: '/images/look-cherry-square.jpg',
  },
  {
    tier: 1,
    name: 'Tier 1 — Minimal & Glazed',
    shortName: 'Tier 1 · Minimal',
    viName: 'Vẽ Cấp 1 — Đơn giản (Viền Pháp / Tráng gương / Mắt mèo)',
    priceFull: 12,
    priceAccent: 7,
    durationFull: 15,
    durationAccent: 10,
    examples: 'Micro-French, glazed oat chrome, velvet cat-eye, minimal dots/lines',
    previewImage: '/images/look-glazed-almond.jpg',
  },
  {
    tier: 2,
    name: 'Tier 2 — Trend & Texture',
    shortName: 'Tier 2 · Trend',
    viName: 'Vẽ Cấp 2 — Xu hướng (Vân hào quang / Đồi mồi / Loang màu)',
    priceFull: 24,
    priceAccent: 14,
    durationFull: 25,
    durationAccent: 15,
    examples: 'Tortoiseshell, mocha aura, ombré fade, marble, matcha swirls',
    previewImage: '/images/look-tortoise-aura.jpg',
  },
  {
    tier: 3,
    name: 'Tier 3 — Botanical & 3D',
    shortName: 'Tier 3 · Detailed',
    viName: 'Vẽ Cấp 3 — Tỉ mỉ (Hoa vẽ tay / Nổi 3D nhẹ / Vàng lá)',
    priceFull: 40,
    priceAccent: 22,
    durationFull: 45,
    durationAccent: 25,
    examples: 'Hand-painted florals, 3D water dewdrops, gold leaf, delicate charms',
    previewImage: '/images/look-botanical-3d.jpg',
  },
  {
    tier: 4,
    name: 'Tier 4 — Bridal & Couture',
    shortName: 'Tier 4 · Couture',
    viName: 'Vẽ Cấp 4 — Cao cấp (Ngọc trai / Viền gương / 10 ngón cầu kỳ)',
    priceFull: 60,
    priceAccent: 32,
    durationFull: 60,
    durationAccent: 35,
    examples: 'Bridal micro-pearls, isolated chrome swirls, bespoke 10-nail artistry',
    previewImage: '/images/look-bridal-pearl.jpg',
  },
];

export const ARTISTS: Artist[] = [
  {
    id: 'linh',
    name: 'Linh',
    role: 'Founder & Master Sculptor',
    experience: '18 Years of Craft',
    languages: 'English · Tiếng Việt',
    vibe: 'Calm, meticulous & warm',
    bio: 'Known across Middle River for feather-thin sculpted acrylics, whisper-clean French tips, and sets that stay flawless for four full weeks.',
    specialties: ['MMA-Free Acrylic', 'Micro-French', 'Bridal Sets', 'Natural Rehab'],
    portrait: '/images/tech-linh.jpg',
    featuredTier: 'Master Artisan',
  },
  {
    id: 'mai',
    name: 'Mai',
    role: 'Structured Gel & BIAB Lead',
    experience: '9 Years of Craft',
    languages: 'English · Tiếng Việt',
    vibe: 'Detail-obsessed & gentle',
    bio: 'Specializes in waterless dry cuticle prep, self-leveling BIAB natural nail overlays, and effortless quiet-luxury glazed neutrals.',
    specialties: ['BIAB / Builder Gel', 'Russian Dry Mani', 'Glazed Chrome', 'Nail Health'],
    portrait: '/images/tech-mai.jpg',
    featuredTier: 'Senior Specialist',
  },
  {
    id: 'chloe',
    name: 'Chloe',
    role: 'Editorial & 3D Nail Artist',
    experience: '6 Years of Craft',
    languages: 'English · Tiếng Việt',
    vibe: 'Creative, trendy & collaborative',
    bio: 'Our go-to artist for Aprés Gel-X extensions, velvet cat-eye finishes, tortoiseshell aura sets, and fine-line 3D Japanese art gels.',
    specialties: ['Aprés Gel-X', 'Velvet Cat-Eye', '3D & Hand-Painted Art', 'Aura & Swirls'],
    portrait: '/images/tech-chloe.jpg',
    featuredTier: 'Lead Art Director',
  },
  {
    id: 'hannah',
    name: 'Hannah',
    role: 'Botanical Spa & Pedicure Lead',
    experience: '12 Years of Craft',
    languages: 'English · Tiếng Việt',
    vibe: 'Unhurried, restorative & soothing',
    bio: 'Crafts our signature eucalyptus-ginger herbal pedicure rituals, hot-stone reflexology massages, and gentle dip-powder overlays.',
    specialties: ['Herbal Spa Pedicures', 'Hot Stone Reflexology', 'Pour-Over Dip', 'Sensitive Care'],
    portrait: '/images/tech-hannah.jpg',
    featuredTier: 'Spa Lead',
  },
];

export const INITIAL_LOOKBOOK: LookbookItem[] = [
  {
    id: 'look-glazed-oat',
    title: 'Glazed Oat-Milk Almond',
    image: '/images/look-glazed-almond.jpg',
    vibe: 'Chrome & Cat-Eye',
    shape: 'Almond',
    length: 'Medium',
    baseServiceId: 'gel-x',
    baseServiceName: 'Aprés Gel-X Full Set',
    artTier: 1,
    estPriceMin: 72,
    estPriceMax: 80,
    estMinutes: 80,
    artistId: 'mai',
    artistName: 'Mai',
    finish: 'chrome',
    polishHex: '#EFE6DC',
    notes: 'Sheer oat-milk builder base buffed with ultra-fine pearl chrome glaze for sunlit shimmer.',
  },
  {
    id: 'look-micro-french',
    title: 'Champagne Micro-French',
    image: '/images/look-micro-french.jpg',
    vibe: 'French',
    shape: 'Squoval',
    length: 'Short',
    baseServiceId: 'biab-mani',
    baseServiceName: 'Structured BIAB / Builder Gel',
    artTier: 1,
    estPriceMin: 64,
    estPriceMax: 70,
    estMinutes: 75,
    artistId: 'linh',
    artistName: 'Linh',
    finish: 'glossy',
    polishHex: '#EADAD3',
    notes: 'Razor-thin warm ivory French micro-tips over a natural-nail strengthening rose-nude BIAB overlay.',
  },
  {
    id: 'look-velvet-cateye',
    title: 'Rosewood Velvet Cat-Eye',
    image: '/images/look-cat-eye-velvet.jpg',
    vibe: 'Chrome & Cat-Eye',
    shape: 'Almond',
    length: 'Medium',
    baseServiceId: 'gel-x',
    baseServiceName: 'Aprés Gel-X Full Set',
    artTier: 1,
    estPriceMin: 74,
    estPriceMax: 82,
    estMinutes: 80,
    artistId: 'chloe',
    artistName: 'Chloe',
    finish: 'cateye',
    polishHex: '#B67B7D',
    notes: 'Magnetic velvet shimmer pulled to the center so every hand movement catches soft satin light.',
  },
  {
    id: 'look-tortoise-aura',
    title: 'Amber Tortoiseshell & Mocha Aura',
    image: '/images/look-tortoise-aura.jpg',
    vibe: 'Minimalist',
    shape: 'Coffin',
    length: 'Medium',
    baseServiceId: 'gel-x',
    baseServiceName: 'Aprés Gel-X Full Set',
    artTier: 2,
    estPriceMin: 86,
    estPriceMax: 94,
    estMinutes: 90,
    artistId: 'chloe',
    artistName: 'Chloe',
    finish: 'jelly',
    polishHex: '#A66D49',
    notes: 'Layered translucent syrup-gel tortoiseshell accents paired with soft airbrushed blush-mocha aura.',
  },
  {
    id: 'look-botanical-3d',
    title: '3D Botanical Dewdrop',
    image: '/images/look-botanical-3d.jpg',
    vibe: 'Floral & 3D',
    shape: 'Almond',
    length: 'Medium',
    baseServiceId: 'biab-mani',
    baseServiceName: 'Structured BIAB / Builder Gel',
    artTier: 3,
    estPriceMin: 92,
    estPriceMax: 100,
    estMinutes: 105,
    artistId: 'chloe',
    artistName: 'Chloe',
    finish: 'glossy',
    polishHex: '#EAE2D7',
    notes: 'Hand-painted cream & sage florals finished with clear sculpted 3D water droplets and subtle gold leaf.',
  },
  {
    id: 'look-bridal-pearl',
    title: 'Bridal Couture Micro-Pearl',
    image: '/images/look-bridal-pearl.jpg',
    vibe: 'Bridal',
    shape: 'Almond',
    length: 'Medium',
    baseServiceId: 'russian-mani',
    baseServiceName: 'Russian / Dry E-File Manicure',
    artTier: 4,
    estPriceMin: 120,
    estPriceMax: 132,
    estMinutes: 125,
    artistId: 'linh',
    artistName: 'Linh',
    finish: 'glossy',
    polishHex: '#F3ECE5',
    notes: 'Milk-bath structured base adorned with delicate micro-pearls and whisper-fine isolated champagne chrome.',
  },
  {
    id: 'look-cherry-square',
    title: 'Espresso Cherry Short Square',
    image: '/images/look-cherry-square.jpg',
    vibe: 'Minimalist',
    shape: 'Square',
    length: 'Short',
    baseServiceId: 'gel-mani',
    baseServiceName: 'Signature Gel Manicure',
    artTier: 1,
    estPriceMin: 40,
    estPriceMax: 48,
    estMinutes: 45,
    artistId: 'mai',
    artistName: 'Mai',
    finish: 'glossy',
    polishHex: '#63222A',
    notes: 'High-fashion deep cherry-espresso gloss over immaculately groomed short square natural nails.',
  },
  {
    id: 'look-matcha-swirls',
    title: 'Matcha & Cream Organic Swirls',
    image: '/images/look-matcha-swirls.jpg',
    vibe: 'Floral & 3D',
    shape: 'Oval',
    length: 'Medium',
    baseServiceId: 'biab-mani',
    baseServiceName: 'Structured BIAB / Builder Gel',
    artTier: 2,
    estPriceMin: 76,
    estPriceMax: 84,
    estMinutes: 85,
    artistId: 'hannah',
    artistName: 'Hannah',
    finish: 'glossy',
    polishHex: '#8FA38A',
    notes: 'Negative-space botanical sage and butter-cream ribbons painted over a sheer healthy BIAB base.',
  },
];

export const BILINGUAL_REMOVALS = [
  { id: 'none', en: 'Bare Nails (No Removal)', vi: 'Móng trần (không cần tháo)', price: 0, minutes: 0 },
  { id: 'inhouse-gel', en: 'Polishes Gel Soak-Off', vi: 'Tháo sơn gel làm tại tiệm', price: 0, minutes: 10 },
  { id: 'foreign-gel', en: 'Other Salon Gel Removal', vi: 'Tháo sơn gel từ tiệm khác', price: 15, minutes: 15 },
  { id: 'dip-acrylic', en: 'Dip / Acrylic / Gel-X Removal', vi: 'Tháo bột nhúng / Acrylic / Gel-X', price: 15, minutes: 20 },
] as const;

export const BILINGUAL_SHAPES = [
  { id: 'Round', en: 'Round', vi: 'Tròn (Round)', fee: 0, tip: 'Low-maintenance & gentle for short natural nails' },
  { id: 'Squoval', en: 'Squoval', vi: 'Vuông bo góc (Squoval)', fee: 0, tip: 'Best for typing all day & everyday durability' },
  { id: 'Square', en: 'Square', vi: 'Vuông sắc cạnh (Square)', fee: 0, tip: 'Crisp, modern editorial silhouette' },
  { id: 'Oval', en: 'Oval', vi: 'Bầu dục mềm (Oval)', fee: 0, tip: 'Elongates fingers effortlessly' },
  { id: 'Almond', en: 'Almond', vi: 'Hạnh nhân / Nhọn thuôn (Almond)', fee: 5, tip: 'Our #1 most requested flattering shape' },
  { id: 'Coffin', en: 'Coffin', vi: 'Đầu bằng cạnh xiên (Coffin)', fee: 5, tip: 'Statement canvas for chrome, French & aura' },
  { id: 'Stiletto', en: 'Stiletto', vi: 'Nhọn sắc (Stiletto)', fee: 8, tip: 'Bold high-fashion editorial point' },
] as const;

export const BILINGUAL_LENGTHS = [
  { id: 'Short', en: 'Short', vi: 'Ngắn (Short)', fee: 0, scale: 0.72 },
  { id: 'Medium', en: 'Medium', vi: 'Trung bình (Medium)', fee: 0, scale: 0.94 },
  { id: 'Long', en: 'Long', vi: 'Dài (Long)', fee: 8, scale: 1.16 },
  { id: 'XL', en: 'XL', vi: 'Rất dài (XL)', fee: 15, scale: 1.35 },
] as const;

export const BILINGUAL_FINISHES = [
  { id: 'glossy', en: 'Mirror Gloss', vi: 'Sơn bóng gương (Glossy)' },
  { id: 'matte', en: 'Velvet Matte', vi: 'Sơn lì mịn (Matte)' },
  { id: 'jelly', en: 'Sheer Jelly', vi: 'Sơn thạch trong suốt (Sheer Jelly)' },
  { id: 'cateye', en: 'Velvet Cat-Eye', vi: 'Sơn mắt mèo nhung (Cat-Eye)' },
  { id: 'chrome', en: 'Glazed Chrome', vi: 'Tráng gương ngọc trai (Chrome)' },
] as const;

export const BILINGUAL_CARE_NOTES = [
  { id: 'sensitive', en: 'Sensitive cuticles — gentle please', vi: 'Da tay nhạy cảm — cắt da & dũa thật nhẹ tay' },
  { id: 'thin', en: 'Thin / recovering natural nails', vi: 'Móng thật mỏng yếu — làm nhẹ giữ móng khỏe' },
  { id: 'keep-length', en: 'Keep natural length (no trimming)', vi: 'Giữ nguyên độ dài móng thật (không cắt ngắn)' },
  { id: 'hand-file', en: 'Prefer minimal e-file / hand file', vi: 'Ưu tiên dũa tay, hạn chế máy mài' },
] as const;

export const BILINGUAL_VIBES = [
  { id: 'quiet', en: 'Quiet & relaxing appointment', vi: 'Khách muốn thư giãn yên tĩnh' },
  { id: 'chatty', en: 'Happy to chat', vi: 'Khách thoải mái trò chuyện vui vẻ' },
] as const;

export const SKIN_TONES = [
  { id: 'porcelain', name: 'Porcelain', hex: '#F3D8C7', shadow: '#E2BFA9' },
  { id: 'warm-ivory', name: 'Warm Ivory', hex: '#E6BEA3', shadow: '#D1A283' },
  { id: 'golden-tan', name: 'Golden Tan', hex: '#C99570', shadow: '#B07B56' },
  { id: 'rich-caramel', name: 'Caramel', hex: '#9E6846', shadow: '#825133' },
  { id: 'deep-espresso', name: 'Deep Espresso', hex: '#6A412C', shadow: '#512F1E' },
] as const;

export const POLISH_COLORS = [
  { id: 'oat', name: 'Oat Milk', hex: '#EFE6DC' },
  { id: 'rose-sheer', name: 'Ballet Veil', hex: '#E6C6C1' },
  { id: 'champagne', name: 'Champagne Silk', hex: '#D8BC98' },
  { id: 'rosewood', name: 'Rosewood', hex: '#B47477' },
  { id: 'matcha', name: 'Matcha Cream', hex: '#92A58C' },
  { id: 'mocha', name: 'Toasted Mocha', hex: '#8A6352' },
  { id: 'cherry', name: 'Cherry Espresso', hex: '#68212A' },
  { id: 'noir', name: 'Ink Noir', hex: '#26201E' },
] as const;

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Lauren M.',
    neighborhood: 'Greenleigh, Middle River',
    date: '2 weeks ago',
    serviceTag: 'Structured BIAB',
    artistName: 'Mai',
    rating: 5,
    quote:
      'Finally a serene, spotless studio right in Greenleigh without driving into downtown Baltimore. Mai took her time with my BIAB overlay—three weeks later zero lifting and my natural nails have never been healthier.',
  },
  {
    id: 'r2',
    author: 'Danielle K.',
    neighborhood: 'White Marsh',
    date: '1 month ago',
    serviceTag: 'Aprés Gel-X + Cat-Eye',
    artistName: 'Chloe',
    rating: 5,
    quote:
      'Used the Nail Brief card on my phone before sitting down and it was seamless—no guessing on shape or price. Chloe nailed the rosewood velvet cat-eye in just over an hour and the autoclave pouches opened fresh in front of me.',
  },
  {
    id: 'r3',
    author: 'Tasha & Brianna R.',
    neighborhood: 'Nottingham',
    date: '3 weeks ago',
    serviceTag: 'Bridal Party Pedicures',
    artistName: 'Hannah & Linh',
    rating: 5,
    quote:
      'Booked six synchronized herbal pedicures and gel sets for my sister’s bridal morning. Every single station was spotless, we had warm eucalyptus towels and tea, and parking right outside Suite 105 was effortless.',
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'Do you accept walk-ins, or do I need an appointment?',
    a: 'Walk-ins are warmly welcomed daily for classic manicures, gel polish, and spa pedicures as chair space allows. For Structured BIAB, Aprés Gel-X, Russian manicures, custom Tier 2–4 nail art, or groups of 3+, we recommend booking online so we reserve full unhurried time with your preferred artist.',
  },
  {
    q: 'How do you sterilize tools and pedicure basins?',
    a: 'Every stainless-steel implement goes through our 3-step Clean Standard: enzymatic ultrasonic wash, hospital-grade steam autoclave sterilization, and individual sealed pouches with color-change indicator strips opened fresh in front of you. All files, buffers, and pedicure tub liners are 100% single-use, and dip powder is applied strictly via pour-over—never communal jars.',
  },
  {
    q: 'Are there surprise fees for removal, length, or nail art?',
    a: 'Never. In-house gel removal is complimentary with a returning Polishes gel manicure; foreign gel, dip, or acrylic removal is a flat $15. Shape/length upgrades and our 4 visual nail art tiers are clearly priced right in our Menu and interactive Nail Studio Estimator—and your artist always confirms the exact total before starting.',
  },
  {
    q: 'Where do I park at your Greenleigh / Middle River location?',
    a: 'We are at 750 Concourse Cir, Suite 105 inside Greenleigh at Crossroads (right off White Marsh Blvd / MD-43, beside The UPS Store) with abundant free surface parking directly in front of our entrance.',
  },
  {
    q: 'What is the difference between BIAB, Gel-X, Dip, and Acrylic?',
    a: 'BIAB (Builder Gel) strengthens your own natural nails with a thin flexible overlay; Aprés Gel-X adds lightweight soak-off soft-gel length; Pour-Over Dip gives UV-free rigid strength; and MMA-Free Sculpted Acrylic offers classic 4-week custom durability. Use our interactive Nail Studio Estimator above to compare time and pricing side by side.',
  },
];
