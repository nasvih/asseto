import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, Globe, User, MapPin } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    phone: "",
    interest: "Property Resale",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'm *${form.name}*\nPhone: ${form.phone}\nInterested in: ${form.interest}\nMessage: ${form.message}`;
    window.open(`https://wa.me/919744417999?text=${encodeURIComponent(text)}`, "_blank");
  };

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
            <p className="text-sm text-muted-foreground mb-8">Fill in your details and we'll connect with you on WhatsApp.</p>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="inq-name" className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Name</label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label htmlFor="inq-phone" className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Phone</label>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label htmlFor="inq-interest" className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Interested In</label>
                <select
                  id="inq-interest"
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                >
                  <option>Property Resale</option>
                  <option>Property Rental</option>
                  <option>Car Resale</option>
                  <option>Car Rental</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="inq-message" className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">Message</label>
                <textarea
                  id="inq-message"
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary text-primary-foreground py-3.5 text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.682-6.43-1.858l-.448-.296-3.188 1.069 1.069-3.188-.296-.448A9.956 9.956 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
