export interface ReelItem {
  id: string;
  title: string;
  caption: string;
  /** Public Instagram post/reel URL (e.g. https://www.instagram.com/reel/CODE/) */
  instagramUrl: string;
  /** Extracted shortcode used for https://www.instagram.com/reel/{CODE}/embed/ */
  reelCode?: string;
  coverImage: string;
  durationLabel: string;
  publishedLabel: string;
  categoryTag: string;
  linkedProductId?: string;
  linkedProductName?: string;
  isStaffAdded?: boolean;
}

export const REELS_STORAGE_KEY = "marvel-store-custom-reels-v1";

/**
 * Extracts the Instagram Reel or Post shortcode from a public Instagram URL.
 * Supports /reel/{CODE}/, /reels/{CODE}/, and /p/{CODE}/ formats.
 */
export function extractInstagramReelCode(rawUrl: string): string | null {
  try {
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const url = new URL(withProtocol);
    if (!/(^|\.)instagram\.com$/i.test(url.hostname)) {
      return null;
    }
    const match = url.pathname.match(/\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/i);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export function buildInstagramEmbedUrl(reelCode: string): string {
  return `https://www.instagram.com/reel/${encodeURIComponent(reelCode)}/embed/`;
}

export function normalizeInstagramReelUrl(rawUrl: string): string {
  const code = extractInstagramReelCode(rawUrl);
  if (code) {
    return `https://www.instagram.com/reel/${code}/`;
  }
  return rawUrl.trim();
}

export const DEFAULT_REELS: ReelItem[] = [
  {
    id: "reel-titanium-unboxing",
    title: "iPhone 16 Pro Titanium Unboxing",
    caption:
      "First look at Natural & Black Titanium Indian retail stock arriving at MARVEL store Kochi with instant No Cost EMI.",
    instagramUrl: "https://www.instagram.com/_marvel_store__",
    coverImage: "/images/hero-flagship-dark.jpg",
    durationLabel: "0:38",
    publishedLabel: "Showcase · @_marvel_store__",
    categoryTag: "Unboxing",
    linkedProductId: "iphone-16-pro-max",
    linkedProductName: "iPhone 16 Pro Max",
  },
  {
    id: "reel-32-point-check",
    title: "Inside Our 32-Point Certification",
    caption:
      "How every pre-owned iPhone passes Face ID, True Tone, waterproof seal, and battery cycle checks before hitting our shelf.",
    instagramUrl: "https://www.instagram.com/_marvel_store__",
    coverImage: "/images/card-preowned-certified.jpg",
    durationLabel: "0:49",
    publishedLabel: "Showcase · @_marvel_store__",
    categoryTag: "32-Point Check",
    linkedProductId: "iphone-15-pro-cpo",
    linkedProductName: "iPhone 15 Pro (Certified)",
  },
  {
    id: "reel-s25-ultra-zoom",
    title: "Galaxy S25 Ultra 200MP Kochi Test",
    caption:
      "Testing Titanium Black S25 Ultra low-light portrait & S Pen studio workflow right outside our showroom.",
    instagramUrl: "https://www.instagram.com/_marvel_store__",
    coverImage: "/images/card-android-ultra.jpg",
    durationLabel: "0:42",
    publishedLabel: "Showcase · @_marvel_store__",
    categoryTag: "Camera Test",
    linkedProductId: "samsung-s25-ultra",
    linkedProductName: "Galaxy S25 Ultra",
  },
  {
    id: "reel-trade-in-upgrade",
    title: "5-Minute Instant Phone Exchange",
    caption:
      "Bring your existing phone, get instant diagnostic valuation up to ₹55,000, and walk out with migrated data in minutes.",
    instagramUrl: "https://www.instagram.com/_marvel_store__",
    coverImage: "/images/hero-lineup-light.jpg",
    durationLabel: "0:34",
    publishedLabel: "Showcase · @_marvel_store__",
    categoryTag: "Trade-In",
    linkedProductId: "iphone-16-pro",
    linkedProductName: "iPhone 16 Pro",
  },
  {
    id: "reel-pixel-9-pro",
    title: "Pixel 9 Pro Porcelain Studio Drop",
    caption:
      "Hands-on with Google Tensor G4, 5x telephoto optics, and clean Gemini experience — official Indian stock ready.",
    instagramUrl: "https://www.instagram.com/_marvel_store__",
    coverImage: "/images/card-pixel-pro.jpg",
    durationLabel: "0:31",
    publishedLabel: "Showcase · @_marvel_store__",
    categoryTag: "Flagship",
    linkedProductId: "pixel-9-pro",
    linkedProductName: "Pixel 9 Pro",
  },
  {
    id: "reel-accessories-pairing",
    title: "Genuine Audio & Watch Pairings",
    caption:
      "Serial-verified ANC wireless earbuds and Series 10 watches paired right at the pickup counter.",
    instagramUrl: "https://www.instagram.com/_marvel_store__",
    coverImage: "/images/card-accessories.jpg",
    durationLabel: "0:29",
    publishedLabel: "Showcase · @_marvel_store__",
    categoryTag: "Accessories",
    linkedProductId: "pro-anc-earbuds",
    linkedProductName: "AirPods Pro 2 (USB-C)",
  },
];
