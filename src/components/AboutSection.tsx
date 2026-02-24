import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import propertyResale from "@/assets/property-resale.jpg";
import finosPhoto from "@/assets/finos.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section id="about" className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image */}
          <motion.div variants={item} className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src={propertyResale}
                alt="Premium Kerala property"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/30 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 -right-6 md:right-8 bg-background rounded-xl shadow-2xl p-5 border border-border"
            >
              <p className="text-3xl font-bold text-foreground">15+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Years of Expertise</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.span variants={item} className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">
              About Asseto
            </motion.span>

            <motion.h2 variants={item} className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 leading-tight">
              Premium Asset Management,{" "}
              <span className="text-gradient">Rooted in Kerala</span>
            </motion.h2>

            <motion.p variants={item} className="mt-6 text-muted-foreground text-base leading-relaxed">
              Asseto is not just a marketplace — we are your trusted asset partner. Whether you're looking to buy your dream home, sell a property, rent a vehicle, or invest in land, we ensure every transaction is backed by thorough verification, market expertise, and personalized guidance.
            </motion.p>

            <motion.p variants={item} className="mt-4 text-muted-foreground text-base leading-relaxed">
              Based in Kerala, we understand the local market deeply. Our team works to bridge buyers and sellers with transparency, ensuring premium value for every asset we manage.
            </motion.p>

            <motion.div variants={item} className="mt-8 grid grid-cols-3 gap-6">
              {[
                { num: "500+", label: "Happy Clients" },
                { num: "98%", label: "Satisfaction" },
                { num: "₹50Cr+", label: "Assets Managed" },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.num}</p>
                  <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={item} className="mt-8">
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all duration-300"
              >
                Discover our services
                <span className="text-lg">→</span>
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Founder Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 grid md:grid-cols-[auto_1fr] gap-10 items-center bg-secondary/50 rounded-2xl p-8 md:p-12 border border-border"
        >
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden shrink-0 mx-auto md:mx-0">
            <img
              src={finosPhoto}
              alt="Finos Arangadan - Founder of Asseto"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <p className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">Meet the Founder</p>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-2">Finos Arangadan</h3>
            <p className="mt-4 text-muted-foreground text-base leading-relaxed">
              Finos Arangadan is a seasoned real estate expert with over 15 years of experience in property reselling and rentals. In addition to real estate, he also specializes in car reselling and rental services, delivering trusted, reliable solutions to his clients.
            </p>
            <p className="mt-3 text-muted-foreground text-sm">
              His deep understanding of Kerala's asset market and commitment to transparency have made Asseto a trusted name across the region.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
