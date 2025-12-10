import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

const desktops = [
  {
    id: "d1",
    name: "HP EliteDesk 800 G9 Tower",
    brand: "HP",
    price: 68000,
    originalPrice: 85000,
    rating: 4.7,
    reviews: 450,
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=400&h=400&fit=crop",
    badge: "BUSINESS",
    discount: 20,
  },
  {
    id: "d2",
    name: "Dell OptiPlex 7010 SFF Desktop",
    brand: "DELL",
    price: 55000,
    originalPrice: 72000,
    rating: 4.5,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=400&fit=crop",
    badge: "COMPACT",
    discount: 24,
  },
  {
    id: "d3",
    name: "Apple iMac 24-inch M3",
    brand: "APPLE",
    price: 159900,
    originalPrice: 179900,
    rating: 4.9,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    badge: "PREMIUM",
    discount: 11,
  },
  {
    id: "d4",
    name: "Lenovo ThinkCentre M920 Tiny",
    brand: "LENOVO",
    price: 42000,
    originalPrice: 55000,
    rating: 4.4,
    reviews: 280,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
    badge: "MINI PC",
    discount: 24,
  },
  {
    id: "d5",
    name: "ASUS ROG Strix GT35 Gaming PC",
    brand: "ASUS",
    price: 245000,
    originalPrice: 299000,
    rating: 4.8,
    reviews: 520,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    badge: "GAMING",
    discount: 18,
  },
  {
    id: "d6",
    name: "MSI MEG Trident X Gaming Desktop",
    brand: "MSI",
    price: 189000,
    originalPrice: 235000,
    rating: 4.6,
    reviews: 340,
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=400&fit=crop",
    badge: "RGB",
    discount: 20,
  },
];

const Desktops = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="relative h-40 rounded-2xl overflow-hidden mb-4">
              <motion.div
                className="absolute inset-0"
                animate={{ opacity: [0.6, 0.8, 0.6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background:
                    "radial-gradient(ellipse at 25% 30%, hsla(var(--primary),.25), transparent 45%), radial-gradient(ellipse at 75% 70%, hsla(var(--secondary),.25), transparent 45%)",
                }}
              />
              <motion.div className="absolute -top-8 left-8 w-40 h-40 rounded-full bg-primary/30 blur-2xl" animate={{ x: [0, 20, -10, 0], y: [0, -10, 10, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <motion.div className="absolute bottom-0 right-14 w-36 h-36 rounded-full bg-accent/30 blur-2xl" animate={{ x: [0, -15, 10, 0], y: [0, 10, -10, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <h1 className="relative font-display font-bold text-4xl md:text-5xl px-6 pt-6">
                <span className="gradient-text">Desktops</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">High-performance desktop computers for work and gaming</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {desktops.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
};

export default Desktops;
