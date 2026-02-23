import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4"
          >
            About Asseto
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground leading-tight"
          >
            Redefining Asset
            <br />
            <span className="italic font-normal">Management in Kerala</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 space-y-5 text-muted-foreground text-lg leading-relaxed"
          >
            <p>
              At Asseto, we believe every asset transaction should be transparent, seamless, and premium. Based in Kerala, we specialize in connecting buyers, sellers, and renters with verified, high-quality properties and vehicles.
            </p>
            <p>
              Our dedicated team brings deep market expertise and a commitment to trust — ensuring every deal is backed by thorough verification and personalized service.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 flex items-center justify-center gap-12 md:gap-20"
          >
            {[
              { num: "500+", label: "Assets Managed" },
              { num: "10+", label: "Years Experience" },
              { num: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-display font-bold text-foreground">{stat.num}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
