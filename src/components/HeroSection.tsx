import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Premium Kerala property"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-surface-dark/70" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-6"
        >
          Premium Asset Solutions in Kerala
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-surface-dark-foreground leading-tight max-w-4xl mx-auto"
        >
          Trusted Asset Resale
          <br />
          <span className="italic font-normal">&amp; Rental Solutions</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 text-lg md:text-xl text-surface-dark-foreground/80 max-w-2xl mx-auto font-body"
        >
          From premium properties to verified vehicles — we connect you with the finest assets across Kerala.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-3.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Explore Assets
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-surface-dark-foreground/30 text-surface-dark-foreground px-8 py-3.5 text-sm font-semibold hover:bg-surface-dark-foreground/10 transition-colors"
          >
            Contact Us
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-surface-dark-foreground/40 flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-surface-dark-foreground/60" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
