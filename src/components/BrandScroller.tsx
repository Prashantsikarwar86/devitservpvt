import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const brands = [
  { name: "Apple", logo: "https://fabrikbrands.com/wp-content/uploads/Apple-Logo-History-1.png" },
  { name: "HP", logo: "https://logo.clearbit.com/hp.com" },
  { name: "Dell", logo: "https://logo.clearbit.com/dell.com" },
  { name: "Lenovo", logo: "https://logo.clearbit.com/lenovo.com" },
  { name: "Samsung", logo: "https://logo.clearbit.com/samsung.com" },
  { name: "ASUS", logo: "https://logo.clearbit.com/asus.com" },
  { name: "Acer", logo: "https://logo.clearbit.com/acer.com" },
  { name: "Microsoft", logo: "https://logo.clearbit.com/microsoft.com" },
  { name: "MSI", logo: "https://logo.clearbit.com/msi.com" },
  { name: "LG", logo: "https://logo.clearbit.com/lg.com" },
  { name: "Razer", logo: "https://logo.clearbit.com/razer.com" },
  { name: "Sony", logo: "https://logo.clearbit.com/sony.com" },
  { name: "OnePlus", logo: "https://logo.clearbit.com/oneplus.com" },
  { name: "Xiaomi", logo: "https://logo.clearbit.com/xiaomi.com" },
  { name: "Google", logo: "https://logo.clearbit.com/google.com" },
];

export const BrandScroller = () => {
  const navigate = useNavigate();
  const dropdownBrands = new Set(["Apple", "Samsung"]);
  return (
    <section className="py-16 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <h2 className="text-center font-display font-bold text-3xl md:text-4xl">
          Shop by <span className="gradient-text">Brand</span>
        </h2>
        <p className="text-center text-muted-foreground mt-2">
          Trusted partners delivering quality technology
        </p>
      </div>
      
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary/60 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary/60 to-transparent z-10 pointer-events-none" />

        {/* Scrolling Container */}
        <div className="flex animate-scroll-left">
          {[...brands, ...brands, ...brands].map((brand, index) => {
            const isDropdown = dropdownBrands.has(brand.name);
            const content = (
              <div className="flex flex-col items-center gap-3 cursor-pointer group">
                <div className={`w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 hover-glow`}>
                  {brand.logo && (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-16 h-16 md:w-20 md:h-20 object-contain"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      crossOrigin="anonymous"
                      onError={(e) => {
                        const span = e.currentTarget.parentElement?.querySelector('span');
                        if (span) (span as HTMLSpanElement).classList.remove('hidden');
                        e.currentTarget.remove();
                      }}
                    />
                  )}
                  <span className="hidden text-foreground font-display font-bold text-lg md:text-xl tracking-tight">
                    {brand.name}
                  </span>
                </div>
                <span className="text-sm font-medium text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  Shop {brand.name}
                </span>
              </div>
            );

            if (isDropdown) {
              return (
                <DropdownMenu key={`${brand.name}-${index}`}>
                  <DropdownMenuTrigger asChild>
                    <motion.button
                      className="flex-shrink-0 mx-3 md:mx-5"
                      whileHover={{ scale: 1.1, y: -8 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {content}
                    </motion.button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onSelect={() => navigate(`/laptops/${brand.name.toLowerCase()}`)}>Laptops</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => navigate(`/mobiles/${brand.name.toLowerCase()}`)}>Mobiles</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }

            return (
              <motion.button
                key={`${brand.name}-${index}`}
                className="flex-shrink-0 mx-3 md:mx-5"
                whileHover={{ scale: 1.1, y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                onClick={() => navigate(`/laptops/${brand.name.toLowerCase()}`)}
              >
                {content}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
