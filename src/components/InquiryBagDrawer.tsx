"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import {
  buildBagInquiryMessage,
  calculateMonthlyEmi,
  formatINR,
  hasConfiguredWhatsApp,
  STORE_CONFIG,
} from "@/data/store";
import { useStore } from "@/context/StoreContext";

export function InquiryBagDrawer() {
  const {
    bagItems,
    bagCount,
    bagSubtotal,
    isBagOpen,
    setIsBagOpen,
    updateBagQty,
    removeBagItem,
    clearBag,
    tradeInCredit,
    setTradeInCredit,
    emiMonths,
    setEmiMonths,
    triggerStoreInquiry,
    copyToClipboard,
  } = useStore();

  const [customerNote, setCustomerNote] = useState("");
  const [copiedJustNow, setCopiedJustNow] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isBagOpen) {
        setIsBagOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isBagOpen, setIsBagOpen]);

  const effectiveTradeIn = Math.min(tradeInCredit, bagSubtotal);
  const netPayable = Math.max(0, bagSubtotal - effectiveTradeIn);
  const monthlyEmi = calculateMonthlyEmi(netPayable, emiMonths);
  const whatsAppConfigured = hasConfiguredWhatsApp();

  const formattedMessage = useMemo(
    () =>
      buildBagInquiryMessage(
        bagItems,
        effectiveTradeIn,
        emiMonths,
        customerNote
      ),
    [bagItems, effectiveTradeIn, emiMonths, customerNote]
  );

  const handleCopyOnly = async () => {
    const ok = await copyToClipboard(
      formattedMessage,
      "Inquiry summary copied to clipboard"
    );
    if (ok) {
      setCopiedJustNow(true);
      window.setTimeout(() => setCopiedJustNow(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsBagOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Inquiry Bag"
            className="flex h-full w-full max-w-[440px] flex-col bg-white border-l border-[#D2D2D7]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D2D2D7] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className="h-5 w-5 text-[#1D1D1F]"
                  strokeWidth={1.5}
                />
                <h2 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                  Inquiry Bag ({bagCount})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {bagItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearBag}
                    className="text-[12px] text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsBagOpen(false)}
                  aria-label="Close Inquiry Bag"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {bagItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-display text-[20px] font-semibold text-[#1D1D1F]">
                    Your Inquiry Bag is empty.
                  </h3>
                  <p className="mt-1.5 max-w-[280px] text-[14px] text-[#6E6E73]">
                    Add any smartphone or accessory to compile a clean EMI &amp;
                    availability message for {STORE_CONFIG.name}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsBagOpen(false);
                      document
                        .getElementById("catalogue")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="apple-pill-primary mt-6 px-5 py-2.5 text-[14px] cursor-pointer"
                  >
                    Browse Devices
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Bag Line Items */}
                  <ul className="divide-y divide-[#D2D2D7]/70">
                    {bagItems.map((item) => (
                      <li
                        key={item.uid}
                        className="flex gap-3.5 py-4 first:pt-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 shrink-0 rounded-xl bg-[#F5F5F7] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate font-display text-[15px] font-semibold text-[#1D1D1F]">
                                {item.name}
                              </p>
                              <p className="text-[12px] text-[#6E6E73]">
                                {item.condition} · {item.storage} · {item.color}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeBagItem(item.uid)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#86868B] hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#D2D2D7] bg-[#F5F5F7]">
                              <button
                                type="button"
                                onClick={() => updateBagQty(item.uid, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#1D1D1F] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                              <span className="min-w-[22px] text-center text-[12px] font-medium text-[#1D1D1F]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateBagQty(item.uid, 1)}
                                aria-label="Increase quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#1D1D1F] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                            </div>

                            <span className="font-display text-[15px] font-semibold text-[#1D1D1F]">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* EMI & Trade-In Plan Summary inside Bag */}
                  <div className="rounded-2xl bg-[#F5F5F7] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                        EMI &amp; Exchange Plan
                      </span>
                      <div className="inline-flex gap-1">
                        {([3, 6, 9, 12] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setEmiMonths(m)}
                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
                              emiMonths === m
                                ? "bg-[#1D1D1F] text-white"
                                : "bg-white text-[#6E6E73] border border-[#D2D2D7]"
                            }`}
                          >
                            {m}m
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-[#6E6E73]">
                        Est. Trade-In Credit
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#0066CC]">
                          -{formatINR(effectiveTradeIn)}
                        </span>
                        {effectiveTradeIn > 0 && (
                          <button
                            type="button"
                            onClick={() => setTradeInCredit(0)}
                            className="text-[11px] text-[#86868B] underline cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between border-t border-[#D2D2D7] pt-2.5">
                      <span className="text-[13px] font-medium text-[#1D1D1F]">
                        Est. Net / Monthly EMI
                      </span>
                      <div className="text-right">
                        <p className="font-display text-[18px] font-semibold text-[#1D1D1F]">
                          {formatINR(netPayable)}
                        </p>
                        <p className="text-[12px] text-[#6E6E73]">
                          ~{formatINR(monthlyEmi)}/mo × {emiMonths} mo
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Optional Note */}
                  <div>
                    <label
                      htmlFor="bag-note-input"
                      className="block text-[12px] font-medium text-[#1D1D1F]"
                    >
                      Optional Note (Exchange phone model or pickup time)
                    </label>
                    <input
                      id="bag-note-input"
                      type="text"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="e.g. Trading in iPhone 13 128GB, pickup today"
                      className="mt-1.5 h-10 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 text-[13px] text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:outline-none"
                    />
                  </div>

                  {/* Pre-formatted Message Preview */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
                        Formatted Inquiry Preview
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyOnly}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0066CC] hover:underline cursor-pointer"
                      >
                        {copiedJustNow ? (
                          <>
                            <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="mt-1.5 max-h-36 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] p-3 font-sans text-[12px] leading-relaxed text-[#6E6E73]">
                      {formattedMessage}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {bagItems.length > 0 && (
              <div className="border-t border-[#D2D2D7] bg-white p-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => triggerStoreInquiry(formattedMessage)}
                  className="apple-pill-primary w-full gap-2 px-5 py-3 text-[15px] cursor-pointer"
                >
                  {whatsAppConfigured ? (
                    <>
                      <span>Send Bag via WhatsApp</span>
                      <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                    </>
                  ) : (
                    <>
                      <InstagramIcon className="h-4 w-4" strokeWidth={1.5} />
                      <span>Copy Summary &amp; Open Instagram DM</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyOnly}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-5 py-2.5 text-[13px] font-medium text-[#1D1D1F] hover:bg-[#E8E8ED] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>
                    {copiedJustNow
                      ? "Copied Summary!"
                      : "Copy Summary Only"}
                  </span>
                </button>

                {!whatsAppConfigured && (
                  <p className="text-center text-[11px] text-[#86868B]">
                    Message copies automatically — paste directly in{" "}
                    {STORE_CONFIG.instagramHandle} DM.
                  </p>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
