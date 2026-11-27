import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import finosPhoto from "@/assets/finos.webp";

const FounderSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative rounded-2xl overflow-hidden w-full max-w-md aspect-[5/6]">
              <img
                width={720}
                height={1080}
                src={finosPhoto}
                alt="Finos Arangadan - Founder of Asseto"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/40 via-transparent to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-5 right-0 md:right-4 bg-background rounded-xl shadow-2xl px-6 py-4 border border-border"
            >
              <p className="text-3xl font-bold text-foreground">15+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Years of Expertise</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">
              Meet the Founder
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 leading-tight">
              Finos{" "}
              <span className="text-gradient">Arangadan</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-base leading-relaxed">
              Finos Arangadan is a seasoned real estate expert with over 15 years of experience in property reselling and rentals. In addition to real estate, he also specializes in car reselling and rental services, delivering trusted, reliable solutions to his clients.
            </p>
            <p className="mt-4 text-muted-foreground text-base leading-relaxed">
              His deep understanding of Kerala's asset market and commitment to transparency have made Asseto a trusted name across the region.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                { label: "Real Estate", desc: "Resale & Rental" },
                { label: "Automobiles", desc: "Resale & Rental" },
                { label: "Verified Assets", desc: "100% Transparent" },
                { label: "Client-First", desc: "Personalized Service" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="bg-secondary/50 rounded-xl p-4 border border-border"
                >
                  <p className="text-sm font-bold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
