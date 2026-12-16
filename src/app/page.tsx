import { FeaturesGrid } from "@/components/marketing/features-grid";
import { HeroSection } from "@/components/marketing/hero-section";
import { PricingSection } from "@/components/marketing/pricing-section";
import { Navbar } from "@/components/marketing/navbar";
import { SiteFooter } from "@/components/marketing/site-footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />

        <div className="container-app">
          <FeaturesGrid />
          <PricingSection />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
