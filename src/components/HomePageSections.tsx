'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, GlassmorphicCard, SectionTitle } from './Common';
import { FEATURES, SERVICES } from '@/lib/constants';

export const FeaturesSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20">
      <Container>
        <SectionTitle>Why Choose ALGOVORTEX</SectionTitle>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {FEATURES.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassmorphicCard className="h-full p-6">
                <div className="mb-4 text-4xl">{feature.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export const ServicesSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="py-20">
      <Container>
        <SectionTitle>Our Services</SectionTitle>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {SERVICES.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassmorphicCard className="group h-full p-8 transition-all duration-300 hover:border-gold-500/50">
                <div className="mb-4 text-5xl">{service.icon}</div>
                <h3 className="mb-3 text-xl font-semibold text-white transition-colors group-hover:text-gold-400">
                  {service.title}
                </h3>
                <p className="text-gray-400">{service.description}</p>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
