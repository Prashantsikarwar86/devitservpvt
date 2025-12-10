import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const PromoSection = () => {
  return (
    <section className="py-16 gradient-bg-dark relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary-foreground"
          >
            <p className="text-lg mb-2 opacity-80">Special Bundle Deal</p>
            <h2 className="font-display font-bold text-5xl md:text-6xl mb-4">
              Buy Any
              <br />
              <span className="text-7xl md:text-8xl">3 for ₹99,999</span>
              <br />
              Only
            </h2>
            <p className="text-lg opacity-80 mb-8 max-w-md">
              Mix and match from our selection of premium laptops, monitors, and accessories. 
              Limited time offer!
            </p>
            <Button
              size="lg"
              className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90 px-10 py-6 text-lg font-semibold"
            >
              SHOP BUNDLES
            </Button>
          </motion.div>

          {/* Product Display */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center gap-4"
          >
            {[
              { color: "from-blue-600 to-blue-800", label: "LAPTOP", icon: "💻" },
              { color: "from-gray-800 to-black", label: "MONITOR", icon: "🖥️" },
              { color: "from-cyan-500 to-teal-600", label: "KEYBOARD", icon: "⌨️" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className={`relative w-28 md:w-36 aspect-[3/4] rounded-2xl bg-gradient-to-b ${item.color} p-4 shadow-2xl`}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 to-transparent" />
                <div className="relative h-full flex flex-col items-center justify-center text-white">
                  <span className="text-5xl mb-2">{item.icon}</span>
                  <p className="text-xs font-medium text-center opacity-80">DEVIT SERV</p>
                  <p className="font-bold text-sm mt-1">{item.label}</p>
                </div>
                {/* Reflection */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-white/10 blur-xl rounded-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
