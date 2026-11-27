import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ctaBg from "@/assets/cta-bg.webp";

const CTABanner = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <img src={ctaBg} alt="Kerala landscape" width={1600} height={900} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-surface-dark/80" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-surface-dark-foreground leading-tight">
            Ready to Find Your
            <br />
            <span className="text-gradient">Perfect Asset?</span>
          </h2>
          <p className="mt-6 text-surface-dark-foreground/60 text-lg">
            Whether it's a dream home, a prime plot, or a reliable vehicle — we're here to make it happen.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              Talk to Our Team
            </a>
            <a
              href="tel:+919744417999"
              className="inline-flex items-center justify-center rounded-lg border border-surface-dark-foreground/20 text-surface-dark-foreground px-8 py-4 text-sm font-semibold hover:bg-surface-dark-foreground/10 transition-all duration-300"
            >
              Call +91 97444 17999
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
