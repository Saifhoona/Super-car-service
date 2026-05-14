import React from "react";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import TrustSection from "../components/landing/TrustSection";
import GoogleReviewsSection from "../components/landing/GoogleReviewsSection";
import BrandsSection from "../components/landing/BrandsSection";
import AboutSection from "../components/landing/AboutSection";
import ServicesSection from "../components/landing/ServicesSection";
import FeaturedWork from "../components/landing/FeaturedWork";
import CTASection from "../components/landing/CTASection";
import PickDropSection from "../components/landing/PickDropSection";
import FAQSection from "../components/landing/FAQSection";
import ContactFooter from "../components/landing/ContactFooter";
import WhatsAppFloat from "../components/landing/WhatsAppFloat";

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <GoogleReviewsSection />
      <BrandsSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedWork />
      <CTASection />
      <PickDropSection />
      <FAQSection />
      <ContactFooter />
      <WhatsAppFloat />
    </div>
  );
}
