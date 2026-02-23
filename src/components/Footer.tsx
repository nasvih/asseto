import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-surface-dark border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Asseto" className="h-7 brightness-0 invert" />
          </div>

          <nav className="flex items-center gap-8">
            {["About", "Services", "Why Us", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="text-sm text-surface-dark-foreground/60 hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {["Facebook", "Instagram", "LinkedIn"].map((social) => (
              <a
                key={social}
                href="#"
                aria-label={social}
                className="text-xs text-surface-dark-foreground/40 hover:text-primary transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-surface-dark-foreground/10 text-center">
          <p className="text-sm text-surface-dark-foreground/40">
            © {new Date().getFullYear()} Asseto. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
