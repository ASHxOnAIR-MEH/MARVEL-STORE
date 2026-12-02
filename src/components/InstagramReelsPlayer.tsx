"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { CATALOGUE_ITEMS } from "@/data/catalogue";
import { formatINR, STORE_CONFIG } from "@/data/store";
import {
  buildInstagramEmbedUrl,
  DEFAULT_REELS,
  extractInstagramReelCode,
  normalizeInstagramReelUrl,
  REELS_STORAGE_KEY,
  type ReelItem,
} from "@/data/reels";
import { useStore } from "@/context/StoreContext";

type ScrollSpeed = 0.5 | 1 | 2;

export function InstagramReelsPlayer() {
  const { openQuickViewById, showToast } = useStore();

  const [reels, setReels] = useState<ReelItem[]>(DEFAULT_REELS);
  const [hydrated, setHydrated] = useState(false);

  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<ScrollSpeed>(1);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);

  // Add/Update Reel Form state
  const [mode, setMode] = useState<"add" | "update">("add");
  const [targetReelId, setTargetReelId] = useState<string>(
    DEFAULT_REELS[0]?.id ?? ""
  );
  const [urlInput, setUrlInput] = useState("");
  const [titleInput, setTitleInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("Unboxing");
  const [linkedProductInput, setLinkedProductInput] = useState(
    CATALOGUE_ITEMS[0]?.id ?? ""
  );
  const [formError, setFormError] = useState<string | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const scrollAccRef = useRef<number>(0);

  // Load saved custom reels from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(REELS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReels(parsed);
        }
      }
    } catch {
      // Fallback safely to DEFAULT_REELS
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(REELS_STORAGE_KEY, JSON.stringify(reels));
    } catch {
      // Ignore storage write limits
    }
  }, [reels, hydrated]);

  // Close modals on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveReel(null);
        setIsManageModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Seamless infinite horizontal auto-scroll via requestAnimationFrame
  useEffect(() => {
    const shouldAnimate =
      isPlaying && !isPausedByHover && !activeReel && !isManageModalOpen;

    if (!shouldAnimate) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
      return;
    }

    const tick = (timestamp: number) => {
      const el = trackRef.current;
      if (el) {
        if (lastFrameRef.current === null) {
          lastFrameRef.current = timestamp;
          scrollAccRef.current = el.scrollLeft;
        }
        const deltaMs = Math.min(timestamp - lastFrameRef.current, 64);
        lastFrameRef.current = timestamp;

        // 42px/sec baseline * selected speed
        const step = (deltaMs / 1000) * 42 * speed;
        scrollAccRef.current += step;

        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && scrollAccRef.current >= halfWidth) {
          scrollAccRef.current -= halfWidth;
        }
        el.scrollLeft = scrollAccRef.current;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [isPlaying, isPausedByHover, activeReel, isManageModalOpen, speed]);

  const handleStep = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const stepSize = 276;
    const halfWidth = el.scrollWidth / 2;
    let next = el.scrollLeft + direction * stepSize;
    if (next < 0 && halfWidth > 0) {
      next = halfWidth + next;
    } else if (halfWidth > 0 && next >= halfWidth) {
      next = next - halfWidth;
    }
    scrollAccRef.current = next;
    el.scrollTo({ left: next, behavior: "smooth" });
  }, []);

  const extractedCode = extractInstagramReelCode(urlInput);

  const handleSaveReel = (e: React.FormEvent) => {
    e.preventDefault();
    const code = extractInstagramReelCode(urlInput);
    if (!code) {
      setFormError(
        "Please enter a valid Instagram Reel or Post URL (e.g. https://www.instagram.com/reel/C8xYz12345/)."
      );
      return;
    }
    setFormError(null);

    const normalizedUrl = normalizeInstagramReelUrl(urlInput);
    const linkedProduct = CATALOGUE_ITEMS.find(
      (p) => p.id === linkedProductInput
    );

    if (mode === "update" && targetReelId) {
      setReels((prev) =>
        prev.map((item) =>
          item.id === targetReelId
            ? {
                ...item,
                instagramUrl: normalizedUrl,
                reelCode: code,
                title: titleInput.trim() || item.title,
                categoryTag: categoryInput || item.categoryTag,
                publishedLabel: `Live Reel · ${STORE_CONFIG.instagramHandle}`,
                linkedProductId: linkedProduct?.id,
                linkedProductName: linkedProduct?.name,
                coverImage: linkedProduct?.image || item.coverImage,
                isStaffAdded: true,
              }
            : item
        )
      );
      showToast("Updated Reel URL with live Instagram embed");
    } else {
      const newItem: ReelItem = {
        id: `staff-reel-${Date.now()}`,
        title:
          titleInput.trim() ||
          `${linkedProduct?.name ?? "Showroom Drop"} Reel`,
        caption: `Live update from ${STORE_CONFIG.instagramHandle} at ${STORE_CONFIG.name}, ${STORE_CONFIG.city}.`,
        instagramUrl: normalizedUrl,
        reelCode: code,
        coverImage:
          linkedProduct?.image ?? "/images/hero-flagship-dark.jpg",
        durationLabel: "Reel",
        publishedLabel: `Live Reel · ${STORE_CONFIG.instagramHandle}`,
        categoryTag: categoryInput || "New Drop",
        linkedProductId: linkedProduct?.id,
        linkedProductName: linkedProduct?.name,
        isStaffAdded: true,
      };
      setReels((prev) => [newItem, ...prev]);
      showToast("Added new Instagram Reel to showroom strip");
    }

    setUrlInput("");
    setTitleInput("");
    setIsManageModalOpen(false);
  };

  const handleRemoveReel = (id: string) => {
    setReels((prev) => {
      const next = prev.filter((item) => item.id !== id);
      return next.length > 0 ? next : DEFAULT_REELS;
    });
    if (activeReel?.id === id) setActiveReel(null);
    showToast("Removed custom Reel");
  };

  const handleRestoreDefaults = () => {
    setReels(DEFAULT_REELS);
    window.localStorage.removeItem(REELS_STORAGE_KEY);
    showToast("Restored default @_marvel_store__ Reels");
    setIsManageModalOpen(false);
  };

  // Duplicate list once for seamless continuous loop
  const loopedReels = [...reels, ...reels];
  const activeLinkedProduct = activeReel?.linkedProductId
    ? CATALOGUE_ITEMS.find((p) => p.id === activeReel.linkedProductId)
    : undefined;

  return (
    <section
      id="reels"
      aria-label="MARVEL store Instagram Reels"
      className="w-full bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Header + Controls */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#6E6E73]">
              <InstagramIcon className="h-3.5 w-3.5 text-[#1D1D1F]" strokeWidth={1.5} />
              <span>Showroom Feed · {STORE_CONFIG.instagramHandle}</span>
            </div>
            <h2 className="mt-1.5 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1D1D1F]">
              Fresh from MARVEL store.
            </h2>
            <p className="mt-2 max-w-[560px] text-[16px] leading-[1.45] text-[#6E6E73]">
              Daily unboxings, 32-point pre-owned checks, and flagship drops
              straight from our Kerala counter.
            </p>
          </div>

          {/* Player Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap lg:shrink-0">
            {/* Play / Pause */}
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause Reel auto-scroll" : "Play Reel auto-scroll"}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3 text-[12px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED] cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Play</span>
                </>
              )}
            </button>

            {/* Speed Controls (0.5x / 1x / 2x) */}
            <div
              role="group"
              aria-label="Scroll speed"
              className="inline-flex h-8 items-center rounded-full border border-[#D2D2D7] bg-[#F5F5F7] p-0.5"
            >
              {([0.5, 1, 2] as const).map((spd) => {
                const active = speed === spd;
                return (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setSpeed(spd)}
                    className={`h-6.5 rounded-full px-2 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1D1D1F] text-white"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {spd}x
                  </button>
                );
              })}
            </div>

            {/* Prev / Next */}
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous Reel"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D2D2D7] bg-white text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next Reel"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D2D2D7] bg-white text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* + Add / Update Reel URL */}
            <button
              type="button"
              onClick={() => {
                setMode("add");
                setFormError(null);
                setIsManageModalOpen(true);
              }}
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[#0071E3] px-3.5 text-[12px] font-normal text-white transition-colors hover:bg-[#0077ED] cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Add / Update Reel URL</span>
            </button>

            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[#0066CC] px-3.5 text-[12px] text-[#0066CC] transition-colors hover:bg-[#0066CC] hover:text-white whitespace-nowrap"
            >
              <span>{STORE_CONFIG.instagramHandle}</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Seamless 9:16 Horizontal Auto-Scroll Track */}
        <div
          className="relative mt-8"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onTouchStart={() => setIsPausedByHover(true)}
          onTouchEnd={() => setIsPausedByHover(false)}
          onFocus={() => setIsPausedByHover(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setIsPausedByHover(false);
            }
          }}
        >
          <div
            ref={trackRef}
            onScroll={() => {
              if (!isPlaying || isPausedByHover) {
                if (trackRef.current) {
                  scrollAccRef.current = trackRef.current.scrollLeft;
                }
              }
            }}
            className="no-scrollbar flex gap-4 overflow-x-auto pb-2 select-none"
          >
            {loopedReels.map((reel, idx) => {
              const isDuplicate = idx >= reels.length;
              return (
                <article
                  key={`${reel.id}-${idx}`}
                  aria-hidden={isDuplicate}
                  className="group relative w-[235px] sm:w-[260px] shrink-0 overflow-hidden rounded-[22px] bg-[#1D1D1F] aspect-[9/16] border border-[#D2D2D7]/40"
                >
                  <button
                    type="button"
                    tabIndex={isDuplicate ? -1 : 0}
                    onClick={() => setActiveReel(reel)}
                    aria-label={`Play Reel: ${reel.title}`}
                    className="relative block h-full w-full text-left cursor-pointer"
                  >
                    <img
                      src={reel.coverImage}
                      alt={reel.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Subtle dark legibility gradient at top & bottom only */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/85"
                    />

                    {/* Top badges */}
                    <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        {reel.categoryTag}
                      </span>
                      <span className="rounded-full bg-black/50 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md">
                        {reel.reelCode ? "LIVE REEL" : reel.durationLabel}
                      </span>
                    </div>

                    {/* Center Play Pill */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#1D1D1F] transition-transform duration-200 group-hover:scale-110">
                        <Play
                          className="ml-0.5 h-5 w-5 fill-[#1D1D1F]"
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>

                    {/* Bottom Info */}
                    <div className="absolute inset-x-4 bottom-4">
                      <p className="text-[11px] font-medium text-white/75">
                        {reel.publishedLabel}
                      </p>
                      <h3 className="mt-1 font-display text-[17px] font-semibold leading-[1.2] tracking-[-0.01em] text-white line-clamp-2">
                        {reel.title}
                      </h3>
                      {reel.linkedProductName && (
                        <p className="mt-1.5 inline-flex items-center text-[12px] font-medium text-[#2997FF]">
                          {reel.linkedProductName} ›
                        </p>
                      )}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* 9:16 Modal Player */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeReel.title}
              className="relative flex w-full max-w-[390px] flex-col overflow-hidden rounded-[28px] bg-[#1D1D1F] text-white border border-white/15"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-2 min-w-0">
                  <InstagramIcon
                    className="h-4 w-4 shrink-0 text-[#2997FF]"
                    strokeWidth={1.5}
                  />
                  <span className="truncate text-[13px] font-medium text-white">
                    {STORE_CONFIG.instagramHandle}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {activeReel.isStaffAdded && (
                    <button
                      type="button"
                      onClick={() => handleRemoveReel(activeReel.id)}
                      aria-label="Remove custom Reel"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-red-500/80 hover:text-white cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveReel(null)}
                    aria-label="Close Reel modal"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* 9:16 Viewport */}
              <div className="relative aspect-[9/16] max-h-[66vh] w-full bg-black">
                {activeReel.reelCode ? (
                  <iframe
                    src={buildInstagramEmbedUrl(activeReel.reelCode)}
                    title={activeReel.title}
                    className="h-full w-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative h-full w-full">
                    <img
                      src={activeReel.coverImage}
                      alt={activeReel.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/40" />
                    <div className="absolute inset-x-5 bottom-6">
                      <span className="inline-block rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        {activeReel.categoryTag}
                      </span>
                      <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.15] text-white">
                        {activeReel.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.45] text-[#F5F5F7]/85">
                        {activeReel.caption}
                      </p>

                      {activeLinkedProduct && (
                        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">
                          <div className="min-w-0 pr-3">
                            <p className="truncate text-[13px] font-semibold text-white">
                              {activeLinkedProduct.name}
                            </p>
                            <p className="text-[12px] text-[#F5F5F7]/80">
                              From{" "}
                              {formatINR(
                                activeLinkedProduct.storageOptions[0]?.price ??
                                  0
                              )}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const pid = activeLinkedProduct.id;
                              setActiveReel(null);
                              openQuickViewById(pid);
                            }}
                            className="shrink-0 rounded-full bg-[#0071E3] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#0077ED] cursor-pointer"
                          >
                            View Device
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Bottom Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3">
                {activeReel.reelCode && activeLinkedProduct ? (
                  <button
                    type="button"
                    onClick={() => {
                      const pid = activeLinkedProduct.id;
                      setActiveReel(null);
                      openQuickViewById(pid);
                    }}
                    className="rounded-full bg-[#0071E3] px-4 py-1.5 text-[12px] font-medium text-white hover:bg-[#0077ED] cursor-pointer"
                  >
                    View {activeLinkedProduct.name}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("update");
                      setTargetReelId(activeReel.id);
                      setTitleInput(activeReel.title);
                      setCategoryInput(activeReel.categoryTag);
                      setLinkedProductInput(activeReel.linkedProductId ?? "");
                      setActiveReel(null);
                      setIsManageModalOpen(true);
                    }}
                    className="rounded-full border border-white/25 px-3.5 py-1.5 text-[12px] text-white/90 hover:bg-white/10 cursor-pointer"
                  >
                    Attach Live Reel URL
                  </button>
                )}

                <a
                  href={activeReel.instagramUrl || STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[12px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                >
                  <span>Follow {STORE_CONFIG.instagramHandle}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* + Add / Update Reel URL Modal (localStorage persisted) */}
      <AnimatePresence>
        {isManageModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsManageModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Add or update Instagram Reel URL"
              className="w-full max-w-[480px] overflow-hidden rounded-[24px] bg-white p-6 text-[#1D1D1F] border border-[#D2D2D7]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                    Showroom Reel Manager
                  </p>
                  <h3 className="mt-1 font-display text-[22px] font-semibold tracking-[-0.015em]">
                    Add or Update Reel URL
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6E6E73]">
                    Paste any public Instagram Reel link from{" "}
                    {STORE_CONFIG.instagramHandle}. Saved in your browser so
                    staff updates appear immediately.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsManageModalOpen(false)}
                  aria-label="Close Reel manager"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Mode Switch */}
              <div className="mt-4 inline-flex rounded-full bg-[#F5F5F7] p-1 border border-[#D2D2D7]/60">
                <button
                  type="button"
                  onClick={() => setMode("add")}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                    mode === "add"
                      ? "bg-white text-[#1D1D1F]"
                      : "text-[#6E6E73]"
                  }`}
                >
                  Add New Reel
                </button>
                <button
                  type="button"
                  onClick={() => setMode("update")}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                    mode === "update"
                      ? "bg-white text-[#1D1D1F]"
                      : "text-[#6E6E73]"
                  }`}
                >
                  Update Existing Slot
                </button>
              </div>

              <form onSubmit={handleSaveReel} className="mt-5 space-y-4">
                {mode === "update" && (
                  <div>
                    <label
                      htmlFor="target-reel-select"
                      className="block text-[12px] font-medium text-[#1D1D1F]"
                    >
                      Select Reel to Update
                    </label>
                    <select
                      id="target-reel-select"
                      value={targetReelId}
                      onChange={(e) => setTargetReelId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                    >
                      {reels.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="reel-url-input"
                    className="block text-[12px] font-medium text-[#1D1D1F]"
                  >
                    Instagram Reel URL
                  </label>
                  <input
                    id="reel-url-input"
                    type="url"
                    required
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="https://www.instagram.com/reel/CODE/"
                    className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
                  />
                  {extractedCode && (
                    <p className="mt-1.5 inline-flex items-center gap-1 text-[12px] text-[#0066CC]">
                      <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Embed ready: instagram.com/reel/{extractedCode}/embed/
                    </p>
                  )}
                  {formError && (
                    <p className="mt-1.5 text-[12px] text-red-600">
                      {formError}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reel-title-input"
                      className="block text-[12px] font-medium text-[#1D1D1F]"
                    >
                      Reel Title (Optional)
                    </label>
                    <input
                      id="reel-title-input"
                      type="text"
                      value={titleInput}
                      onChange={(e) => setTitleInput(e.target.value)}
                      placeholder="e.g. Desert Titanium Stock"
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reel-category-select"
                      className="block text-[12px] font-medium text-[#1D1D1F]"
                    >
                      Category Tag
                    </label>
                    <select
                      id="reel-category-select"
                      value={categoryInput}
                      onChange={(e) => setCategoryInput(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                    >
                      <option value="Unboxing">Unboxing</option>
                      <option value="32-Point Check">32-Point Check</option>
                      <option value="Pre-Owned Deal">Pre-Owned Deal</option>
                      <option value="Camera Test">Camera Test</option>
                      <option value="Trade-In">Trade-In</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reel-linked-product"
                    className="block text-[12px] font-medium text-[#1D1D1F]"
                  >
                    Tag Featured Product (Optional)
                  </label>
                  <select
                    id="reel-linked-product"
                    value={linkedProductInput}
                    onChange={(e) => setLinkedProductInput(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                  >
                    <option value="">None</option>
                    {CATALOGUE_ITEMS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} ({item.condition})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleRestoreDefaults}
                    className="inline-flex items-center gap-1.5 text-[12px] text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Reset defaults</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsManageModalOpen(false)}
                      className="rounded-full border border-[#D2D2D7] px-4 py-2 text-[13px] text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="apple-pill-primary px-5 py-2 text-[13px] cursor-pointer"
                    >
                      {mode === "update" ? "Update Reel" : "Save Reel"}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
