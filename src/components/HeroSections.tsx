"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/store";

export function HeroSections() {
  const { navigateToCatalogue, openQuickViewById } = useStore();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="top" className="w-full bg-white">
      {/* Top INR Offer Ribbon */}
      <div className="w-full bg-[#F5F5F7] px-4 py-2.5 text-center border-b border-[#D2D2D7]/40">
        <p className="mx-auto max-w-[980px] text-[12px] sm:text-[13px] leading-[1.4] text-[#1D1D1F]">
          Get up to 12 months No Cost EMI and up to ₹55,000 instant trade-in
          credit at {STORE_CONFIG.name}, {STORE_CONFIG.state}.{" "}
          <button
            type="button"
            onClick={() => scrollToSection("emi-calculator")}
            className="inline-flex items-center text-[#0066CC] hover:underline cursor-pointer"
          >
            Estimate now
            <ChevronRight className="ml-0.5 h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </p>
      </div>

      {/* Hero 1: Dark Stage (#000000) */}
      <section
        aria-label="Flagship Pro Showcase"
        className="relative w-full overflow-hidden bg-black text-white"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="relative grid grid-cols-1 items-center md:min-h-[540px] lg:min-h-[600px] md:grid-cols-12">
            {/* Left / Upper Typography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 pt-12 pb-6 text-center md:col-span-6 md:py-16 md:text-left"
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#86868B]">
                {STORE_CONFIG.branchLabel} · Brand New &amp; Sealed
              </p>
              <h1 className="mt-2 font-display text-[40px] sm:text-[52px] lg:text-[60px] font-semibold leading-[1.07] tracking-[-0.02em] text-white">
                iPhone 16 Pro.
              </h1>
              <p className="mt-3 font-display text-[20px] sm:text-[24px] lg:text-[27px] font-normal leading-[1.18] tracking-[-0.015em] text-[#F5F5F7]">
                Titanium power. Instant Kerala pickup.
              </p>
              <p className="mt-3 text-[14px] text-[#86868B]">
                From ₹1,19,900 or ₹19,983/mo. with 6-month No Cost EMI*
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <button
                  type="button"
                  onClick={() =>
                    navigateToCatalogue({ brand: "iPhone", condition: "All" })
                  }
                  className="apple-pill-primary px-6 py-2.5 text-[15px] cursor-pointer"
                >
                  Explore Flagships
                </button>
                <button
                  type="button"
                  onClick={() => openQuickViewById("iphone-16-pro-max")}
                  className="apple-pill-outline-dark px-6 py-2.5 text-[15px] cursor-pointer"
                >
                  Quick View Pro Max
                </button>
              </div>
            </motion.div>

            {/* Right / Lower Studio Image seamlessly blended into #000000 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative md:col-span-6 flex items-center justify-center pb-8 md:pb-0 overflow-hidden"
            >
              <img
                src="/images/hero-flagship-dark.jpg"
                alt="Titanium flagship smartphone on studio black stage"
                className="w-full max-w-[680px] aspect-[16/9] object-cover object-[86%_50%] scale-[1.22] md:scale-110 md:object-right select-none"
              />
              {/* Edge vignette blending cleanly into pure #000000 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/65"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/55"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 12px Apple White Tile Seam */}
      <div className="h-3 w-full bg-white" aria-hidden="true" />

      {/* Hero 2: Light Studio Stage (#F5F5F7) */}
      <section
        aria-label="Flagship Lineup Showcase"
        className="w-full overflow-hidden bg-[#F5F5F7] pt-12 sm:pt-16 text-center text-[#1D1D1F]"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[780px] px-4 sm:px-6"
        >
          <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#1D1D1F]">
            The Flagship Lineup.
          </h2>
          <p className="mt-2.5 font-display text-[19px] sm:text-[24px] font-normal leading-[1.2] tracking-[-0.015em] text-[#1D1D1F]">
            iPhone, Samsung, OnePlus &amp; Pixel. Brand new and 32-point
            certified.
          </p>
          <p className="mt-2 text-[14px] text-[#6E6E73]">
            Transparent INR pricing · Official warranty · Same-day showroom
            inspection
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                navigateToCatalogue({ brand: "All", condition: "All" })
              }
              className="apple-pill-primary px-6 py-2.5 text-[15px] cursor-pointer"
            >
              Shop All Phones
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("emi-calculator")}
              className="apple-pill-outline-light px-6 py-2.5 text-[15px] cursor-pointer"
            >
              Estimate Trade-In
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-4 max-w-[1060px] px-4"
        >
          <div className="relative overflow-hidden">
            <img
              src="/images/hero-lineup-light.jpg"
              alt="Three modern flagship smartphones in silver, gold, and graphite finishes"
              className="mx-auto w-full max-h-[430px] object-cover object-bottom"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-[#F5F5F7] via-[#F5F5F7]/70 to-transparent h-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F5F5F7] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F5F5F7] to-transparent"
            />
          </div>
        </motion.div>
      </section>

      {/* 12px Apple White Tile Seam */}
      <div className="h-3 w-full bg-white" aria-hidden="true" />

      {/* 2-Column Bento Promo Grid with 12px white seams */}
      <section
        aria-label="Featured Categories"
        className="w-full bg-white px-0 md:px-3"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* Bento Tile 1: Android Ultra Flagships */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between overflow-hidden bg-[#F5F5F7] pt-10 text-center"
          >
            <div className="px-6">
              <h3 className="font-display text-[30px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#1D1D1F]">
                Galaxy S25 Ultra
              </h3>
              <p className="mt-1.5 text-[17px] text-[#1D1D1F]">
                Titanium frame. Embedded S Pen. 200MP zoom.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuickViewById("samsung-s25-ultra")}
                  className="apple-pill-primary px-5 py-2 text-[14px] cursor-pointer"
                >
                  Quick View
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateToCatalogue({ brand: "Samsung", condition: "All" })
                  }
                  className="apple-pill-outline-light px-5 py-2 text-[14px] cursor-pointer"
                >
                  Shop Samsung
                </button>
              </div>
            </div>
            <div className="relative mt-6 mx-auto w-full max-w-[460px] px-6">
              <img
                src="/images/card-android-ultra.jpg"
                alt="Matte graphite quad-camera flagship Android phone with stylus"
                className="w-full aspect-[4/3] object-cover rounded-t-2xl"
              />
            </div>
          </motion.article>

          {/* Bento Tile 2: 32-Point Certified Pre-Owned (Elevated Dark Card #1D1D1F) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between overflow-hidden bg-[#1D1D1F] pt-10 pb-8 text-center text-[#F5F5F7]"
          >
            <div className="px-6">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-[#2997FF]">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                32-Point Certified
              </div>
              <h3 className="mt-1 font-display text-[30px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.018em] text-white">
                Certified Pre-Owned
              </h3>
              <p className="mt-1.5 text-[17px] text-[#F5F5F7]/90">
                Pristine flagships. Clean IMEI. 6-month MARVEL warranty.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigateToCatalogue({
                      brand: "All",
                      condition: "Certified Pre-Owned",
                    })
                  }
                  className="apple-pill-primary px-5 py-2 text-[14px] cursor-pointer"
                >
                  Browse Pre-Owned
                </button>
                <button
                  type="button"
                  onClick={() => openQuickViewById("iphone-15-pro-cpo")}
                  className="apple-pill-outline-dark px-5 py-2 text-[14px] cursor-pointer"
                >
                  Inspect Report
                </button>
              </div>
            </div>
            <div className="mt-7 mx-auto w-full max-w-[420px] px-6">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/card-preowned-certified.jpg"
                  alt="Two pristine certified pre-owned smartphones next to minimalist box"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </motion.article>

          {/* Bento Tile 3: Genuine Accessories */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between overflow-hidden bg-[#F5F5F7] pt-10 text-center"
          >
            <div className="px-6">
              <h3 className="font-display text-[30px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#1D1D1F]">
                Genuine Accessories
              </h3>
              <p className="mt-1.5 text-[17px] text-[#1D1D1F]">
                Serial-verified ANC earbuds, watches &amp; fast chargers.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigateToCatalogue({
                      brand: "Accessories",
                      condition: "All",
                    })
                  }
                  className="apple-pill-primary px-5 py-2 text-[14px] cursor-pointer"
                >
                  Shop Accessories
                </button>
                <button
                  type="button"
                  onClick={() => openQuickViewById("pro-anc-earbuds")}
                  className="apple-pill-outline-light px-5 py-2 text-[14px] cursor-pointer"
                >
                  View Earbuds
                </button>
              </div>
            </div>
            <div className="mt-6 mx-auto w-full max-w-[460px] px-6">
              <img
                src="/images/card-accessories.jpg"
                alt="Wireless earbuds in open charging case beside brushed aluminum smartwatch"
                className="w-full aspect-[4/3] object-cover rounded-t-2xl"
              />
            </div>
          </motion.article>

          {/* Bento Tile 4: Instant Phone Exchange & Trade-In */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between overflow-hidden bg-[#F5F5F7] pt-10 text-center"
          >
            <div className="px-6">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-[#0066CC]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                Instant Exchange
              </div>
              <h3 className="mt-1 font-display text-[30px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#1D1D1F]">
                Trade In. Upgrade Today.
              </h3>
              <p className="mt-1.5 text-[17px] text-[#1D1D1F]">
                Up to ₹55,000 instant showroom credit for your current phone.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("emi-calculator")}
                  className="apple-pill-primary px-5 py-2 text-[14px] cursor-pointer"
                >
                  Calculate Value
                </button>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-pill-outline-light px-5 py-2 text-[14px]"
                >
                  DM {STORE_CONFIG.instagramHandle}
                </a>
              </div>
            </div>
            <div className="mt-6 mx-auto w-full max-w-[460px] px-6">
              <img
                src="/images/card-iphone-pro-light.jpg"
                alt="Natural titanium pro flagship smartphone"
                className="w-full aspect-[4/3] object-cover rounded-t-2xl"
              />
            </div>
          </motion.article>
        </div>
      </section>
    </div>
  );
}
