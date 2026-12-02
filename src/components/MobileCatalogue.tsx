"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpDown,
  BatteryCharging,
  Check,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  BRAND_TABS,
  CATALOGUE_ITEMS,
  CONDITION_TABS,
  type CatalogueItem,
} from "@/data/catalogue";
import {
  buildSingleDeviceInquiryMessage,
  calculateMonthlyEmi,
  formatINR,
  hasConfiguredWhatsApp,
} from "@/data/store";
import { useStore } from "@/context/StoreContext";

type SortMode = "featured" | "price-asc" | "price-desc";

interface ProductCardProps {
  item: CatalogueItem;
  onQuickView: (
    item: CatalogueItem,
    storageIdx: number,
    colorIdx: number
  ) => void;
}

function ProductCard({ item, onQuickView }: ProductCardProps) {
  const { addToBag } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedStorageIdx, setSelectedStorageIdx] = useState(0);

  const activeColor = item.colors[selectedColorIdx] ?? item.colors[0];
  const activeStorage =
    item.storageOptions[selectedStorageIdx] ?? item.storageOptions[0];
  const monthlyEmi = calculateMonthlyEmi(activeStorage.price, 6);
  const hasSavings =
    activeStorage.mrp && activeStorage.mrp > activeStorage.price;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between rounded-[24px] bg-[#F5F5F7] p-5 sm:p-6 transition-colors hover:bg-[#EFEFF2]"
    >
      <div>
        {/* Condition & Badge Row */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              item.condition === "Certified Pre-Owned"
                ? "bg-[#1D1D1F] text-white"
                : "bg-white text-[#1D1D1F] border border-[#D2D2D7]"
            }`}
          >
            {item.condition === "Certified Pre-Owned" && (
              <ShieldCheck className="h-3 w-3 text-[#2997FF]" strokeWidth={1.5} />
            )}
            {item.condition}
          </span>
          {item.badge && (
            <span className="text-[11px] font-medium text-[#0066CC]">
              {item.badge}
            </span>
          )}
        </div>

        {/* Studio Product Image */}
        <button
          type="button"
          onClick={() => onQuickView(item, selectedStorageIdx, selectedColorIdx)}
          aria-label={`Quick view ${item.name}`}
          className="mt-4 block w-full overflow-hidden rounded-2xl bg-white/60 cursor-pointer group"
        >
          <img
            src={item.image}
            alt={`${item.name} studio photo`}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        {/* Color Swatches */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-2"
            role="radiogroup"
            aria-label={`${item.name} finish`}
          >
            {item.colors.map((color, idx) => {
              const active = idx === selectedColorIdx;
              return (
                <button
                  key={color.name}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={color.name}
                  title={color.name}
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`h-5 w-5 rounded-full transition-transform cursor-pointer ${
                    active
                      ? "ring-2 ring-[#0071E3] ring-offset-2 ring-offset-[#F5F5F7] scale-105"
                      : "hover:scale-105"
                  }`}
                  style={{
                    backgroundColor: color.hex,
                    border: color.borderHex
                      ? `1px solid ${color.borderHex}`
                      : "1px solid rgba(0,0,0,0.12)",
                  }}
                />
              );
            })}
          </div>
          <span className="truncate text-[12px] text-[#6E6E73]">
            {activeColor.name}
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="mt-3">
          <p className="text-[12px] font-medium text-[#6E6E73]">{item.brand}</p>
          <h3 className="font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#1D1D1F]">
            {item.name}
          </h3>
          <p className="mt-1 text-[14px] leading-[1.4] text-[#6E6E73] line-clamp-2">
            {item.tagline}
          </p>
        </div>

        {/* Storage Pills */}
        <div
          className="mt-4 flex flex-wrap gap-1.5"
          role="radiogroup"
          aria-label={`${item.name} storage capacity`}
        >
          {item.storageOptions.map((variant, idx) => {
            const active = idx === selectedStorageIdx;
            return (
              <button
                key={variant.capacity}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedStorageIdx(idx)}
                className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-white text-[#1D1D1F] border border-[#D2D2D7] hover:border-[#86868B]"
                }`}
              >
                {variant.capacity}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Price + EMI + Actions */}
      <div className="mt-5 border-t border-[#D2D2D7]/80 pt-4">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="font-display text-[22px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
            {formatINR(activeStorage.price)}
          </span>
          {hasSavings && activeStorage.mrp && (
            <span className="text-[13px] text-[#86868B] line-through">
              {formatINR(activeStorage.mrp)}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[12px] text-[#6E6E73]">
          or {formatINR(monthlyEmi)}/mo. for 6 mo. No Cost EMI*
        </p>

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              addToBag({
                productId: item.id,
                name: item.name,
                brand: item.brand,
                condition: item.condition,
                storage: activeStorage.capacity,
                color: activeColor.name,
                price: activeStorage.price,
                image: item.image,
              })
            }
            className="apple-pill-primary flex-1 gap-1.5 px-4 py-2.5 text-[14px] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onQuickView(item, selectedStorageIdx, selectedColorIdx)
            }
            className="rounded-full border border-[#D2D2D7] bg-white px-4 py-2.5 text-[14px] text-[#0066CC] transition-colors hover:border-[#0066CC] cursor-pointer"
          >
            Quick View
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function MobileCatalogue() {
  const {
    brandFilter,
    setBrandFilter,
    conditionFilter,
    setConditionFilter,
    searchQuery,
    setSearchQuery,
    quickViewProduct,
    setQuickViewProduct,
    addToBag,
    triggerStoreInquiry,
    setIsBagOpen,
  } = useStore();

  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [modalStorageIdx, setModalStorageIdx] = useState(0);
  const [modalColorIdx, setModalColorIdx] = useState(0);

  // Reset modal variant indexes when quickViewProduct opens from anywhere
  useEffect(() => {
    setModalStorageIdx(0);
    setModalColorIdx(0);
  }, [quickViewProduct?.id]);

  // Close Quick View on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuickViewProduct(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setQuickViewProduct]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOGUE_ITEMS.filter((item) => {
      if (brandFilter !== "All" && item.brand !== brandFilter) return false;
      if (conditionFilter !== "All" && item.condition !== conditionFilter)
        return false;
      if (q) {
        const hay = `${item.name} ${item.brand} ${item.condition} ${item.tagline} ${item.specs.chip}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) =>
          (a.storageOptions[0]?.price ?? 0) - (b.storageOptions[0]?.price ?? 0)
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) =>
          (b.storageOptions[0]?.price ?? 0) - (a.storageOptions[0]?.price ?? 0)
      );
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [brandFilter, conditionFilter, searchQuery, sortBy]);

  const handleOpenQuickView = (
    item: CatalogueItem,
    storageIdx: number,
    colorIdx: number
  ) => {
    setQuickViewProduct(item);
    // Wait a microtick after quickViewProduct effect if same item, or set directly
    window.setTimeout(() => {
      setModalStorageIdx(storageIdx);
      setModalColorIdx(colorIdx);
    }, 0);
  };

  const modalColor =
    quickViewProduct?.colors[modalColorIdx] ?? quickViewProduct?.colors[0];
  const modalStorage =
    quickViewProduct?.storageOptions[modalStorageIdx] ??
    quickViewProduct?.storageOptions[0];
  const whatsAppConfigured = hasConfiguredWhatsApp();

  return (
    <section
      id="catalogue"
      aria-label="Smartphone & Accessory Catalogue"
      className="w-full bg-white py-14 sm:py-20 border-t border-[#D2D2D7]/50"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6E6E73]">
              Showroom Inventory
            </p>
            <h2 className="mt-1.5 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1D1D1F]">
              Choose your device.
            </h2>
            <p className="mt-2 text-[16px] text-[#6E6E73]">
              Compare brand-new retail flagships and 32-point certified
              pre-owned phones.
            </p>
          </div>

          <p className="text-[13px] text-[#6E6E73]">
            Showing <span className="font-semibold text-[#1D1D1F]">{filteredItems.length}</span>{" "}
            {filteredItems.length === 1 ? "model" : "models"}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 flex flex-col gap-4 rounded-[22px] bg-[#F5F5F7] p-4 sm:p-5">
          {/* Top Row: Search + Condition Toggle + Sort */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 lg:max-w-[360px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search smartphones or accessories"
                placeholder="Search model, chip, or brand…"
                className="h-10 w-full rounded-full border border-[#D2D2D7] bg-white pl-10 pr-4 text-[14px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Condition Toggle */}
              <div
                role="tablist"
                aria-label="Condition filter"
                className="inline-flex flex-wrap items-center rounded-full border border-[#D2D2D7] bg-white p-1"
              >
                {CONDITION_TABS.map((cond) => {
                  const active = conditionFilter === cond;
                  return (
                    <button
                      key={cond}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setConditionFilter(cond)}
                      className={`rounded-full px-3.5 py-1 text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#1D1D1F] text-white"
                          : "text-[#6E6E73] hover:text-[#1D1D1F]"
                      }`}
                    >
                      {cond}
                    </button>
                  );
                })}
              </div>

              {/* Sort Select */}
              <div className="relative inline-flex items-center">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#6E6E73]"
                  strokeWidth={1.5}
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  aria-label="Sort products"
                  className="h-10 rounded-full border border-[#D2D2D7] bg-white pl-8 pr-4 text-[13px] font-medium text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bottom Row: Brand Tabs */}
          <div
            role="tablist"
            aria-label="Brand filter"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pt-1"
          >
            {BRAND_TABS.map((brand) => {
              const active = brandFilter === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBrandFilter(brand)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0071E3] text-white"
                      : "bg-white text-[#1D1D1F] border border-[#D2D2D7] hover:border-[#86868B]"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-[24px] bg-[#F5F5F7] px-6 py-16 text-center">
            <p className="font-display text-[22px] font-semibold text-[#1D1D1F]">
              No matching devices found.
            </p>
            <p className="mt-2 text-[15px] text-[#6E6E73]">
              Try clearing your search or switching back to all brands and
              conditions.
            </p>
            <button
              type="button"
              onClick={() => {
                setBrandFilter("All");
                setConditionFilter("All");
                setSearchQuery("");
              }}
              className="apple-pill-primary mt-5 px-5 py-2.5 text-[14px] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {filteredItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onQuickView={handleOpenQuickView}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && modalStorage && modalColor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${quickViewProduct.name} quick view`}
              className="my-auto w-full max-w-[880px] max-h-[92vh] overflow-y-auto rounded-[28px] bg-white border border-[#D2D2D7]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D2D2D7]/60 bg-white/90 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                    {quickViewProduct.brand}
                  </span>
                  <span className="text-[#D2D2D7]">/</span>
                  <span className="text-[12px] font-medium text-[#0066CC]">
                    {quickViewProduct.condition}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(null)}
                  aria-label="Close Quick View"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:p-8">
                {/* Left Column: Visual & Certification */}
                <div className="md:col-span-5 space-y-4">
                  <div className="overflow-hidden rounded-[22px] bg-[#F5F5F7]">
                    <img
                      src={quickViewProduct.image}
                      alt={quickViewProduct.name}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>

                  {/* Warranty Card */}
                  <div className="rounded-2xl bg-[#F5F5F7] p-4 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-[13px] font-semibold text-[#1D1D1F]">
                          Warranty Coverage
                        </p>
                        <p className="text-[12px] text-[#6E6E73]">
                          {quickViewProduct.warranty}
                        </p>
                      </div>
                    </div>

                    {quickViewProduct.batteryHealth && (
                      <div className="flex items-start gap-2.5 border-t border-[#D2D2D7]/70 pt-2.5">
                        <BatteryCharging
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1D1D1F]"
                          strokeWidth={1.5}
                        />
                        <div>
                          <p className="text-[13px] font-semibold text-[#1D1D1F]">
                            {quickViewProduct.batteryHealth}
                          </p>
                          {quickViewProduct.certificationNote && (
                            <p className="text-[12px] text-[#6E6E73]">
                              {quickViewProduct.certificationNote}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Variant Picker, Specs, Inquiry */}
                <div className="md:col-span-7">
                  <h3 className="font-display text-[28px] sm:text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1D1D1F]">
                    {quickViewProduct.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.47] text-[#6E6E73]">
                    {quickViewProduct.description}
                  </p>

                  {/* Dynamic Price */}
                  <div className="mt-5 flex items-baseline gap-3 flex-wrap">
                    <span className="font-display text-[28px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                      {formatINR(modalStorage.price)}
                    </span>
                    {modalStorage.mrp &&
                      modalStorage.mrp > modalStorage.price && (
                        <span className="text-[15px] text-[#86868B] line-through">
                          {formatINR(modalStorage.mrp)}
                        </span>
                      )}
                  </div>
                  <p className="mt-0.5 text-[13px] text-[#6E6E73]">
                    From{" "}
                    {formatINR(calculateMonthlyEmi(modalStorage.price, 6))}
                    /mo. with 6-month No Cost EMI*
                  </p>

                  {/* Color Selector */}
                  <div className="mt-5">
                    <p className="text-[12px] font-medium text-[#1D1D1F]">
                      Finish —{" "}
                      <span className="text-[#6E6E73]">{modalColor.name}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2.5">
                      {quickViewProduct.colors.map((color, idx) => {
                        const active = idx === modalColorIdx;
                        return (
                          <button
                            key={color.name}
                            type="button"
                            onClick={() => setModalColorIdx(idx)}
                            aria-label={color.name}
                            className={`h-7 w-7 rounded-full transition-transform cursor-pointer ${
                              active
                                ? "ring-2 ring-[#0071E3] ring-offset-2"
                                : "hover:scale-105"
                            }`}
                            style={{
                              backgroundColor: color.hex,
                              border: color.borderHex
                                ? `1px solid ${color.borderHex}`
                                : "1px solid rgba(0,0,0,0.14)",
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Storage Selector */}
                  <div className="mt-5">
                    <p className="text-[12px] font-medium text-[#1D1D1F]">
                      Capacity
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {quickViewProduct.storageOptions.map((variant, idx) => {
                        const active = idx === modalStorageIdx;
                        return (
                          <button
                            key={variant.capacity}
                            type="button"
                            onClick={() => setModalStorageIdx(idx)}
                            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                              active
                                ? "bg-[#1D1D1F] text-white"
                                : "bg-[#F5F5F7] text-[#1D1D1F] border border-[#D2D2D7] hover:border-[#86868B]"
                            }`}
                          >
                            {variant.capacity}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Specs Grid */}
                  <div className="mt-6 rounded-2xl border border-[#D2D2D7] bg-[#FAFAFC] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
                      Key Specifications
                    </p>
                    <dl className="mt-2.5 grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-2 text-[13px]">
                      <div>
                        <dt className="text-[#6E6E73]">Display</dt>
                        <dd className="font-medium text-[#1D1D1F]">
                          {quickViewProduct.specs.display}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6E6E73]">Chipset</dt>
                        <dd className="font-medium text-[#1D1D1F]">
                          {quickViewProduct.specs.chip}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6E6E73]">Camera / Features</dt>
                        <dd className="font-medium text-[#1D1D1F]">
                          {quickViewProduct.specs.camera}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6E6E73]">Battery &amp; Power</dt>
                        <dd className="font-medium text-[#1D1D1F]">
                          {quickViewProduct.specs.battery}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-1.5">
                    {quickViewProduct.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-[13px] text-[#1D1D1F]"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#0071E3]"
                          strokeWidth={1.75}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        addToBag({
                          productId: quickViewProduct.id,
                          name: quickViewProduct.name,
                          brand: quickViewProduct.brand,
                          condition: quickViewProduct.condition,
                          storage: modalStorage.capacity,
                          color: modalColor.name,
                          price: modalStorage.price,
                          image: quickViewProduct.image,
                        });
                        setQuickViewProduct(null);
                        setIsBagOpen(true);
                      }}
                      className="apple-pill-primary flex-1 min-w-[170px] gap-2 px-6 py-3 text-[15px] cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                      <span>Add to Inquiry Bag</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const msg = buildSingleDeviceInquiryMessage({
                          name: quickViewProduct.name,
                          brand: quickViewProduct.brand,
                          condition: quickViewProduct.condition,
                          storage: modalStorage.capacity,
                          color: modalColor.name,
                          price: modalStorage.price,
                          emiMonths: 6,
                        });
                        triggerStoreInquiry(msg);
                      }}
                      className="inline-flex flex-1 min-w-[170px] items-center justify-center gap-2 rounded-full border border-[#0066CC] px-6 py-3 text-[15px] text-[#0066CC] transition-colors hover:bg-[#0066CC] hover:text-white cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                      <span>
                        {whatsAppConfigured
                          ? "Inquire on WhatsApp"
                          : "Copy & Open IG DM"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
