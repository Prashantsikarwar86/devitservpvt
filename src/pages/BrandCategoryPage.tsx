import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useParams } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";
import { getByCategoryBrand, getByCategory } from "@/data/products";

const BrandCategoryContent = () => {
  const { category, brand } = useParams();
  const cat = (category as "laptops" | "mobiles") || "laptops";
  const items = getByCategoryBrand(cat, (brand || "")).length > 0 ? getByCategoryBrand(cat, brand!) : getByCategory(cat);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-6">
        <div className="relative h-32 rounded-2xl overflow-hidden mb-4">
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: [0.6, 0.8, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background:
                "radial-gradient(ellipse at 20% 30%, hsla(var(--primary),.25), transparent 45%), radial-gradient(ellipse at 80% 70%, hsla(var(--accent),.25), transparent 45%)",
            }}
          />
          <h1 className="relative font-display font-bold text-3xl px-6 pt-6">
            {(brand || "All").toUpperCase()} {cat.toUpperCase()}
          </h1>
        </div>
        <p className="text-muted-foreground">Explore curated {cat} from top brands</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {items.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};

const BrandCategoryPage = () => (
  <CartProvider>
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <BrandCategoryContent />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  </CartProvider>
);

export default BrandCategoryPage;