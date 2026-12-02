"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { CATALOGUE_ITEMS, type BrandCategory } from "@/data/catalogue";
import { formatINR, STORE_CONFIG } from "@/data/store";
import { useStore } from "@/context/StoreContext";

interface NavLinkItem {
  label: string;
  action: () => void;
}

export function Navbar() {
  const {
    bagCount,
    setIsBagOpen,
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    navigateToCatalogue,
    setQuickViewProduct,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setIsSearchOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setIsSearchOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const goBrand = (brand: "All" | BrandCategory) => {
    setMobileOpen(false);
    navigateToCatalogue({ brand, condition: "All" });
  };

  const navLinks: NavLinkItem[] = [
    {
      label: "Store",
      action: () => goBrand("All"),
    },
    {
      label: "iPhone",
      action: () => goBrand("iPhone"),
    },
    {
      label: "Samsung",
      action: () => goBrand("Samsung"),
    },
    {
      label: "OnePlus",
      action: () => goBrand("OnePlus"),
    },
    {
      label: "Pixel",
      action: () => goBrand("Pixel"),
    },
    {
      label: "Pre-Owned",
      action: () => {
        setMobileOpen(false);
        navigateToCatalogue({ brand: "All", condition: "Certified Pre-Owned" });
      },
    },
    {
      label: "Accessories",
      action: () => goBrand("Accessories"),
    },
    {
      label: "Reels",
      action: () => scrollToSection("reels"),
    },
    {
      label: "EMI & Trade-In",
      action: () => scrollToSection("emi-calculator"),
    },
  ];

  const instantResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATALOGUE_ITEMS.slice(0, 4);
    return CATALOGUE_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.condition.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Main 44px Apple frosted glass navbar */}
      <nav
        aria-label="Primary Navigation"
        className="h-[44px] w-full border-b border-[#D2D2D7]/60 bg-[#FBFBFD]/80 backdrop-blur-[20px] supports-[backdrop-filter]:bg-[#FBFBFD]/75"
      >
        <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between px-4 sm:px-6">
          {/* Left: MARVEL store crisp shield mark + wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMobileOpen(false);
              setIsSearchOpen(false);
            }}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[#1D1D1F] transition-opacity hover:opacity-80"
            aria-label={`${STORE_CONFIG.name} Home`}
          >
            <img
              src="/images/marvel-store-mark-dark.png"
              alt="MARVEL store emblem"
              width={22}
              height={22}
              className="h-[22px] w-[22px] object-contain"
            />
            <span className="font-display text-[14px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
              MARVEL <span className="font-normal">store</span>
            </span>
          </a>

          {/* Center: Single-line navigation links */}
          <ul className="hidden lg:flex items-center gap-6">
            {navLinks.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={item.action}
                  className="whitespace-nowrap text-[12px] font-normal tracking-[-0.01em] text-[#1D1D1F]/80 transition-colors hover:text-[#1D1D1F] cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right: Search, Inquiry Bag badge, Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setMobileOpen(false);
              }}
              aria-label={isSearchOpen ? "Close search" : "Search smartphones"}
              aria-expanded={isSearchOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F]/85 transition-colors hover:text-[#1D1D1F] cursor-pointer"
            >
              {isSearchOpen ? (
                <X className="h-[16px] w-[16px]" strokeWidth={1.5} />
              ) : (
                <Search className="h-[16px] w-[16px]" strokeWidth={1.5} />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsBagOpen(true);
                setMobileOpen(false);
                setIsSearchOpen(false);
              }}
              aria-label={`Open Inquiry Bag (${bagCount} items)`}
              className="relative flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F]/85 transition-colors hover:text-[#1D1D1F] cursor-pointer"
            >
              <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#0071E3] px-1 text-[10px] font-semibold leading-none text-white">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setIsSearchOpen(false);
              }}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
              ) : (
                <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Apple-style frosted Search Flyout */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-b border-[#D2D2D7] bg-[#FAFAFC]/95 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-[720px] px-4 py-6 sm:px-6">
              <div className="flex items-center gap-3 border-b border-[#D2D2D7] pb-3">
                <Search
                  className="h-5 w-5 shrink-0 text-[#6E6E73]"
                  strokeWidth={1.5}
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      navigateToCatalogue({ query: searchQuery });
                    }
                  }}
                  placeholder="Search iPhone 16 Pro, Galaxy S25 Ultra, OnePlus, Pre-Owned…"
                  className="w-full bg-transparent font-display text-[19px] text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-[12px] text-[#0066CC] hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
                    {searchQuery ? "Matching Devices" : "Quick Links"}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalogue({ query: searchQuery })
                    }
                    className="inline-flex items-center gap-1 text-[12px] text-[#0066CC] hover:underline cursor-pointer"
                  >
                    Filter in catalogue <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>

                {instantResults.length === 0 ? (
                  <p className="mt-4 text-[14px] text-[#6E6E73]">
                    No exact match for &ldquo;{searchQuery}&rdquo;. Try searching
                    by brand or condition.
                  </p>
                ) : (
                  <ul className="mt-2 divide-y divide-[#D2D2D7]/50">
                    {instantResults.map((item) => {
                      const basePrice = item.storageOptions[0]?.price ?? 0;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setIsSearchOpen(false);
                              setQuickViewProduct(item);
                            }}
                            className="flex w-full items-center justify-between py-2.5 text-left transition-colors hover:bg-[#F5F5F7] rounded-lg px-2 cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-10 w-10 rounded-lg bg-[#F5F5F7] object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-[14px] font-semibold text-[#1D1D1F]">
                                  {item.name}
                                </p>
                                <p className="truncate text-[12px] text-[#6E6E73]">
                                  {item.brand} · {item.condition}
                                </p>
                              </div>
                            </div>
                            <span className="ml-4 shrink-0 text-[13px] font-medium text-[#1D1D1F]">
                              From {formatINR(basePrice)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100vh - 44px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto bg-white px-6 py-6 lg:hidden border-b border-[#D2D2D7]"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="flex w-full items-center justify-between border-b border-[#D2D2D7]/50 py-3.5 text-left font-display text-[22px] font-semibold tracking-[-0.015em] text-[#1D1D1F] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#86868B]"
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-[#F5F5F7] p-5">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                Kerala Showroom
              </p>
              <p className="mt-1 text-[14px] text-[#1D1D1F]">
                {STORE_CONFIG.addressLine}
              </p>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066CC]"
              >
                Follow {STORE_CONFIG.instagramHandle}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
