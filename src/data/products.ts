export type Category = "laptops" | "desktops" | "mobiles";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  discount: number;
};

export const products: Product[] = [
  { id: "lap-apple-1", name: "MacBook Air M2 - 256GB", brand: "APPLE", category: "laptops", price: 99900, originalPrice: 119900, rating: 4.9, reviews: 3200, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop", badge: "NEW ARRIVAL", discount: 17 },
  { id: "lap-hp-1", name: "HP ProBook 450 G9 - Core i5", brand: "HP", category: "laptops", price: 52500, originalPrice: 75000, rating: 4.6, reviews: 1100, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop", badge: "BESTSELLER", discount: 30 },
  { id: "lap-dell-1", name: "Dell XPS 15 - Core i7", brand: "DELL", category: "laptops", price: 145000, originalPrice: 189000, rating: 4.9, reviews: 2100, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop", badge: "PREMIUM", discount: 23 },
  { id: "lap-lenovo-1", name: "Lenovo ThinkPad X1 Carbon", brand: "LENOVO", category: "laptops", price: 89000, originalPrice: 125000, rating: 4.8, reviews: 856, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop", badge: "BESTSELLER", discount: 29 },
  { id: "lap-samsung-1", name: "Samsung Galaxy Book3 Pro 360", brand: "SAMSUNG", category: "laptops", price: 135000, originalPrice: 175000, rating: 4.5, reviews: 680, image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=400&h=400&fit=crop", badge: "NEW ARRIVAL", discount: 23 },

  { id: "desk-apple-1", name: "Apple iMac 24-inch M3", brand: "APPLE", category: "desktops", price: 159900, originalPrice: 179900, rating: 4.9, reviews: 890, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop", badge: "PREMIUM", discount: 11 },
  { id: "desk-hp-1", name: "HP EliteDesk 800 G9 Tower", brand: "HP", category: "desktops", price: 68000, originalPrice: 85000, rating: 4.7, reviews: 450, image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=400&h=400&fit=crop", badge: "BUSINESS", discount: 20 },
  { id: "desk-dell-1", name: "Dell OptiPlex 7010 SFF", brand: "DELL", category: "desktops", price: 55000, originalPrice: 72000, rating: 4.5, reviews: 320, image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=400&fit=crop", badge: "COMPACT", discount: 24 },
  { id: "desk-lenovo-1", name: "Lenovo ThinkCentre M920 Tiny", brand: "LENOVO", category: "desktops", price: 42000, originalPrice: 55000, rating: 4.4, reviews: 280, image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop", badge: "MINI PC", discount: 23 },

  { id: "mob-apple-1", name: "Apple iPhone 15 Pro Max 256GB", brand: "APPLE", category: "mobiles", price: 159900, originalPrice: 179900, rating: 4.9, reviews: 5200, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop", badge: "#1 PHONE", discount: 11 },
  { id: "mob-samsung-1", name: "Samsung Galaxy S24 Ultra 512GB", brand: "SAMSUNG", category: "mobiles", price: 134900, originalPrice: 154900, rating: 4.8, reviews: 3800, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop", badge: "AI PHONE", discount: 13 },
  { id: "mob-oneplus-1", name: "OnePlus 12 16GB/512GB", brand: "ONEPLUS", category: "mobiles", price: 69999, originalPrice: 74999, rating: 4.7, reviews: 2100, image: "https://images.unsplash.com/photo-1551817958-20204c6e23b3?w=400&h=400&fit=crop", badge: "FLAGSHIP", discount: 7 },
  { id: "mob-xiaomi-1", name: "Xiaomi 14 Pro 256GB", brand: "XIAOMI", category: "mobiles", price: 54999, originalPrice: 59999, rating: 4.5, reviews: 1600, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop", badge: "VALUE", discount: 8 },
];

export const getByCategory = (category: Category) => products.filter(p => p.category === category);
export const getByCategoryBrand = (category: Category, brand: string) => products.filter(p => p.category === category && p.brand.toLowerCase() === brand.toLowerCase());
export const searchProducts = (q: string) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return products.filter(p => [p.name, p.brand, p.category].some(f => f.toLowerCase().includes(s)));
};