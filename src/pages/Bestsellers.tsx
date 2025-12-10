import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

const bestsellers = [
  {
    id: "b1",
    name: "HP ProBook 450 G9 - Core i5 12th Gen",
    brand: "HP",
    price: 52500,
    originalPrice: 75000,
    rating: 4.6,
    reviews: 1100,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    badge: "TOP SELLER",
    discount: 30,
  },
  {
    id: "b2",
    name: "Apple iPhone 15 Pro Max - 256GB",
    brand: "APPLE",
    price: 159900,
    originalPrice: 179900,
    rating: 4.9,
    reviews: 5200,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
    badge: "#1 PHONE",
    discount: 11,
  },
  {
    id: "b3",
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
    id: "b4",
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
    id: "b5",
    name: "Apple MacBook Air M2 - 256GB",
    brand: "APPLE",
    price: 99900,
    originalPrice: 119900,
    rating: 4.9,
    reviews: 3200,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    badge: "MOST LOVED",
    discount: 17,
  },
  {
    id: "b6",
    name: "ASUS ROG Strix G16 Gaming Laptop",
    brand: "ASUS",
    price: 125000,
    originalPrice: 165000,
    rating: 4.7,
    reviews: 1500,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    badge: "GAMER PICK",
    discount: 24,
  },
];

const Bestsellers = () => {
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
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              <span className="gradient-text">Bestsellers</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Our most popular products loved by thousands of customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bestsellers.map((product, index) => (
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

export default Bestsellers;
