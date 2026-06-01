import React from 'react';
import Hero from '../components/ui/Hero';
import BenefitsSection from '../components/ui/BenefitsSection';
import ServicesSection from '../components/ui/ServicesSection';
import SocialProof from '../components/ui/SocialProof';
import PricingSection from '../components/ui/PricingSection';
import ContactForm from '../components/ui/ContactForm';

const HomePage = () => {
  return (
    <>
      <Hero />
      <BenefitsSection />
      <ServicesSection />
      <PricingSection />
      <SocialProof />
      <ContactForm />
    </>
  );
};

export default HomePage;
