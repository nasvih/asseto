import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Globe, User } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
              Get in Touch
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
              Let's Connect
            </h2>
            <p className="text-muted-foreground text-lg mb-12">
              Ready to find your next asset or list yours? Reach out to us — we'd love to help.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {[
              { icon: User, label: "Head", value: "Finos Arangadan" },
              { icon: Phone, label: "Phone", value: "+91 97444 17999", href: "tel:+919744417999" },
              { icon: Mail, label: "Email", value: "info@asseto.in", href: "mailto:info@asseto.in" },
              { icon: Globe, label: "Website", value: "asseto.in", href: "https://asseto.in" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 p-5 rounded-lg bg-secondary border border-border text-left"
              >
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-foreground font-medium hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-foreground font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
