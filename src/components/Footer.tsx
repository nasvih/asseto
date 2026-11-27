import logo from "@/assets/logo.webp";
import { ArrowUp } from "lucide-react";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/seo";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-surface-dark border-t border-surface-dark-foreground/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <img src={logo} alt="Asseto" width={80} height={32} loading="lazy" className="h-8 w-auto brightness-0 invert mb-4 ml-1" />
            <p className="text-sm text-surface-dark-foreground/50 max-w-sm leading-relaxed">
              Kerala's premium asset management company. We specialize in property resale, rentals, car resale, and car rental services — backed by trust and transparency.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-sm font-semibold text-surface-dark-foreground mb-4 uppercase tracking-wider">Quick Links</p>
            <ul className="space-y-2.5">
              {[
                { label: "About", href: "/#about" },
                { label: "Services", href: "/#services" },
                { label: "Featured Assets", href: "/#featured" },
                { label: "How It Works", href: "/#process" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-surface-dark-foreground/50 hover:text-primary transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-sm font-semibold text-surface-dark-foreground mb-4 uppercase tracking-wider">Services</p>
            <ul className="space-y-2.5">
              {[
                ["Property Resale", "/property-resale-kerala"],
                ["Property Rental", "/property-rental-kerala"],
                ["Car Resale", "/used-car-resale-kerala"],
                ["Car Rental", "/car-rental-kerala"],
              ].map(([s, href]) => (
                <li key={s}>
                  <a href={href} className="text-sm text-surface-dark-foreground/50 hover:text-primary transition-colors duration-300">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-surface-dark-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-dark-foreground/40">
            © {new Date().getFullYear()} Asseto. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {[
              { label: "Instagram", href: INSTAGRAM_URL },
              { label: "WhatsApp", href: WHATSAPP_URL },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-surface-dark-foreground/40 hover:text-primary transition-colors duration-300"
              >
                {social.label}
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full border border-surface-dark-foreground/10 flex items-center justify-center text-surface-dark-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-300"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
