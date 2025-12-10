import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "1",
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
    id: "2",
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
    id: "3",
    name: "Dell XPS 15 - Intel Core i7 13th Gen",
    brand: "DELL",
    price: 145000,
    originalPrice: 189000,
    rating: 4.9,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop",
    badge: "BESTSELLER",
    discount: 23,
  },
  {
    id: "4",
    name: "ASUS ROG Strix G16 Gaming Laptop",
    brand: "ASUS",
    price: 125000,
    originalPrice: 165000,
    rating: 4.7,
    reviews: 1500,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    badge: "BESTSELLER",
    discount: 24,
  },
  {
    id: "5",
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
    id: "6",
    name: "Samsung Galaxy Book3 Pro 360",
    brand: "SAMSUNG",
    price: 135000,
    originalPrice: 175000,
    rating: 4.5,
    reviews: 680,
    image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=400&h=400&fit=crop",
    badge: "NEW ARRIVAL",
    discount: 23,
  },
  {
    id: "7",
    name: "Microsoft Surface Pro 9 - i7/16GB",
    brand: "MICROSOFT",
    price: 145000,
    originalPrice: 185000,
    rating: 4.6,
    reviews: 920,
    image: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?w=400&h=400&fit=crop",
    badge: "BESTSELLER",
    discount: 22,
  },
  {
    id: "8",
    name: "Acer Predator Helios 300 Gaming",
    brand: "ACER",
    price: 115000,
    originalPrice: 155000,
    rating: 4.4,
    reviews: 1250,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
    badge: "HOT DEAL",
    discount: 26,
  },
];

const tabs = ["BESTSELLERS", "NEW ARRIVALS", "LAPTOPS", "DESKTOPS"];

export const ProductsSection = () => {
  const [activeTab, setActiveTab] = useState("BESTSELLERS");

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2 font-display font-semibold text-lg transition-colors ${
                  activeTab === tab
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 gradient-bg"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            className="px-12 py-6 font-semibold border-2 hover:gradient-bg hover:text-primary-foreground hover:border-transparent transition-all"
          >
            VIEW ALL
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
