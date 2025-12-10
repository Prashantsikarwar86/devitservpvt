import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { Link, useNavigate } from "react-router-dom";
import devitLogo from "@/assets/devit-logo.png";

const navItems = [
  { name: "HOT DEALS", href: "/hot-deals" },
  { name: "SHOP ALL", href: "/#products" },
  { name: "BESTSELLERS", href: "/bestsellers" },
  { 
    name: "LAPTOPS", 
    href: "/laptops",
    dropdown: [
      { name: "Apple", href: "/laptops/apple" },
      { name: "Dell", href: "/laptops/dell" },
      { name: "Lenovo", href: "/laptops/lenovo" },
      { name: "HP", href: "/laptops/hp" },
      { name: "Samsung", href: "/laptops/samsung" },
    ]
  },
  { name: "DESKTOPS", href: "/desktops" },
  { 
    name: "MOBILES", 
    href: "/mobiles",
    dropdown: [
      { name: "Apple", href: "/mobiles/apple" },
      { name: "Samsung", href: "/mobiles/samsung" },
      { name: "OnePlus", href: "/mobiles/oneplus" },
      { name: "Xiaomi", href: "/mobiles/xiaomi" },
    ]
  },
  { name: "NEW ARRIVALS", href: "/new-arrivals" },
  { name: "SERVICES", href: "/#services" },
];

const announcements = [
  "DEV IT",

  "   DEV IT",

  "   DEV IT",

  "DEV IT",

  "DEV IT",
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { totalItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scrolling Announcement Bar */}
      <div className="gradient-bg-dark text-primary-foreground py-2 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: [0, -1500] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...announcements, ...announcements].map((text, i) => (
            <span key={i} className="mx-8 text-sm font-medium">
              <span className="text-accent">★</span> {text} <span className="text-accent">★</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass shadow-lg" : "bg-background"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo (moved left) */}
            <Link to="/" className="flex items-center justify-start flex-1">
              <motion.img
                src={devitLogo}
                alt="DevIT Serv"
                className="h-10 md:h-12"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </Link>

            {/* Search (moved center) */}
            <div className="hidden md:flex items-center flex-1 justify-center">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search for Products"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
                  }}
                  className="pl-10 border-b-2 border-t-0 border-x-0 border-primary rounded-none bg-transparent focus-visible:ring-0"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 flex-1 justify-end">
              <Button 
                variant="ghost" 
                size="icon" 
                className="hidden md:flex"
                onClick={() => navigate("/login")}
              >
                <User className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full gradient-bg text-xs text-primary-foreground flex items-center justify-center font-bold"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-6 pb-4">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.href}
                  className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group py-2"
                >
                  {item.name}
                  {item.dropdown && <ChevronDown className="h-3 w-3" />}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.dropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 bg-card shadow-xl rounded-lg overflow-hidden min-w-[180px] z-50"
                    >
                      <div className="p-2">
                        <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">
                          Top Brands
                        </p>
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.href}
                            className="block px-3 py-2 text-sm hover:bg-secondary rounded-md transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border"
            >
              <div className="container mx-auto px-4 py-4">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search for Products" className="pl-10" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} onKeyDown={(e)=>{ if(e.key==="Enter") navigate(`/search?q=${encodeURIComponent(searchQuery)}`); }} />
                </div>
                <nav className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="py-2 text-sm font-medium hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Link
                    to="/login"
                    className="py-2 text-sm font-medium text-primary"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    LOGIN
                  </Link>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};
