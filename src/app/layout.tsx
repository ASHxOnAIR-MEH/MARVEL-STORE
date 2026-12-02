import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/store";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STORE_CONFIG.name} — Flagship & Certified Pre-Owned Smartphones | Kerala`,
  description:
    "Shop brand-new iPhone, Samsung, OnePlus, Pixel flagships, 32-point certified pre-owned phones, genuine accessories, and No Cost EMI at MARVEL store in Kerala.",
  openGraph: {
    title: `${STORE_CONFIG.name} — Kerala's Flagship Smartphone Showroom`,
    description:
      "Brand-new flagships, 32-point certified pre-owned devices, No Cost EMI, and instant trade-in in Kerala. Follow @_marvel_store__.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-[#1D1D1F] antialiased selection:bg-[#0071E3] selection:text-white">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
