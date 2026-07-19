import HeroCarousel from "@/components/HeroCarousel";
import AnnouncementsTicker from "@/components/AnnouncementsTicker";
import AboutSection from "@/components/AboutSection";
import ChevronDivider from "@/components/ChevronDivider";
import KeyOfferings from "@/components/KeyOfferings";
import NewsSection from "@/components/NewsSection";
import Personas from "@/components/Personas";
import LinksAndPartners from "@/components/LinksAndPartners";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export default function Home() {
  return (
    <SkeletonLoading>
      <a
        href="#main-content"
        className="skip-link sr-only focus:not-sr-only fixed left-2 top-2 z-[100] -translate-y-24 rounded-sm bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 transition-transform"
      >
        Skip to main content
      </a>
      <main id="main-content" className="flex-1">
        <HeroCarousel />
        <AnnouncementsTicker />
        <AboutSection />
        <ChevronDivider />
        <KeyOfferings />
        <NewsSection />
        <Personas />
        <LinksAndPartners />
      </main>
    </SkeletonLoading>
  );
}
