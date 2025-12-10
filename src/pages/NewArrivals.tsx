import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

const newArrivals = [
  {
    id: "n1",
    name: "Apple MacBook Pro 14 M3 Pro",
    brand: "APPLE",
    price: 199900,
    originalPrice: 219900,
    rating: 4.9,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    badge: "NEW",
    discount: 9,
  },
  {
    id: "n2",
    name: "Samsung Galaxy Z Fold 5 - 512GB",
    brand: "SAMSUNG",
    price: 164900,
    originalPrice: 184900,
    rating: 4.7,
    reviews: 450,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    badge: "FOLDABLE",
    discount: 11,
  },
  {
    id: "n3",
    name: "Lenovo Legion Pro 7i Gen 9",
    brand: "LENOVO",
    price: 289000,
    originalPrice: 329000,
    rating: 4.8,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop",
    badge: "GAMING",
    discount: 12,
  },
  {
    id: "n4",
    name: "Microsoft Surface Laptop Studio 2",
    brand: "MICROSOFT",
    price: 215000,
    originalPrice: 249000,
    rating: 4.6,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?w=400&h=400&fit=crop",
    badge: "CREATIVE",
    discount: 14,
  },
  {
    id: "n5",
    name: "OnePlus Open - Foldable Phone",
    brand: "ONEPLUS",
    price: 139999,
    originalPrice: 159999,
    rating: 4.5,
    reviews: 380,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
    badge: "FOLD",
    discount: 13,
  },
  {
    id: "n6",
    name: "Dell Alienware Aurora R16",
    brand: "DELL",
    price: 345000,
    originalPrice: 399000,
    rating: 4.9,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    badge: "BEAST",
    discount: 14,
  },
];

const NewArrivals = () => {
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
              <span className="gradient-text">New Arrivals</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              The latest and greatest tech products just launched
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {newArrivals.map((product, index) => (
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

export default NewArrivals;
