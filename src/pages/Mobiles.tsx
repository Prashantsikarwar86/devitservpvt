import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

const mobiles = [
  {
    id: "m1",
    name: "Apple iPhone 15 Pro Max - 256GB",
    brand: "APPLE",
    price: 159900,
    originalPrice: 179900,
    rating: 4.9,
    reviews: 5200,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
    badge: "FLAGSHIP",
    discount: 11,
  },
  {
    id: "m2",
    name: "Samsung Galaxy S24 Ultra - 512GB",
    brand: "SAMSUNG",
    price: 134900,
    originalPrice: 154900,
    rating: 4.8,
    reviews: 3800,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    badge: "AI PHONE",
    discount: 13,
  },
  {
    id: "m3",
    name: "OnePlus 12 - 16GB RAM, 512GB",
    brand: "ONEPLUS",
    price: 69999,
    originalPrice: 79999,
    rating: 4.7,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
    badge: "PERFORMANCE",
    discount: 13,
  },
  {
    id: "m4",
    name: "Xiaomi 14 Pro - 12GB RAM",
    brand: "XIAOMI",
    price: 59999,
    originalPrice: 69999,
    rating: 4.5,
    reviews: 1500,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    badge: "VALUE",
    discount: 14,
  },
  {
    id: "m5",
    name: "Google Pixel 8 Pro - 256GB",
    brand: "GOOGLE",
    price: 89999,
    originalPrice: 106999,
    rating: 4.6,
    reviews: 1800,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop",
    badge: "CAMERA",
    discount: 16,
  },
  {
    id: "m6",
    name: "Nothing Phone (2) - 256GB",
    brand: "NOTHING",
    price: 44999,
    originalPrice: 49999,
    rating: 4.4,
    reviews: 980,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
    badge: "UNIQUE",
    discount: 10,
  },
];

const Mobiles = () => {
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
                    "radial-gradient(ellipse at 30% 30%, hsla(var(--primary),.25), transparent 45%), radial-gradient(ellipse at 70% 70%, hsla(var(--accent),.25), transparent 45%)",
                }}
              />
              <motion.div className="absolute -top-8 left-8 w-40 h-40 rounded-full bg-primary/30 blur-2xl" animate={{ x: [0, 20, -10, 0], y: [0, -10, 10, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <motion.div className="absolute bottom-0 right-14 w-36 h-36 rounded-full bg-secondary/30 blur-2xl" animate={{ x: [0, -15, 10, 0], y: [0, 10, -10, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <h1 className="relative font-display font-bold text-4xl md:text-5xl px-6 pt-6">
                <span className="gradient-text">Mobile Phones</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">Latest smartphones from top brands with amazing deals</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mobiles.map((product, index) => (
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

export default Mobiles;
