import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, ClipboardCheck, Handshake, PartyPopper } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Tell Us What You Need",
    description: "Share your requirements — whether you're buying, selling, renting a property or vehicle.",
  },
  {
    icon: ClipboardCheck,
    step: "02",
    title: "We Verify & Curate",
    description: "Our team thoroughly inspects, verifies documentation, and curates the best options for you.",
  },
  {
    icon: Handshake,
    step: "03",
    title: "Connect & Negotiate",
    description: "We connect you directly with verified parties and help negotiate the best deal.",
  },
  {
    icon: PartyPopper,
    step: "04",
    title: "Smooth Closure",
    description: "Complete the transaction with our end-to-end support — paperwork, registration, and handover.",
  },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="section-padding bg-surface-dark overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-surface-dark-foreground mt-4">
            How It Works
          </h2>
          <p className="mt-4 text-surface-dark-foreground/50">
            A simple, transparent process designed to make your asset journey seamless.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-px bg-surface-dark-foreground/10" />

          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative text-center group"
            >
              {/* Step circle */}
              <div className="relative z-10 w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-500">
                <s.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>

              <span className="text-xs font-bold text-primary tracking-widest">{s.step}</span>
              <h3 className="text-lg font-bold text-surface-dark-foreground mt-2 mb-3">{s.title}</h3>
              <p className="text-sm text-surface-dark-foreground/50 leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
