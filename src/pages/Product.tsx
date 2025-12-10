import { CartProvider, useCart } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { motion } from "framer-motion";
import { Star, Minus, Plus } from "lucide-react";
import { useLocation, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface ProductState {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  discount: number;
}

const ProductContent = () => {
  const { state } = useLocation();
  const { id: routeId } = useParams();
  const product = (state as ProductState) || null;
  const { addToCart, updateQuantity, setIsCartOpen } = useCart();

  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-2xl font-display font-bold">Product not found</h1>
        <p className="text-muted-foreground mt-2">ID: {routeId}</p>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      brand: product.brand,
    });
    updateQuantity(product.id, qty);
    setIsCartOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-card border rounded-2xl p-6"
        >
          <div className="relative">
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-md">
                {product.badge}
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-square object-contain"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide">{product.brand}</p>
            <h1 className="font-display font-bold text-3xl md:text-4xl">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviews.toLocaleString()} Reviews)</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-3xl text-primary">₹{product.price.toLocaleString()}</span>
            <span className="text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
            <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-md">{product.discount}% OFF</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-full">
              <Button variant="ghost" size="icon" onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4">{qty}</span>
              <Button variant="ghost" size="icon" onClick={() => setQty(qty + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button size="lg" className="px-10 py-6 gradient-bg text-primary-foreground font-semibold" onClick={handleAdd}>
              ADD TO CART
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

import { useState } from "react";

const Product = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <ProductContent />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
};

export default Product;