"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BadgeIndianRupee,
  Clock,
  MapPin,
  Phone,
  Repeat,
  ShieldCheck,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { hasConfiguredWhatsApp, STORE_CONFIG } from "@/data/store";
import { useStore } from "@/context/StoreContext";

const TRUST_CARDS = [
  {
    icon: ShieldCheck,
    title: "32-Point Certified Pre-Owned",
    description:
      "Every pre-owned smartphone undergoes 32 hardware, display uniformity, True Tone, Face ID, and battery cycle checks before display.",
  },
  {
    icon: BadgeIndianRupee,
    title: "No Cost EMI in Kerala",
    description:
      "Split your flagship purchase into 3, 6, 9, or 12 monthly payments across major Indian credit & debit cards with transparent terms.",
  },
  {
    icon: Repeat,
    title: "Instant Exchange & Upgrade",
    description:
      "Get up to ₹55,000 instant credit for your current phone in 5 minutes with complimentary showroom data transfer.",
  },
  {
    icon: Sparkles,
    title: "Official GST Invoice & Warranty",
    description:
      "Sealed Indian retail stock with official manufacturer warranty, plus 6-month MARVEL store warranty on certified pre-owned units.",
  },
] as const;

export function StorefrontAndFooter() {
  const { navigateToCatalogue, triggerStoreInquiry } = useStore();
  const whatsAppConfigured = hasConfiguredWhatsApp();

  const handleShowroomInquiry = () => {
    triggerStoreInquiry(
      `Hello ${STORE_CONFIG.name} (${STORE_CONFIG.city}),\nI'd like to check current smartphone stock availability and visit your showroom at ${STORE_CONFIG.addressLine}.`
    );
  };

  return (
    <>
      {/* Trust Pillars + Showroom Card */}
      <section
        id="showroom"
        aria-label="Why MARVEL store and Showroom Details"
        className="w-full bg-white py-14 sm:py-20 border-t border-[#D2D2D7]/50"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6E6E73]">
              The MARVEL store Standard
            </p>
            <h2 className="mt-1.5 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1D1D1F]">
              Built on trust across Kerala.
            </h2>
          </div>

          {/* 4 Trust Cards */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-[22px] bg-[#F5F5F7] p-6"
                >
                  <Icon
                    className="h-6 w-6 text-[#0071E3]"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.2] tracking-[-0.012em] text-[#1D1D1F]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#6E6E73]">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Showroom Location & Logo Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#D2D2D7] lg:grid-cols-12"
          >
            {/* Dark Brand Stage displaying clean white MARVEL store logo */}
            <div className="flex flex-col items-center justify-center bg-[#1D1D1F] p-10 text-center text-white lg:col-span-5">
              <img
                src="/images/marvel-store-logo-white.png"
                alt="MARVEL store official shield logo"
                className="h-auto w-[210px] sm:w-[240px] object-contain"
              />
              <p className="mt-5 max-w-[280px] text-[14px] leading-[1.45] text-[#F5F5F7]/75">
                Experience flagship cameras, compare finishes side by side, and
                verify 32-point pre-owned diagnostics in person.
              </p>
            </div>

            {/* Light Kerala Branch Info */}
            <div className="flex flex-col justify-between bg-[#F5F5F7] p-8 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#0066CC]">
                  Visit Our Showroom
                </p>
                <h3 className="mt-1.5 font-display text-[26px] sm:text-[32px] font-semibold leading-[1.12] tracking-[-0.018em] text-[#1D1D1F]">
                  {STORE_CONFIG.name} · {STORE_CONFIG.city}, {STORE_CONFIG.state}
                </h3>

                <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D1D1F]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <dt className="text-[12px] font-medium text-[#6E6E73]">
                        Showroom Address
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-medium text-[#1D1D1F]">
                        {STORE_CONFIG.addressLine}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D1D1F]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <dt className="text-[12px] font-medium text-[#6E6E73]">
                        Opening Hours
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-medium text-[#1D1D1F]">
                        {STORE_CONFIG.hours}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <InstagramIcon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D1D1F]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <dt className="text-[12px] font-medium text-[#6E6E73]">
                        Instagram &amp; Direct DM
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-medium">
                        <a
                          href={STORE_CONFIG.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0066CC] hover:underline"
                        >
                          {STORE_CONFIG.instagramHandle}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D1D1F]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <dt className="text-[12px] font-medium text-[#6E6E73]">
                        WhatsApp &amp; Phone Desk
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-medium text-[#1D1D1F]">
                        {STORE_CONFIG.phoneDisplay
                          ? STORE_CONFIG.phoneDisplay
                          : `Direct via ${STORE_CONFIG.instagramHandle} DM`}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleShowroomInquiry}
                  className="apple-pill-primary gap-2 px-6 py-2.5 text-[14px] cursor-pointer"
                >
                  <span>
                    {whatsAppConfigured
                      ? "Message on WhatsApp"
                      : "Copy & Message on Instagram"}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-pill-outline-light gap-1.5 px-6 py-2.5 text-[14px]"
                >
                  <InstagramIcon className="h-4 w-4" strokeWidth={1.5} />
                  <span>Follow {STORE_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Apple-style Multi-Column Footer */}
      <footer className="w-full border-t border-[#D2D2D7] bg-[#F5F5F7] text-[#6E6E73]">
        <div className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6">
          {/* Footnote Disclaimers */}
          <div className="space-y-2 border-b border-[#D2D2D7] pb-6 text-[12px] leading-[1.45] text-[#6E6E73]">
            <p>
              *Listed INR prices include applicable GST. No Cost EMI options (3
              to 12 months) are subject to bank card eligibility and showroom
              verification at {STORE_CONFIG.name}, {STORE_CONFIG.state}.
            </p>
            <p>
              †Trade-in values up to ₹55,000 depend on device model, storage,
              battery health, and physical diagnostic grade verified at our
              showroom counter.
            </p>
          </div>

          {/* Multi-Column Links */}
          <div className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-4 text-[12px]">
            <div>
              <h4 className="font-semibold text-[#1D1D1F]">Shop Flagships</h4>
              <ul className="mt-2.5 space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalogue({ brand: "iPhone", condition: "All" })
                    }
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    iPhone Lineup
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalogue({
                        brand: "Samsung",
                        condition: "All",
                      })
                    }
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    Samsung Galaxy Ultra
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalogue({
                        brand: "OnePlus",
                        condition: "All",
                      })
                    }
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    OnePlus Flagships
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalogue({ brand: "Pixel", condition: "All" })
                    }
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    Google Pixel Series
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F]">
                Pre-Owned &amp; Gear
              </h4>
              <ul className="mt-2.5 space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalogue({
                        brand: "All",
                        condition: "Certified Pre-Owned",
                      })
                    }
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    32-Point Certified Phones
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalogue({
                        brand: "Accessories",
                        condition: "All",
                      })
                    }
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    Genuine Accessories
                  </button>
                </li>
                <li>
                  <a
                    href="#emi-calculator"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    No Cost EMI Calculator
                  </a>
                </li>
                <li>
                  <a
                    href="#emi-calculator"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    Trade-In Estimator
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F]">
                Showroom Updates
              </h4>
              <ul className="mt-2.5 space-y-2">
                <li>
                  <a
                    href="#reels"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    Latest Reels ({STORE_CONFIG.instagramHandle})
                  </a>
                </li>
                <li>
                  <a
                    href="#showroom"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    32-Point Warranty Standard
                  </a>
                </li>
                <li>
                  <a
                    href="#showroom"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    {STORE_CONFIG.city} Branch Hours
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F]">
                Connect with MARVEL store
              </h4>
              <ul className="mt-2.5 space-y-2">
                <li>
                  <a
                    href={STORE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0066CC] hover:underline"
                  >
                    Instagram {STORE_CONFIG.instagramHandle}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleShowroomInquiry}
                    className="text-left hover:text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    Direct Showroom Inquiry
                  </button>
                </li>
                <li>
                  <span>{STORE_CONFIG.addressLine}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Brand Row */}
          <div className="flex flex-col gap-4 border-t border-[#D2D2D7] pt-5 sm:flex-row sm:items-center sm:justify-between text-[12px]">
            <div className="flex items-center gap-3">
              <img
                src="/images/marvel-store-logo-dark.png"
                alt="MARVEL store"
                className="h-7 w-auto object-contain"
              />
              <span>
                © {new Date().getFullYear()} {STORE_CONFIG.name}. All rights
                reserved.
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span>{STORE_CONFIG.state}, India</span>
              <span aria-hidden="true">|</span>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0066CC] hover:underline"
              >
                {STORE_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
