import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard";
import { searchProducts } from "@/data/products";

const SearchContent = () => {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const results = searchProducts(q);
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="font-display font-bold text-2xl">Search: {q}</h1>
      <p className="text-muted-foreground mb-6">{results.length} matches</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};

const SearchPage = () => (
  <CartProvider>
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <SearchContent />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  </CartProvider>
);

export default SearchPage;