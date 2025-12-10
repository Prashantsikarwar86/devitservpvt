import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BrandScroller } from "@/components/BrandScroller";
import { ProductsSection } from "@/components/ProductsSection";
import { PromoSection } from "@/components/PromoSection";
import { StatsSection } from "@/components/StatsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const Index = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <BrandScroller />
          <ProductsSection />
          <PromoSection />
          <StatsSection />
          <ServicesSection />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
};

export default Index;
