export type BrandCategory =
  | "iPhone"
  | "Samsung"
  | "OnePlus"
  | "Pixel"
  | "Accessories";

export type DeviceCondition = "Brand New" | "Certified Pre-Owned";

export interface ColorSwatch {
  name: string;
  hex: string;
  borderHex?: string;
}

export interface StorageVariant {
  capacity: string;
  price: number;
  mrp?: number;
  inStock: boolean;
}

export interface DeviceSpecs {
  display: string;
  chip: string;
  camera: string;
  battery: string;
  inBox: string;
}

export interface CatalogueItem {
  id: string;
  slug: string;
  name: string;
  brand: BrandCategory;
  condition: DeviceCondition;
  tagline: string;
  description: string;
  warranty: string;
  badge?: string;
  certificationNote?: string;
  batteryHealth?: string;
  image: string;
  colors: ColorSwatch[];
  storageOptions: StorageVariant[];
  specs: DeviceSpecs;
  highlights: string[];
  featured: boolean;
}

export const BRAND_TABS: readonly ("All" | BrandCategory)[] = [
  "All",
  "iPhone",
  "Samsung",
  "OnePlus",
  "Pixel",
  "Accessories",
] as const;

export const CONDITION_TABS: readonly ("All" | DeviceCondition)[] = [
  "All",
  "Brand New",
  "Certified Pre-Owned",
] as const;

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  {
    id: "iphone-16-pro",
    slug: "iphone-16-pro",
    name: "iPhone 16 Pro",
    brand: "iPhone",
    condition: "Brand New",
    tagline: "Grade 5 titanium. Built for Apple Intelligence.",
    description:
      "Indian retail sealed unit with GST billing, Camera Control, 4K 120 fps Dolby Vision video, and instant No Cost EMI at MARVEL store.",
    warranty: "1-Year Apple India Official Warranty",
    badge: "New Arrival",
    image: "/images/card-iphone-pro-light.jpg",
    colors: [
      { name: "Natural Titanium", hex: "#B9B4AA" },
      { name: "Desert Titanium", hex: "#C8B19D" },
      { name: "White Titanium", hex: "#F2F1EC", borderHex: "#D2D2D7" },
      { name: "Black Titanium", hex: "#2A2A2C" },
    ],
    storageOptions: [
      { capacity: "128GB", price: 119900, inStock: true },
      { capacity: "256GB", price: 129900, inStock: true },
      { capacity: "512GB", price: 149900, inStock: true },
      { capacity: "1TB", price: 169900, inStock: true },
    ],
    specs: {
      display: '6.3" Super Retina XDR ProMotion (120Hz)',
      chip: "A18 Pro · 6-core GPU",
      camera: "48MP Fusion + 48MP Ultra Wide + 5x Telephoto",
      battery: "Up to 27 hrs video playback · USB-C & MagSafe",
      inBox: "iPhone 16 Pro, USB-C Woven Charge Cable",
    },
    highlights: [
      "Zero-cost 6-month EMI across major Indian cards",
      "Instant trade-in credit up to ₹55,000 in showroom",
      "Official GST invoice & sealed Indian retail stock",
    ],
    featured: true,
  },
  {
    id: "iphone-16-pro-max",
    slug: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    brand: "iPhone",
    condition: "Brand New",
    tagline: "The largest Pro display and longest battery life ever.",
    description:
      "Expansive 6.9-inch Super Retina XDR display wrapped in aerospace-grade titanium, stocked across all Pro storage tiers in Kerala.",
    warranty: "1-Year Apple India Official Warranty",
    badge: "Flagship",
    image: "/images/hero-flagship-dark.jpg",
    colors: [
      { name: "Black Titanium", hex: "#2A2A2C" },
      { name: "Natural Titanium", hex: "#B9B4AA" },
      { name: "Desert Titanium", hex: "#C8B19D" },
    ],
    storageOptions: [
      { capacity: "256GB", price: 144900, inStock: true },
      { capacity: "512GB", price: 164900, inStock: true },
      { capacity: "1TB", price: 184900, inStock: true },
    ],
    specs: {
      display: '6.9" Super Retina XDR ProMotion (120Hz)',
      chip: "A18 Pro · Hardware Ray Tracing",
      camera: "48MP Fusion + 5x Tetraprism Telephoto",
      battery: "Up to 33 hrs video playback · 25W MagSafe",
      inBox: "iPhone 16 Pro Max, USB-C Woven Charge Cable",
    },
    highlights: [
      "Same-day data migration from your old device",
      "No Cost EMI starting at ₹24,150/month",
      "Complimentary tempered glass installation at pickup",
    ],
    featured: true,
  },
  {
    id: "samsung-s25-ultra",
    slug: "samsung-galaxy-s25-ultra",
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    condition: "Brand New",
    tagline: "Titanium frame. Integrated S Pen. 200MP clarity.",
    description:
      "Flagship Snapdragon 8 Elite performance paired with anti-reflective Gorilla Armor 2 glass and Galaxy AI tools.",
    warranty: "1-Year Samsung India Official Warranty",
    badge: "Flagship",
    image: "/images/card-android-ultra.jpg",
    colors: [
      { name: "Titanium Black", hex: "#2B2C30" },
      { name: "Titanium Gray", hex: "#9E9EA2" },
      { name: "Titanium Silverblue", hex: "#BAC5D1" },
    ],
    storageOptions: [
      { capacity: "256GB", price: 129999, inStock: true },
      { capacity: "512GB", price: 141999, inStock: true },
      { capacity: "1TB", price: 165999, inStock: true },
    ],
    specs: {
      display: '6.9" Dynamic AMOLED 2X QHD+ (1–120Hz)',
      chip: "Snapdragon 8 Elite for Galaxy",
      camera: "200MP Wide + 50MP Ultra Wide + 5x & 3x Telephoto",
      battery: "5000 mAh · 45W Fast Charging",
      inBox: "Galaxy S25 Ultra, Embedded S Pen, USB-C Cable",
    },
    highlights: [
      "Built-in S Pen with zero-latency note taking",
      "Instant exchange bonus on existing Android or iOS phones",
      "Official Samsung India GST invoice",
    ],
    featured: true,
  },
  {
    id: "iphone-15-pro-cpo",
    slug: "iphone-15-pro-certified",
    name: "iPhone 15 Pro",
    brand: "iPhone",
    condition: "Certified Pre-Owned",
    tagline: "32-point certified. Pristine Grade-A+ titanium.",
    description:
      "Verified single-owner device passing MARVEL store's 32-point hardware, Face ID, True Tone, and battery diagnostic benchmark.",
    warranty: "6-Month MARVEL Store Warranty + 7-Day Check Window",
    badge: "32-Point Certified",
    certificationNote:
      "Original display, non-refurbished sealed internals, verified clean IMEI & billing.",
    batteryHealth: "97%–100% Battery Health",
    image: "/images/card-preowned-certified.jpg",
    colors: [
      { name: "Natural Titanium", hex: "#B9B4AA" },
      { name: "Blue Titanium", hex: "#3B4759" },
      { name: "Black Titanium", hex: "#242426" },
    ],
    storageOptions: [
      { capacity: "128GB", price: 78900, mrp: 119900, inStock: true },
      { capacity: "256GB", price: 84900, mrp: 129900, inStock: true },
      { capacity: "512GB", price: 94900, mrp: 149900, inStock: true },
    ],
    specs: {
      display: '6.1" Super Retina XDR ProMotion (120Hz)',
      chip: "A17 Pro · USB 3 (10Gb/s)",
      camera: "48MP Main + 3x Telephoto + LiDAR",
      battery: "97%+ Verified Health · USB-C",
      inBox: "Certified Device, Original Box (Subject to unit), USB-C Cable",
    },
    highlights: [
      "Full 32-point diagnostic sheet shared before checkout",
      "Zero repair history & original water-resistance seal",
      "No Cost EMI & instant exchange supported",
    ],
    featured: true,
  },
  {
    id: "oneplus-13",
    slug: "oneplus-13",
    name: "OnePlus 13",
    brand: "OnePlus",
    condition: "Brand New",
    tagline: "Hasselblad fifth-generation optics. 6000mAh endurance.",
    description:
      "Ultra-smooth 2K 120Hz ProXDR display, IP68/IP69 protection, and 100W SuperVOOC charging included inside the Indian retail box.",
    warranty: "1-Year OnePlus India Official Warranty",
    badge: "Best Value",
    image: "/images/card-oneplus-flagship.jpg",
    colors: [
      { name: "Midnight Ocean", hex: "#283546" },
      { name: "Black Eclipse", hex: "#1F2022" },
      { name: "Arctic Dawn", hex: "#EBECEE", borderHex: "#D2D2D7" },
    ],
    storageOptions: [
      { capacity: "256GB", price: 69999, inStock: true },
      { capacity: "512GB", price: 76999, inStock: true },
    ],
    specs: {
      display: '6.82" 2K LTPO 4.1 AMOLED (120Hz)',
      chip: "Snapdragon 8 Elite",
      camera: "Triple 50MP Hasselblad Camera System",
      battery: "6000 mAh Silicon-Carbon · 100W Adapter Included",
      inBox: "OnePlus 13, 100W SuperVOOC Charger, Cable, Case",
    },
    highlights: [
      "100W fast charger & protective case included in box",
      "No Cost EMI from ₹11,667/month",
      "Showroom demo unit available to test in Kochi",
    ],
    featured: true,
  },
  {
    id: "pixel-9-pro",
    slug: "google-pixel-9-pro",
    name: "Pixel 9 Pro",
    brand: "Pixel",
    condition: "Brand New",
    tagline: "Pro camera system. Pure Android with Gemini.",
    description:
      "Compact 6.3-inch Super Actua OLED display with triple rear pro cameras, 7 years of OS drops, and official Google India warranty.",
    warranty: "1-Year Google India Official Warranty",
    badge: "Pro Camera",
    image: "/images/card-pixel-pro.jpg",
    colors: [
      { name: "Porcelain", hex: "#F4F2EE", borderHex: "#D2D2D7" },
      { name: "Obsidian", hex: "#242527" },
      { name: "Hazel", hex: "#6F746C" },
    ],
    storageOptions: [
      { capacity: "256GB", price: 109999, inStock: true },
      { capacity: "512GB", price: 119999, inStock: true },
    ],
    specs: {
      display: '6.3" Super Actua LTPO OLED (3000 nits peak)',
      chip: "Google Tensor G4 + Titan M2",
      camera: "50MP Octa PD + 48MP 5x Telephoto + 48MP Ultrawide",
      battery: "4700 mAh · Fast Wireless & USB-C",
      inBox: "Pixel 9 Pro, 1m USB-C to USB-C Cable",
    },
    highlights: [
      "7 years of OS, security, and Pixel Feature Drops",
      "Clean stock Android experience with Gemini Live",
      "Available for instant pickup or insured Kerala courier",
    ],
    featured: false,
  },
  {
    id: "samsung-s24-ultra-cpo",
    slug: "samsung-galaxy-s24-ultra-certified",
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    condition: "Certified Pre-Owned",
    tagline: "Flagship titanium Ultra value, 32-point verified.",
    description:
      "Mint-condition Indian unit tested across display uniformity, 100x periscope optics, S Pen Bluetooth air-actions, and fast charge thermals.",
    warranty: "6-Month MARVEL Store Warranty",
    badge: "32-Point Certified",
    certificationNote:
      "No burn-in, zero housing dents, authentic Samsung battery cycle count verified.",
    batteryHealth: "96%+ Battery Health",
    image: "/images/card-android-ultra.jpg",
    colors: [
      { name: "Titanium Gray", hex: "#8B8A85" },
      { name: "Titanium Black", hex: "#28282A" },
    ],
    storageOptions: [
      { capacity: "256GB", price: 79900, mrp: 129999, inStock: true },
      { capacity: "512GB", price: 88900, mrp: 139999, inStock: true },
    ],
    specs: {
      display: '6.8" Dynamic AMOLED 2X Anti-Reflective',
      chip: "Snapdragon 8 Gen 3 for Galaxy",
      camera: "200MP Quad Telephoto System",
      battery: "5000 mAh · S Pen Included",
      inBox: "Certified Device, Original S Pen, USB-C Cable",
    },
    highlights: [
      "Save up to ₹50,000 vs launch MRP with verified warranty",
      "Complete IMEI & showroom bill transfer",
      "No Cost EMI from ₹13,317/month",
    ],
    featured: false,
  },
  {
    id: "iphone-15-cpo",
    slug: "iphone-15-certified",
    name: "iPhone 15",
    brand: "iPhone",
    condition: "Certified Pre-Owned",
    tagline: "Dynamic Island, 48MP Main, and USB-C at smart value.",
    description:
      "Clean matte color-infused glass unit complete with 32-point hardware checklist and verified original Apple battery health.",
    warranty: "6-Month MARVEL Store Warranty",
    badge: "Popular Pick",
    certificationNote:
      "Clean True Tone, Face ID, camera stabilization, and speaker mesh checks passed.",
    batteryHealth: "95%+ Battery Health",
    image: "/images/hero-lineup-light.jpg",
    colors: [
      { name: "Black", hex: "#2E2F31" },
      { name: "Blue", hex: "#D6E2EC", borderHex: "#D2D2D7" },
      { name: "Pink", hex: "#F2D7DC", borderHex: "#D2D2D7" },
    ],
    storageOptions: [
      { capacity: "128GB", price: 52900, mrp: 69900, inStock: true },
      { capacity: "256GB", price: 59900, mrp: 79900, inStock: true },
    ],
    specs: {
      display: '6.1" Super Retina XDR OLED · Dynamic Island',
      chip: "A16 Bionic · 5-core GPU",
      camera: "48MP Main with 2x Optical-Quality Telephoto",
      battery: "95%+ Verified Health · USB-C",
      inBox: "Certified iPhone 15, Original Box & USB-C Cable",
    },
    highlights: [
      "Zero refurbished parts — 100% original factory build",
      "Eligible for 6-month No Cost EMI",
      "Upgrade anytime with MARVEL Buyback Guarantee",
    ],
    featured: false,
  },
  {
    id: "oneplus-12-cpo",
    slug: "oneplus-12-certified",
    name: "OnePlus 12",
    brand: "OnePlus",
    condition: "Certified Pre-Owned",
    tagline: "Snapdragon 8 Gen 3 flagship performance, half the price.",
    description:
      "Showroom-inspected OnePlus 12 with crisp Aqua Touch 2K display, 3x periscope portrait lens, and genuine SuperVOOC charging support.",
    warranty: "6-Month MARVEL Store Warranty",
    badge: "32-Point Certified",
    certificationNote:
      "Verified display integrity, charging IC thermals, and clean Indian invoice.",
    batteryHealth: "96%+ Battery Health",
    image: "/images/card-oneplus-flagship.jpg",
    colors: [
      { name: "Silky Black", hex: "#202124" },
      { name: "Flowy Emerald", hex: "#315E4D" },
    ],
    storageOptions: [
      { capacity: "256GB", price: 44900, mrp: 64999, inStock: true },
      { capacity: "512GB", price: 49900, mrp: 69999, inStock: true },
    ],
    specs: {
      display: '6.82" 2K ProXDR 120Hz Display',
      chip: "Snapdragon 8 Gen 3",
      camera: "50MP Sony LYT-808 + 64MP 3x Periscope",
      battery: "5400 mAh · 100W Fast Charging",
      inBox: "Certified Device, Original Box & SuperVOOC Adapter",
    },
    highlights: [
      "32-point verified hardware & thermal benchmark",
      "Original 100W charger included",
      "No Cost EMI from ₹7,483/month",
    ],
    featured: false,
  },
  {
    id: "pixel-8-pro-cpo",
    slug: "google-pixel-8-pro-certified",
    name: "Pixel 8 Pro",
    brand: "Pixel",
    condition: "Certified Pre-Owned",
    tagline: "Computational photography favorite with pro manual controls.",
    description:
      "Clean Indian variant inspected for telephoto focus calibration, OLED uniformity, and verified Google warranty history.",
    warranty: "6-Month MARVEL Store Warranty",
    badge: "Creator Value",
    certificationNote:
      "Passed 32-point optical, wireless coil, and biometric verification.",
    batteryHealth: "95%+ Battery Health",
    image: "/images/card-pixel-pro.jpg",
    colors: [
      { name: "Porcelain", hex: "#F4F2EE", borderHex: "#D2D2D7" },
      { name: "Obsidian", hex: "#242527" },
    ],
    storageOptions: [
      { capacity: "128GB", price: 54900, mrp: 106999, inStock: true },
      { capacity: "256GB", price: 59900, mrp: 113999, inStock: true },
    ],
    specs: {
      display: '6.7" Super Actua LTPO OLED (1–120Hz)',
      chip: "Google Tensor G3",
      camera: "50MP Main + 48MP 5x Telephoto + 48MP Ultrawide",
      battery: "5050 mAh · Verified Battery Cycle",
      inBox: "Certified Pixel 8 Pro, USB-C Cable",
    },
    highlights: [
      "Pro Controls, Best Take & Magic Editor built in",
      "Clean single-owner Indian unit",
      "Supported for software updates through 2030",
    ],
    featured: false,
  },
  {
    id: "pro-anc-earbuds",
    slug: "pro-anc-wireless-earbuds",
    name: "AirPods Pro 2 (USB-C)",
    brand: "Accessories",
    condition: "Brand New",
    tagline: "Adaptive Active Noise Cancellation and MagSafe USB-C case.",
    description:
      "100% genuine sealed Indian retail stock with verifiable serial number, Personalized Spatial Audio, and precision Find My support.",
    warranty: "1-Year Official Manufacturer Warranty",
    badge: "Genuine Sealed",
    image: "/images/card-accessories.jpg",
    colors: [{ name: "Matte White", hex: "#F7F7F7", borderHex: "#D2D2D7" }],
    storageOptions: [{ capacity: "USB-C MagSafe", price: 24900, inStock: true }],
    specs: {
      display: "LED Charging Indicator & Case Speaker",
      chip: "H2 Headphone Chip",
      camera: "Conversation Awareness & Adaptive Audio",
      battery: "Up to 30 hrs total listening time",
      inBox: "Earbuds, MagSafe Case (USB-C), 4 Ear Tip Sizes, Cable",
    },
    highlights: [
      "Serial number verified in-store before unsealing",
      "Seamless Handoff across iPhone, Mac & iPad",
      "Bundle discount when purchased with any iPhone",
    ],
    featured: true,
  },
  {
    id: "series-smartwatch-kit",
    slug: "aluminum-smartwatch-series-10",
    name: "Watch Series 10 (GPS)",
    brand: "Accessories",
    condition: "Brand New",
    tagline: "Thinnest wide-angle OLED display with fast charging.",
    description:
      "Sleek brushed aluminum smartwatch with depth sensor, ECG, sleep notifications, and genuine sport band — verified official stock.",
    warranty: "1-Year Official Manufacturer Warranty",
    badge: "Wearable",
    image: "/images/card-accessories.jpg",
    colors: [
      { name: "Silver Aluminum", hex: "#D6D8DC" },
      { name: "Jet Black", hex: "#1F2022" },
    ],
    storageOptions: [
      { capacity: "42mm GPS", price: 41900, inStock: true },
      { capacity: "46mm GPS", price: 44900, inStock: true },
    ],
    specs: {
      display: "Wide-angle Always-On Retina OLED (2000 nits)",
      chip: "S10 SiP Dual-Core",
      camera: "ECG, Heart Rate, Water Temp & Depth Gauge",
      battery: "80% charge in 30 minutes · All-day battery",
      inBox: "Aluminum Watch Case, Sport Band, Magnetic Fast Charger",
    },
    highlights: [
      "No Cost EMI starting at ₹6,983/month",
      "Free strap sizing & setup in showroom",
      "100% genuine GST-billed Indian retail stock",
    ],
    featured: false,
  },
];
