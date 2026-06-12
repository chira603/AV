'use client';

import { HeroSection } from '@/components/HeroSection';
import { FeaturesSection, ServicesSection } from '@/components/HomePageSections';
import { BotShowcaseSection, TestimonialsSection } from '@/components/BotShowcase';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <BotShowcaseSection />
      <TestimonialsSection />
    </>
  );
}
