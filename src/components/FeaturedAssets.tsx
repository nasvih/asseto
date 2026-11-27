import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import featuredVilla from "@/assets/featured-villa.webp";
import featuredLand from "@/assets/featured-land.webp";
import featuredCar from "@/assets/featured-car.webp";
import featuredApartment from "@/assets/featured-apartment.webp";

const assets = [
  {
    image: featuredVilla,
    title: "Waterfront Villa",
    location: "Kochi, Kerala",
    type: "Property",
    tag: "Resale",
  },
  {
    image: featuredLand,
    title: "Agricultural Land",
    location: "Wayanad, Kerala",
    type: "Land",
    tag: "Resale",
  },
  {
    image: featuredCar,
    title: "Premium SUV",
    location: "Calicut, Kerala",
    type: "Vehicle",
    tag: "Resale",
  },
  {
    image: featuredApartment,
    title: "Modern Apartment",
    location: "Trivandrum, Kerala",
    type: "Property",
    tag: "Rental",
  },
];

const FeaturedAssets = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="featured" className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-primary font-semibold tracking-[0.15em] uppercase text-xs">
              Featured
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4">
              Curated Assets
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg">
              A glimpse of the premium properties and vehicles we manage across Kerala.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all duration-300 shrink-0"
          >
            View all assets <span className="text-lg">→</span>
          </a>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {assets.map((asset, i) => (
            <motion.div
              key={asset.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  width={800}
                  height={800}
                  src={asset.image}
                  alt={asset.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-surface-dark/20 to-transparent" />

                {/* Tag */}
                <span className="absolute top-4 left-4 text-xs font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                  {asset.tag}
                </span>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs text-surface-dark-foreground/50 uppercase tracking-wider">{asset.type}</p>
                  <h3 className="text-lg font-bold text-surface-dark-foreground mt-1">{asset.title}</h3>
                  <p className="text-sm text-surface-dark-foreground/60 mt-1 flex items-center gap-1">
                    📍 {asset.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAssets;
