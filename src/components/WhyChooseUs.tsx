import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, BadgeCheck, TrendingUp, Handshake } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description: "Every transaction is handled with complete honesty and clear documentation.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Assets",
    description: "All properties and vehicles undergo thorough verification before listing.",
  },
  {
    icon: TrendingUp,
    title: "Market Expertise",
    description: "Deep understanding of Kerala's real estate and automotive markets.",
  },
  {
    icon: Handshake,
    title: "Smooth Transactions",
    description: "End-to-end support ensuring a hassle-free experience for every client.",
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" className="py-24 md:py-32 bg-surface-dark">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            The Asseto Advantage
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-surface-dark-foreground">
            Why Choose Us
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-surface-dark-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-surface-dark-foreground/60 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
