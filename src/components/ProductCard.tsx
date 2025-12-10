import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { Link } from "react-router-dom";

interface ProductCardProps {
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

export const ProductCard = ({
  id,
  name,
  brand,
  price,
  originalPrice,
  rating,
  reviews,
  image,
  badge,
  discount,
}: ProductCardProps) => {
  const { addToCart } = useCart();

  const brandLogo = (b: string) => {
    const key = b.toLowerCase();
    if (key === "apple") return "https://fabrikbrands.com/wp-content/uploads/Apple-Logo-History-1.png";
    return `https://logo.clearbit.com/${key}.com`;
  };

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      brand,
      price,
      originalPrice,
      image,
    });
    toast.success(`${name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group relative bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-md">
            {badge}
          </span>
        </div>
      )}

      {/* Wishlist Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Heart className="h-5 w-5 text-foreground" />
      </motion.button>

      <Link to={`/product/${id}`} state={{ id, name, brand, price, originalPrice, rating, reviews, image, badge, discount }}>
        <div className="relative aspect-square p-6 bg-gradient-to-br from-secondary/50 to-background">
          <div className="absolute top-4 left-4 z-10">
            <div className="flex items-center gap-2 rounded-xl bg-white/90 backdrop-blur px-3 py-2 shadow">
              <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center overflow-hidden">
                <img
                  src={brandLogo(brand)}
                  alt={`${brand} logo`}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
                  {brand}
                </p>
                <h3 className="text-sm font-display font-semibold line-clamp-1">
                  {name}
                </h3>
              </div>
            </div>
          </div>
          <motion.img
            src={image}
            alt={name}
            className="w-full h-full object-contain"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          {/* 3D Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>

      {/* Discount Badge */}
      <div className="absolute bottom-[45%] left-4">
        <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-md">
          {discount}% OFF
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <Link to={`/product/${id}`} state={{ id, name, brand, price, originalPrice, rating, reviews, image, badge, discount }}>
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              ({reviews.toLocaleString()} Reviews)
            </span>
          </div>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="font-display font-bold text-xl text-primary">
            ₹{price.toLocaleString()}
          </span>
          <span className="text-sm text-muted-foreground line-through">
            ₹{originalPrice.toLocaleString()}
          </span>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          className="w-full gradient-bg-dark text-primary-foreground font-semibold group/btn"
        >
          <ShoppingCart className="h-4 w-4 mr-2 group-hover/btn:animate-bounce" />
          ADD TO CART
        </Button>
      </div>
    </motion.div>
  );
};
