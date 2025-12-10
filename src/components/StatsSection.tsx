import { motion } from "framer-motion";
import { TrendingUp, Users, RefreshCw, Wrench } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "35%",
    label: "CLIENTS",
    description: "Global companies invest in intelligent and innovative asset management.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: TrendingUp,
    value: "86%",
    label: "EXPERTISE",
    description: "CEOs/CTOs defining the recycling and management process of devices.",
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: RefreshCw,
    value: "56%",
    label: "IMPLEMENTATION",
    description: "Reducing efforts of finding the right vendor for device replacement.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Wrench,
    value: "2.5M",
    label: "DEVICES MANAGED",
    description: "Millions of devices sourced, managed, recycled, and refurbished.",
    color: "from-purple-500 to-pink-500",
  },
];

export const StatsSection = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Our Impact in <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Delivering excellence across IT infrastructure management
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative bg-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Top Gradient Line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color}`} />

              {/* Icon */}
              <div className="flex items-center gap-2 mb-4">
                <stat.icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </span>
              </div>

              {/* Value */}
              <motion.div
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                <span className="font-display font-bold text-5xl gradient-text">
                  {stat.value}
                </span>
              </motion.div>

              {/* Description */}
              <p className="text-sm text-muted-foreground">
                {stat.description}
              </p>

              {/* Arrow Indicator */}
              <div className={`absolute bottom-4 right-4 w-8 h-8 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity`}>
                <span className="text-white text-lg">↗</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
