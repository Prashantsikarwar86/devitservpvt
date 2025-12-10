import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    title: "Smart Laptops Too!",
    subtitle: "Not Just Smartphones, We've Got",
    discount: "70",
    cta: "Explore Now",
    link: "/laptops",
    bgColor: "from-green-900/90 to-green-950/95",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Premium Desktops",
    subtitle: "Power Your Workspace With",
    discount: "50",
    cta: "Shop Desktops",
    link: "/desktops",
    bgColor: "from-blue-900/90 to-blue-950/95",
    image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Latest Smartphones",
    subtitle: "Upgrade Your Mobile Experience",
    discount: "40",
    cta: "Shop Mobiles",
    link: "/mobiles",
    bgColor: "from-purple-900/90 to-purple-950/95",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=600&fit=crop",
  },
];

export const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  const goToSlide = (index: number) => {
    setCurrent(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const nextSlide = () => goToSlide((current + 1) % slides.length);
  const prevSlide = () => goToSlide((current - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Images Scroller - 3D Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 flex animate-scroll-bg">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="flex-shrink-0 w-full h-full opacity-20"
              style={{
                backgroundImage: `url(https://images.unsplash.com/photo-${
                  i % 2 === 0 ? "1496181133206-80ce9b88a853" : "1517336714731-489689fd1ca8"
                }?w=1920&h=1080&fit=crop)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 bg-gradient-to-r ${slides[current].bgColor}`}
        >
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="grid lg:grid-cols-2 gap-8 items-center w-full">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-primary-foreground"
              >
                <p className="text-lg md:text-xl opacity-80 mb-2">{slides[current].subtitle}</p>
                <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl mb-4">
                  {slides[current].title}
                </h1>
                <p className="text-2xl md:text-3xl mb-6">
                  at up to <span className="text-accent font-bold">{slides[current].discount}% Off</span>
                </p>
                <Link to={slides[current].link}>
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-semibold"
                  >
                    {slides[current].cta}
                  </Button>
                </Link>
              </motion.div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="hidden lg:flex justify-center items-center"
                style={{ perspective: "1000px" }}
              >
                <motion.img
                  src={slides[current].image}
                  alt={slides[current].title}
                  className="w-full max-w-md rounded-2xl shadow-2xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  style={{ transformStyle: "preserve-3d" }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/20 hover:bg-background/40 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-foreground transition-all z-10"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/20 hover:bg-background/40 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-foreground transition-all z-10"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === index ? "bg-accent w-8" : "bg-primary-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};
