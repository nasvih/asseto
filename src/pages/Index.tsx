import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturedAssets from "@/components/FeaturedAssets";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import FounderSection from "@/components/FounderSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABanner from "@/components/CTABanner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { businessJsonLd, websiteJsonLd } from "@/lib/seo";
import { Helmet } from "react-helmet-async";
import heroBg from "@/assets/hero-bg.webp";
import heroBgSmall from "@/assets/hero-bg-800.webp";

const Index = () => {
  return (
    <main>
      <Seo
        title="Asseto | Property & Car Resale and Rentals in Kerala"
        description="Buy, sell or rent property and cars in Kerala with Asseto: verified property resale, home and commercial rentals, used car resale and flexible car rentals."
        path="/"
        jsonLd={[businessJsonLd, websiteJsonLd]}
      />
      <Helmet>
        <link
          rel="preload"
          as="image"
          href={heroBg}
          {...{ imagesrcset: `${heroBgSmall} 800w, ${heroBg} 1600w`, imagesizes: "100vw", fetchpriority: "high" }}
        />
      </Helmet>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedAssets />
      <ProcessSection />
      <WhyChooseUs />
      <FounderSection />
      <TestimonialsSection />
      <CTABanner />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
