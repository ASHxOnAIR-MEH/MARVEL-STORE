"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  BRAND_TABS,
  CATALOGUE_ITEMS,
  type BrandCategory,
  type CatalogueItem,
  type DeviceCondition,
} from "@/data/catalogue";
import {
  buildWhatsAppInquiryUrl,
  getInstagramDmUrl,
  hasConfiguredWhatsApp,
} from "@/data/store";

export interface BagItem {
  uid: string;
  productId: string;
  name: string;
  brand: BrandCategory;
  condition: DeviceCondition;
  storage: string;
  color: string;
  price: number;
  image: string;
  quantity: number;
}

export type EmiTenure = 3 | 6 | 9 | 12;

interface StoreContextValue {
  bagItems: BagItem[];
  bagCount: number;
  bagSubtotal: number;
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  addToBag: (item: Omit<BagItem, "uid" | "quantity">) => void;
  updateBagQty: (uid: string, delta: number) => void;
  removeBagItem: (uid: string) => void;
  clearBag: () => void;

  brandFilter: "All" | BrandCategory;
  setBrandFilter: (brand: "All" | BrandCategory) => void;
  conditionFilter: "All" | DeviceCondition;
  setConditionFilter: (cond: "All" | DeviceCondition) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  navigateToCatalogue: (opts?: {
    brand?: "All" | BrandCategory;
    condition?: "All" | DeviceCondition;
    query?: string;
  }) => void;

  quickViewProduct: CatalogueItem | null;
  setQuickViewProduct: (item: CatalogueItem | null) => void;
  openQuickViewById: (productId: string) => void;

  emiProductId: string;
  setEmiProductId: (id: string) => void;
  tradeInCredit: number;
  setTradeInCredit: (val: number) => void;
  emiMonths: EmiTenure;
  setEmiMonths: (months: EmiTenure) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
  triggerStoreInquiry: (message: string) => Promise<void>;
  copyToClipboard: (text: string, feedback?: string) => Promise<boolean>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BAG_STORAGE_KEY = "marvel-store-inquiry-bag-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagHydrated, setBagHydrated] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [brandFilter, setBrandFilter] = useState<"All" | BrandCategory>("All");
  const [conditionFilter, setConditionFilter] = useState<
    "All" | DeviceCondition
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [quickViewProduct, setQuickViewProduct] =
    useState<CatalogueItem | null>(null);

  const [emiProductId, setEmiProductId] = useState<string>(
    CATALOGUE_ITEMS[0]?.id ?? "iphone-16-pro"
  );
  const [tradeInCredit, setTradeInCredit] = useState<number>(20000);
  const [emiMonths, setEmiMonths] = useState<EmiTenure>(6);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setBagItems(parsed);
        }
      }
    } catch {
      // Ignore storage read issues
    } finally {
      setBagHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!bagHydrated) return;
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems, bagHydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const copyToClipboard = useCallback(
    async (text: string, feedback?: string): Promise<boolean> => {
      try {
        await navigator.clipboard.writeText(text);
        if (feedback) showToast(feedback);
        return true;
      } catch {
        try {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          const ok = document.execCommand("copy");
          document.body.removeChild(textarea);
          if (ok && feedback) showToast(feedback);
          return ok;
        } catch {
          return false;
        }
      }
    },
    [showToast]
  );

  const triggerStoreInquiry = useCallback(
    async (message: string) => {
      const copied = await copyToClipboard(message);
      const waUrl = buildWhatsAppInquiryUrl(message);

      if (hasConfiguredWhatsApp() && waUrl) {
        showToast("Opening WhatsApp with your MARVEL store inquiry…");
        window.open(waUrl, "_blank", "noopener,noreferrer");
        return;
      }

      showToast(
        copied
          ? "Inquiry copied! Paste & send via Instagram DM @_marvel_store__."
          : "Opening Instagram @_marvel_store__ for your inquiry…"
      );
      window.open(getInstagramDmUrl(), "_blank", "noopener,noreferrer");
    },
    [copyToClipboard, showToast]
  );

  const addToBag = useCallback(
    (item: Omit<BagItem, "uid" | "quantity">) => {
      const uid = `${item.productId}__${item.storage}__${item.color}`;
      setBagItems((prev) => {
        const existing = prev.find((entry) => entry.uid === uid);
        if (existing) {
          return prev.map((entry) =>
            entry.uid === uid
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [...prev, { ...item, uid, quantity: 1 }];
      });
      showToast(`Added ${item.name} (${item.storage}) to Inquiry Bag`);
    },
    [showToast]
  );

  const updateBagQty = useCallback((uid: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.uid === uid
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeBagItem = useCallback((uid: string) => {
    setBagItems((prev) => prev.filter((entry) => entry.uid !== uid));
  }, []);

  const clearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const navigateToCatalogue = useCallback(
    (opts?: {
      brand?: "All" | BrandCategory;
      condition?: "All" | DeviceCondition;
      query?: string;
    }) => {
      if (opts?.brand && BRAND_TABS.includes(opts.brand)) {
        setBrandFilter(opts.brand);
      }
      if (opts?.condition) {
        setConditionFilter(opts.condition);
      }
      if (typeof opts?.query === "string") {
        setSearchQuery(opts.query);
      }
      setIsSearchOpen(false);
      const target = document.getElementById("catalogue");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  const openQuickViewById = useCallback((productId: string) => {
    const match = CATALOGUE_ITEMS.find((p) => p.id === productId);
    if (match) {
      setQuickViewProduct(match);
    }
  }, []);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const bagSubtotal = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [bagItems]
  );

  const value: StoreContextValue = {
    bagItems,
    bagCount,
    bagSubtotal,
    isBagOpen,
    setIsBagOpen,
    addToBag,
    updateBagQty,
    removeBagItem,
    clearBag,

    brandFilter,
    setBrandFilter,
    conditionFilter,
    setConditionFilter,
    searchQuery,
    setSearchQuery,
    isSearchOpen,
    setIsSearchOpen,
    navigateToCatalogue,

    quickViewProduct,
    setQuickViewProduct,
    openQuickViewById,

    emiProductId,
    setEmiProductId,
    tradeInCredit,
    setTradeInCredit,
    emiMonths,
    setEmiMonths,

    toastMessage,
    showToast,
    triggerStoreInquiry,
    copyToClipboard,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 px-4 w-full max-w-md pointer-events-none"
        >
          <div className="mx-auto w-fit max-w-full rounded-full bg-[#1D1D1F]/95 px-5 py-2.5 text-center text-[13px] font-normal text-[#F5F5F7] backdrop-blur-md border border-white/10">
            {toastMessage}
          </div>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
