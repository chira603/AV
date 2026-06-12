'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Container, GlassmorphicCard, SectionTitle, Button, Badge } from './Common';
import { TRADING_BOTS, TESTIMONIALS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { ArrowRight, Star } from 'lucide-react';

export const BotShowcaseSection: React.FC = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'success';
      case 'Medium':
        return 'warning';
      case 'High':
        return 'danger';
      default:
        return 'success';
    }
  };

  return (
    <section className="py-20">
      <Container>
        <SectionTitle>Our Trading Bots</SectionTitle>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {TRADING_BOTS.map((bot) => (
            <motion.div key={bot.id} variants={itemVariants}>
              <GlassmorphicCard className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-gold-500/50">
                {/* Header with gradient */}
                <div className="border-b border-white/10 bg-gradient-to-r from-gold-500/10 to-blue-500/10 p-6 pb-4">
                  <h3 className="mb-2 text-xl font-bold text-white">{bot.name}</h3>
                  <p className="text-sm text-gray-400">{bot.strategyType}</p>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-4 flex-1 text-sm text-gray-300">{bot.description}</p>

                  <div className="mb-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">RISK LEVEL</span>
                      <Badge variant={getRiskColor(bot.riskLevel)}>
                        {bot.riskLevel}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">MIN. CAPITAL</span>
                      <span className="font-semibold text-gold-400">
                        {formatCurrency(bot.minimumCapital)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">PAIRS</span>
                      <span className="text-sm text-white">{bot.pairsSupported.join(', ')}</span>
                    </div>
                  </div>

                  <Link href={`/bots/${bot.id}`}>
                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full gap-2 justify-center"
                    >
                      View Details <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export const TestimonialsSection: React.FC = () => {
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
        <SectionTitle>What Our Clients Say</SectionTitle>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
            >
              <GlassmorphicCard className="h-full p-6">
                {/* Rating */}
                <div className="mb-4 flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold-400 text-gold-400" />
                  ))}
                </div>

                {/* Review */}
                <p className="mb-6 text-sm text-gray-300 italic">{testimonial.review}</p>

                {/* Client Info */}
                <div className="border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="mb-3 text-xs text-gray-500">{testimonial.country}</p>
                  {testimonial.profitChange && (
                    <div className="inline-block rounded-lg bg-green-500/20 px-2 py-1">
                      <p className="text-xs font-bold text-green-400">{testimonial.profitChange}</p>
                    </div>
                  )}
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
