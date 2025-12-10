import { motion } from "framer-motion";
import { Server, Cloud, Shield, Headphones, Cpu, MonitorSmartphone } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "IT Infrastructure",
    description: "End-to-end IT management, optimization, and seamless system integration for security and performance.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Strategize, migrate, and manage cloud environments whether you're adopting AWS, Azure, or hybrid cloud.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect your digital assets with enterprise-grade security solutions and 24/7 threat monitoring.",
  },
  {
    icon: Headphones,
    title: "IT Support",
    description: "Round-the-clock technical support with rapid response times and expert troubleshooting.",
  },
  {
    icon: Cpu,
    title: "Hardware Solutions",
    description: "Premium laptops, desktops, and accessories from top brands with best-in-class warranties.",
  },
  {
    icon: MonitorSmartphone,
    title: "Digital Workplace",
    description: "Transform your workspace with modern collaboration tools and smart office solutions.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Discover the Art of
            <br />
            <span className="gradient-text">IT Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our solutions have proven efficacy, contain certified components only, and are 100% reliable.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="relative w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mb-6"
              >
                <service.icon className="h-8 w-8 text-primary-foreground" />
              </motion.div>

              {/* Content */}
              <h3 className="font-display font-bold text-xl mb-3 relative">
                {service.title}
              </h3>
              <p className="text-muted-foreground relative">
                {service.description}
              </p>

              {/* Hover Arrow */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="absolute bottom-6 right-6"
              >
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-primary-foreground">→</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-card border-2 border-foreground text-foreground font-display font-semibold rounded-full hover:gradient-bg hover:text-primary-foreground hover:border-transparent transition-all"
          >
            EXPLORE ALL SERVICES
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
