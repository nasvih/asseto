import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Home, Key, Car, CarFront } from "lucide-react";
import propertyResale from "@/assets/property-resale.jpg";
import propertyRental from "@/assets/property-rental.jpg";
import carResale from "@/assets/car-resale.jpg";
import carRental from "@/assets/car-rental.jpg";

const services = [
  {
    icon: Home,
    title: "Property Resale",
    description: "Premium homes, plots, and land — verified and ready for ownership transfer across Kerala.",
    image: propertyResale,
  },
  {
    icon: Key,
    title: "Property Rental",
    description: "Handpicked rental properties for families, professionals, and businesses seeking quality living.",
    image: propertyRental,
  },
  {
    icon: Car,
    title: "Car Resale",
    description: "Thoroughly inspected pre-owned vehicles at competitive prices with complete documentation.",
    image: carResale,
  },
  {
    icon: CarFront,
    title: "Car Rental",
    description: "Flexible vehicle rentals for daily commutes, road trips, or business travel across Kerala.",
    image: carRental,
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            What We Offer
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
            Our Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-lg bg-background border border-border hover:border-primary/30 transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
