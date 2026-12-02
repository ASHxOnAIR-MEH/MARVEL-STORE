import { Navbar } from "@/components/Navbar";
import { HeroSections } from "@/components/HeroSections";
import { InstagramReelsPlayer } from "@/components/InstagramReelsPlayer";
import { MobileCatalogue } from "@/components/MobileCatalogue";
import { EmiCalculator } from "@/components/EmiCalculator";
import { InquiryBagDrawer } from "@/components/InquiryBagDrawer";
import { StorefrontAndFooter } from "@/components/StorefrontAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1D1F]">
      <Navbar />
      <main className="flex-1">
        <HeroSections />
        <InstagramReelsPlayer />
        <MobileCatalogue />
        <EmiCalculator />
        <StorefrontAndFooter />
      </main>
      <InquiryBagDrawer />
    </div>
  );
}
