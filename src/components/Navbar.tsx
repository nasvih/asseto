import { motion } from "framer-motion";
import logo from "@/assets/logo.webp";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Assets", href: "/#featured" },
  { label: "How It Works", href: "/#process" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkColor = scrolled ? "text-primary-foreground/80 hover:text-primary-foreground" : "text-white/80 hover:text-white";
  const afterBg = scrolled ? "after:bg-primary-foreground" : "after:bg-white";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-primary shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-20 px-6">
        <a href="/" className="flex items-center gap-2 ml-1" aria-label="Asseto home">
          <img src={logo} alt="Asseto" width={90} height={36} className={`h-9 w-auto transition-all duration-500 ${scrolled ? "brightness-0 invert" : ""}`} />
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium ${linkColor} transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] ${afterBg} after:transition-all after:duration-300 hover:after:w-full`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/#contact"
              className={`inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-semibold transition-all duration-300 hover:shadow-lg ${
                scrolled
                  ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  : "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-primary/25"
              }`}
            >
              Get in Touch
            </a>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className={`w-5 h-5 ${scrolled ? "text-primary-foreground" : "text-white"}`} /> : <Menu className={`w-5 h-5 ${scrolled ? "text-primary-foreground" : "text-white"}`} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden glass border-t border-border/50"
        >
          <ul className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="block text-center rounded-lg bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold"
              >
                Get in Touch
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
