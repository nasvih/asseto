import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Globe, User, MapPin } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">
              Contact
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 leading-tight">
              Let's Start Your
              <br />
              <span className="text-gradient">Asset Journey</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-base leading-relaxed max-w-md">
              Whether you're looking to buy, sell, or rent — our team is ready to provide personalized assistance. Reach out and let's find the perfect asset for you.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: User, label: "Head of Operations", value: "Finos Arangadan" },
                { icon: Phone, label: "Phone", value: "+91 97444 17999", href: "tel:+919744417999" },
                { icon: Mail, label: "Email", value: "info@asseto.in", href: "mailto:info@asseto.in" },
                { icon: Globe, label: "Website", value: "asseto.in", href: "https://asseto.in" },
                { icon: MapPin, label: "Location", value: "Kerala, India" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-foreground font-semibold text-sm hover:text-primary transition-colors duration-300">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-semibold text-sm">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Quick Inquiry */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-secondary/50 rounded-2xl p-8 md:p-10 border border-border"
          >
            <h3 className="text-xl font-bold text-foreground mb-2">Quick Inquiry</h3>
            <p className="text-sm text-muted-foreground mb-8">Fill in your details and we'll get back to you within 24 hours.</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Phone</label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Interested In</label>
                <select className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all">
                  <option>Property Resale</option>
                  <option>Property Rental</option>
                  <option>Car Resale</option>
                  <option>Car Rental</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary text-primary-foreground py-3.5 text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
              >
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
