import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";

const hotDeals = [
  {
    id: "h1",
    name: "HP ProBook 450 G9 - Core i5 12th Gen",
    brand: "HP",
    price: 52500,
    originalPrice: 75000,
    rating: 4.6,
    reviews: 1100,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    badge: "30% OFF",
    discount: 30,
  },
  {
    id: "h2",
    name: "Lenovo ThinkPad X1 Carbon Gen 10",
    brand: "LENOVO",
    price: 89000,
    originalPrice: 125000,
    rating: 4.8,
    reviews: 856,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop",
    badge: "29% OFF",
    discount: 29,
  },
  {
    id: "h3",
    name: "Acer Predator Helios 300 Gaming",
    brand: "ACER",
    price: 115000,
    originalPrice: 155000,
    rating: 4.4,
    reviews: 1250,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
    badge: "26% OFF",
    discount: 26,
  },
  {
    id: "h4",
    name: "ASUS ROG Strix G16 Gaming Laptop",
    brand: "ASUS",
    price: 125000,
    originalPrice: 165000,
    rating: 4.7,
    reviews: 1500,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    badge: "24% OFF",
    discount: 24,
  },
  {
    id: "h5",
    name: "Dell OptiPlex 7010 SFF Desktop",
    brand: "DELL",
    price: 55000,
    originalPrice: 72000,
    rating: 4.5,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=400&fit=crop",
    badge: "24% OFF",
    discount: 24,
  },
  {
    id: "h6",
    name: "Samsung Galaxy Book3 Pro 360",
    brand: "SAMSUNG",
    price: 135000,
    originalPrice: 175000,
    rating: 4.5,
    reviews: 680,
    image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=400&h=400&fit=crop",
    badge: "23% OFF",
    discount: 23,
  },
];

const HotDeals = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Flame className="h-10 w-10 text-destructive animate-pulse" />
              <h1 className="font-display font-bold text-4xl md:text-5xl">
                <span className="gradient-text">Hot Deals</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Limited time offers with massive discounts - grab them before they're gone!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {hotDeals.map((product, index) => (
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

export default HotDeals;
