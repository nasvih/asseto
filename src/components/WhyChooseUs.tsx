import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, BadgeCheck, TrendingUp, Handshake, Clock, HeadphonesIcon } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description: "Complete documentation and honest dealings at every step of the transaction.",
  },
  {
    icon: BadgeCheck,
    title: "100% Verified Assets",
    description: "Every property and vehicle undergoes rigorous inspection before listing.",
  },
  {
    icon: TrendingUp,
    title: "Market Expertise",
    description: "Deep knowledge of Kerala's property and automotive markets for optimal pricing.",
  },
  {
    icon: Handshake,
    title: "End-to-End Support",
    description: "From search to registration — we handle every aspect of the transaction.",
  },
  {
    icon: Clock,
    title: "Quick Turnaround",
    description: "Efficient processes mean faster closings and minimum wait times.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Personal relationship manager assigned for every client's journey.",
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">
            Why Asseto
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4">
            The Asseto Advantage
          </h2>
          <p className="mt-4 text-muted-foreground">
            What sets us apart from the rest — built on trust, backed by expertise.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-6 md:p-8 rounded-2xl bg-secondary/50 border border-border hover:bg-background hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-500">
                <reason.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
