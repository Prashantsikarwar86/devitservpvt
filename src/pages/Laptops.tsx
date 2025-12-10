import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

const laptops = [
  {
    id: "l1",
    name: "HP ProBook 450 G9 - Core i5 12th Gen",
    brand: "HP",
    price: 52500,
    originalPrice: 75000,
    rating: 4.6,
    reviews: 1100,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    badge: "BESTSELLER",
    discount: 30,
  },
  {
    id: "l2",
    name: "Lenovo ThinkPad X1 Carbon Gen 10",
    brand: "LENOVO",
    price: 89000,
    originalPrice: 125000,
    rating: 4.8,
    reviews: 856,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop",
    badge: "BESTSELLER",
    discount: 29,
  },
  {
    id: "l3",
    name: "Dell XPS 15 - Intel Core i7 13th Gen",
    brand: "DELL",
    price: 145000,
    originalPrice: 189000,
    rating: 4.9,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop",
    badge: "PREMIUM",
    discount: 23,
  },
  {
    id: "l4",
    name: "ASUS ROG Strix G16 Gaming Laptop",
    brand: "ASUS",
    price: 125000,
    originalPrice: 165000,
    rating: 4.7,
    reviews: 1500,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    badge: "GAMING",
    discount: 24,
  },
  {
    id: "l5",
    name: "Apple MacBook Air M2 - 256GB",
    brand: "APPLE",
    price: 99900,
    originalPrice: 119900,
    rating: 4.9,
    reviews: 3200,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    badge: "NEW ARRIVAL",
    discount: 17,
  },
  {
    id: "l6",
    name: "Samsung Galaxy Book3 Pro 360",
    brand: "SAMSUNG",
    price: 135000,
    originalPrice: 175000,
    rating: 4.5,
    reviews: 680,
    image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=400&h=400&fit=crop",
    badge: "2-IN-1",
    discount: 23,
  },
];

const Laptops = () => {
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
              <motion.div className="absolute -top-10 left-10 w-40 h-40 rounded-full bg-primary/30 blur-2xl" animate={{ x: [0, 20, -10, 0], y: [0, -10, 10, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <motion.div className="absolute bottom-0 right-10 w-36 h-36 rounded-full bg-secondary/30 blur-2xl" animate={{ x: [0, -15, 10, 0], y: [0, 10, -10, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <h1 className="relative font-display font-bold text-4xl md:text-5xl px-6 pt-6">
                <span className="gradient-text">Laptops</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">Premium laptops from top brands with best-in-class warranties</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {laptops.map((product, index) => (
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

export default Laptops;
