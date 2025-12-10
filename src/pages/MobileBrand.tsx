import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { getByCategoryBrand, getByCategory } from "@/data/products";
import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const brandLogo = (brand: string) => {
  const b = brand.toLowerCase();
  if (b === "apple") return "https://fabrikbrands.com/wp-content/uploads/Apple-Logo-History-1.png";
  return `https://logo.clearbit.com/${b}.com`;
};

const Hero = ({ brand }: { brand: string }) => (
  <div className="relative mb-8">
    <motion.div
      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    />
    <div className="relative flex items-center gap-6 p-6" style={{ perspective: "1000px" }}>
      <motion.img
        src={brandLogo(brand)}
        alt={`${brand} logo`}
        className="h-16 w-16 md:h-20 md:w-20 object-contain rounded-xl bg-white shadow-lg"
        initial={{ rotateY: -10, scale: 0.98, opacity: 0 }}
        animate={{ rotateY: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180 }}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />
      <div>
        <h1 className="font-display font-bold text-4xl md:text-5xl mb-2">
          <span className="gradient-text">{brand} Mobiles</span>
        </h1>
        <p className="text-muted-foreground">Latest {brand} smartphones with premium deals and warranties</p>
      </div>
    </div>
  </div>
);

const Scroller = ({ items }: { items: ReturnType<typeof getByCategory> }) => (
  <div className="relative overflow-hidden py-6">
    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
    <div className="flex gap-4 animate-scroll-left">
      {[...items, ...items].map((p) => (
        <motion.div key={`scroll-${p.id}`} whileHover={{ scale: 1.02 }} className="w-[260px] flex-shrink-0">
          <ProductCard {...p} />
        </motion.div>
      ))}
    </div>
  </div>
);

const MobileBrandContent = () => {
  const { brand = "Apple" } = useParams();
  const main = useMemo(() => getByCategoryBrand("mobiles", brand!), [brand]);
  const others = useMemo(() => getByCategory("mobiles").filter((p) => p.brand.toLowerCase() !== brand!.toLowerCase()).slice(0, 12), [brand]);
  

  return (
    <main className="container mx-auto px-4 py-12">
      <Hero brand={brand!} />

      <section className="mb-10">
        <motion.div className="relative h-32 rounded-2xl overflow-hidden">
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: [0.6, 0.8, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background:
                "radial-gradient(ellipse at 25% 30%, hsla(var(--primary),.25), transparent 45%), radial-gradient(ellipse at 75% 70%, hsla(var(--accent),.25), transparent 45%)",
            }}
          />
          <h2 className="relative text-xl font-semibold px-6 pt-6">Featured {brand} Phones</h2>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {main.map((p) => (
          <motion.div key={p.id} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
            <ProductCard {...p} />
          </motion.div>
        ))}
      </motion.div>

      
    </main>
  );
};

const MobileBrandPage = () => (
  <CartProvider>
    <div className="min-h-screen bg-background">
      <Navbar />
      <MobileBrandContent />
      <Footer />
      <CartDrawer />
    </div>
  </CartProvider>
);

export default MobileBrandPage;