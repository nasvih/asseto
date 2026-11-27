import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Home, Key, Car, CarFront, ArrowUpRight } from "lucide-react";
import propertyResale from "@/assets/property-resale.webp";
import propertyRental from "@/assets/property-rental.webp";
import carResale from "@/assets/car-resale.webp";
import carRental from "@/assets/car-rental.webp";

const services = [
  {
    icon: Home,
    title: "Property Resale",
    href: "/property-resale-kerala",
    description: "Premium homes, plots, and land across Kerala — fully verified with clear documentation and fair market pricing.",
    image: propertyResale,
    tags: ["Houses", "Plots", "Land", "Villas"],
  },
  {
    icon: Key,
    title: "Property Rental",
    href: "/property-rental-kerala",
    description: "Handpicked rental homes, apartments, and commercial spaces for families, professionals, and businesses.",
    image: propertyRental,
    tags: ["Homes", "Apartments", "Commercial", "PG"],
  },
  {
    icon: Car,
    title: "Car Resale",
    href: "/used-car-resale-kerala",
    description: "Thoroughly inspected pre-owned vehicles at competitive prices. Every car comes with complete history and documentation.",
    image: carResale,
    tags: ["Sedans", "SUVs", "Hatchbacks", "Premium"],
  },
  {
    icon: CarFront,
    title: "Car Rental",
    href: "/car-rental-kerala",
    description: "Flexible vehicle rentals — daily, weekly, or monthly — for personal or business use across Kerala.",
    image: carRental,
    tags: ["Daily", "Weekly", "Monthly", "Self-drive"],
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="section-padding bg-secondary/50 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4">
            Our Core Services
          </h2>
          <p className="mt-4 text-muted-foreground text-base">
            Four dedicated verticals to serve every asset need — from premium properties to quality vehicles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              <Link to={service.href} className="block">
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  width={800}
                  height={512}
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                  {service.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium bg-surface-dark/50 backdrop-blur-sm text-surface-dark-foreground/90 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <service.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 mt-1" />
                </div>
                <p className="mt-4 text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
