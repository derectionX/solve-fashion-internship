import { Navigation } from "@/components/solve/Navigation";
import { Hero } from "@/components/solve/Hero";
import { BrandStatement } from "@/components/solve/BrandStatement";
import { FeaturedCollection } from "@/components/solve/FeaturedCollection";
import { ShopCollection } from "@/components/shop/ShopCollection";
import { CartProvider } from "@/components/shop/CartContext";
import { SectionBoundary } from "@/components/solve/SectionBoundary";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { ChooseYourForm } from "@/components/solve/ChooseYourForm";
import { EditorialCampaign } from "@/components/solve/EditorialCampaign";
import { FinalCta } from "@/components/solve/FinalCta";
import { Footer } from "@/components/solve/Footer";

export default function Home() {
  return (
    <CartProvider>
      <div className="overflow-x-hidden">
        <Navigation />
        <main>
          <SectionBoundary name="Hero">
            <Hero />
          </SectionBoundary>
          <SectionBoundary name="BrandStatement">
            <BrandStatement />
          </SectionBoundary>
          <SectionBoundary name="FeaturedCollection">
            <FeaturedCollection />
          </SectionBoundary>
          <SectionBoundary name="ShopCollection">
            <ShopCollection />
          </SectionBoundary>
          <SectionBoundary name="ChooseYourForm">
            <ChooseYourForm />
          </SectionBoundary>
          <SectionBoundary name="EditorialCampaign">
            <EditorialCampaign />
          </SectionBoundary>
          <SectionBoundary name="FinalCta">
            <FinalCta />
          </SectionBoundary>
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
