"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  Check,
  Repeat,
  ShoppingBag,
} from "lucide-react";
import { CATALOGUE_ITEMS } from "@/data/catalogue";
import {
  buildSingleDeviceInquiryMessage,
  calculateMonthlyEmi,
  formatINR,
  hasConfiguredWhatsApp,
} from "@/data/store";
import { useStore, type EmiTenure } from "@/context/StoreContext";

const TENURES: readonly EmiTenure[] = [3, 6, 9, 12];
const QUICK_TRADE_INS = [0, 15000, 30000, 45000, 55000] as const;

export function EmiCalculator() {
  const {
    emiProductId,
    setEmiProductId,
    tradeInCredit,
    setTradeInCredit,
    emiMonths,
    setEmiMonths,
    addToBag,
    setIsBagOpen,
    triggerStoreInquiry,
  } = useStore();

  const [selectedStorageIdx, setSelectedStorageIdx] = useState(0);

  const selectedProduct = useMemo(
    () =>
      CATALOGUE_ITEMS.find((item) => item.id === emiProductId) ??
      CATALOGUE_ITEMS[0],
    [emiProductId]
  );

  const activeVariant =
    selectedProduct.storageOptions[selectedStorageIdx] ??
    selectedProduct.storageOptions[0];
  const activeColor = selectedProduct.colors[0];

  const effectiveTradeIn = Math.min(tradeInCredit, activeVariant.price);
  const netAmount = Math.max(0, activeVariant.price - effectiveTradeIn);
  const monthlyPayment = calculateMonthlyEmi(netAmount, emiMonths);
  const whatsAppConfigured = hasConfiguredWhatsApp();

  const handleProductChange = (newId: string) => {
    setEmiProductId(newId);
    setSelectedStorageIdx(0);
  };

  return (
    <section
      id="emi-calculator"
      aria-label="No Cost EMI and Trade-In Estimator"
      className="w-full bg-white py-14 sm:py-20 border-t border-[#D2D2D7]/50"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[28px] bg-[#F5F5F7] border border-[#D2D2D7]/60"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Interactive Controls */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#0066CC]">
                <Calculator className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>No Cost EMI &amp; Exchange Estimator</span>
              </div>
              <h2 className="mt-2 font-display text-[30px] sm:text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1D1D1F]">
                Make your upgrade effortless.
              </h2>
              <p className="mt-2 text-[16px] text-[#6E6E73]">
                Pick any phone in stock, slide your estimated trade-in value,
                and preview your monthly No Cost EMI plan.
              </p>

              {/* Step 1: Device & Storage */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <label
                    htmlFor="emi-device-select"
                    className="block text-[12px] font-medium text-[#1D1D1F]"
                  >
                    1. Select Smartphone or Accessory
                  </label>
                  <select
                    id="emi-device-select"
                    value={selectedProduct.id}
                    onChange={(e) => handleProductChange(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 text-[14px] font-medium text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none cursor-pointer"
                  >
                    {CATALOGUE_ITEMS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} ({item.condition}) — From{" "}
                        {formatINR(item.storageOptions[0]?.price ?? 0)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="emi-storage-select"
                    className="block text-[12px] font-medium text-[#1D1D1F]"
                  >
                    Capacity
                  </label>
                  <select
                    id="emi-storage-select"
                    value={selectedStorageIdx}
                    onChange={(e) =>
                      setSelectedStorageIdx(Number(e.target.value))
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#D2D2D7] bg-[#FAFAFC] px-3.5 text-[14px] font-medium text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none cursor-pointer"
                  >
                    {selectedProduct.storageOptions.map((opt, idx) => (
                      <option key={opt.capacity} value={idx}>
                        {opt.capacity} — {formatINR(opt.price)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 2: Trade-In Credit Slider */}
              <div className="mt-7">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="trade-in-slider"
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1D1D1F]"
                  >
                    <Repeat className="h-3.5 w-3.5 text-[#0066CC]" strokeWidth={1.5} />
                    <span>2. Estimated Trade-In Credit</span>
                  </label>
                  <span className="font-display text-[18px] font-semibold text-[#1D1D1F]">
                    {formatINR(tradeInCredit)}
                  </span>
                </div>

                <input
                  id="trade-in-slider"
                  type="range"
                  min={0}
                  max={55000}
                  step={1000}
                  value={tradeInCredit}
                  onChange={(e) => setTradeInCredit(Number(e.target.value))}
                  aria-label="Trade-in credit slider in INR"
                  className="apple-slider mt-3 w-full cursor-pointer"
                />

                <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#86868B]">
                  <span>₹0 (No trade-in)</span>
                  <span>Up to ₹55,000 instant credit</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {QUICK_TRADE_INS.map((preset) => {
                    const active = tradeInCredit === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setTradeInCredit(preset)}
                        className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[#1D1D1F] text-white"
                            : "bg-white text-[#6E6E73] border border-[#D2D2D7] hover:text-[#1D1D1F]"
                        }`}
                      >
                        {preset === 0 ? "No Exchange" : formatINR(preset)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: EMI Tenure Buttons */}
              <div className="mt-7">
                <p className="text-[12px] font-medium text-[#1D1D1F]">
                  3. Select No Cost EMI Tenure
                </p>
                <div
                  role="radiogroup"
                  aria-label="EMI tenure months"
                  className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {TENURES.map((months) => {
                    const active = emiMonths === months;
                    return (
                      <button
                        key={months}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setEmiMonths(months)}
                        className={`flex flex-col items-center justify-center rounded-2xl border py-3 px-3 transition-colors cursor-pointer ${
                          active
                            ? "border-[#0071E3] bg-[#0071E3] text-white"
                            : "border-[#D2D2D7] bg-white text-[#1D1D1F] hover:border-[#86868B]"
                        }`}
                      >
                        <span className="font-display text-[17px] font-semibold">
                          {months} Months
                        </span>
                        <span
                          className={`text-[11px] ${
                            active ? "text-white/85" : "text-[#6E6E73]"
                          }`}
                        >
                          {months <= 6 ? "0% No Cost" : "Easy Bank EMI"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Calculation Summary Card */}
            <div className="flex flex-col justify-between bg-[#1D1D1F] p-6 sm:p-10 text-white lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-14 w-14 rounded-xl object-cover bg-white/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#86868B]">
                      {selectedProduct.condition}
                    </p>
                    <h3 className="truncate font-display text-[20px] font-semibold text-white">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-[13px] text-[#F5F5F7]/75">
                      {activeVariant.capacity} · {activeColor.name}
                    </p>
                  </div>
                </div>

                {/* Live Numbers Breakdown */}
                <dl className="mt-7 space-y-3 border-t border-white/10 pt-5 text-[14px]">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#86868B]">Listed Showroom Price</dt>
                    <dd className="font-medium text-white">
                      {formatINR(activeVariant.price)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#86868B]">Est. Trade-In Credit</dt>
                    <dd className="font-medium text-[#2997FF]">
                      -{formatINR(effectiveTradeIn)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <dt className="text-[#F5F5F7]">Net Payable Amount</dt>
                    <dd className="font-display text-[18px] font-semibold text-white">
                      {formatINR(netAmount)}
                    </dd>
                  </div>
                </dl>

                {/* Highlight Monthly EMI */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-5">
                  <p className="text-[12px] font-medium text-[#86868B]">
                    Estimated {emiMonths}-Month Plan
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display text-[36px] sm:text-[42px] font-semibold leading-none tracking-[-0.02em] text-white">
                      {formatINR(monthlyPayment)}
                    </span>
                    <span className="text-[15px] text-[#86868B]">/month</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-[12px] text-[#F5F5F7]/80">
                    <li className="flex items-center gap-1.5">
                      <Check
                        className="h-3.5 w-3.5 text-[#2997FF]"
                        strokeWidth={1.75}
                      />
                      <span>Instant eligibility check in showroom</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check
                        className="h-3.5 w-3.5 text-[#2997FF]"
                        strokeWidth={1.75}
                      />
                      <span>Major Indian credit &amp; debit cards supported</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => {
                    addToBag({
                      productId: selectedProduct.id,
                      name: selectedProduct.name,
                      brand: selectedProduct.brand,
                      condition: selectedProduct.condition,
                      storage: activeVariant.capacity,
                      color: activeColor.name,
                      price: activeVariant.price,
                      image: selectedProduct.image,
                    });
                    setIsBagOpen(true);
                  }}
                  className="apple-pill-primary w-full gap-2 px-5 py-3 text-[15px] cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                  <span>Add Device &amp; Plan to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const msg = buildSingleDeviceInquiryMessage({
                      name: selectedProduct.name,
                      brand: selectedProduct.brand,
                      condition: selectedProduct.condition,
                      storage: activeVariant.capacity,
                      color: activeColor.name,
                      price: activeVariant.price,
                      tradeInCredit: effectiveTradeIn,
                      emiMonths,
                    });
                    triggerStoreInquiry(msg);
                  }}
                  className="apple-pill-outline-dark w-full gap-1.5 px-5 py-3 text-[15px] cursor-pointer"
                >
                  <span>
                    {whatsAppConfigured
                      ? "Inquire Plan on WhatsApp"
                      : "Copy Plan & Open IG DM"}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
