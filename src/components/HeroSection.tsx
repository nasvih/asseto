import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.webp";
import heroBgSmall from "@/assets/hero-bg-800.webp";
import { ArrowDown, Building2, Car, MapPin, Key } from "lucide-react";

const stats = [
  { icon: Building2, label: "Properties", value: "200+" },
  { icon: Car, label: "Vehicles", value: "150+" },
  { icon: MapPin, label: "Locations", value: "50+" },
  { icon: Key, label: "Clients Served", value: "500+" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          srcSet={`${heroBgSmall} 800w, ${heroBg} 1600w`}
          sizes="100vw"
          width={1600}
          height={900}
          alt="Premium Kerala property"
          className="w-full h-full object-cover"
          {...{ fetchpriority: "high" }}
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/80 via-surface-dark/60 to-surface-dark/90" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-6 pt-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-primary/15 border border-primary/25 rounded-full px-4 py-1.5 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold text-primary tracking-wider uppercase">
                Kerala's Premium Asset Partner
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-surface-dark-foreground leading-[1.1] tracking-tight"
            >
              Buy. Sell. Rent.
              <br />
              <span className="text-gradient">Premium Assets.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-6 text-lg md:text-xl text-surface-dark-foreground/70 max-w-xl leading-relaxed"
            >
              From premium real estate to verified vehicles — Asseto is your trusted partner for asset resale and rental solutions across Kerala.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                Explore Our Services
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg border border-surface-dark-foreground/20 text-surface-dark-foreground px-8 py-4 text-sm font-semibold hover:bg-surface-dark-foreground/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                Contact Us
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="relative z-10 border-t border-surface-dark-foreground/10"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-surface-dark-foreground/10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 py-6 px-4 md:px-8">
                <stat.icon className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="text-xl md:text-2xl font-bold text-surface-dark-foreground">{stat.value}</p>
                  <p className="text-xs text-surface-dark-foreground/50 uppercase tracking-wider">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-surface-dark-foreground/40 tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 text-surface-dark-foreground/40" />
      </motion.a>
    </section>
  );
};

export default HeroSection;
