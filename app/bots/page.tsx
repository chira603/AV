'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Container, Button, GlassmorphicCard, SectionTitle, Badge } from '@/components/Common';
import { TRADING_BOTS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

export default function BotsPage() {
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

  const getRiskColor = (level: string): 'success' | 'warning' | 'danger' => {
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
    <section className="min-h-screen bg-gradient-to-b from-black via-black to-blue-950/20 py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Our Trading Bots Portfolio</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-gray-400 mx-auto">
            Explore our premium collection of automated trading bots, each designed for specific trading strategies and risk profiles.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {TRADING_BOTS.map((bot) => (
            <motion.div key={bot.id} variants={itemVariants}>
              <GlassmorphicCard className="group flex flex-col overflow-hidden transition-all duration-300 hover:border-gold-500/50 h-full">
                {/* Header */}
                <div className="border-b border-white/10 bg-gradient-to-r from-gold-500/10 to-blue-500/10 p-8 pb-6">
                  <h3 className="mb-2 text-2xl font-bold text-white">{bot.name}</h3>
                  <p className="text-gold-400 font-semibold">{bot.strategyType} Strategy</p>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-8">
                  <p className="mb-8 flex-1 text-gray-300">{bot.description}</p>

                  {/* Specs */}
                  <div className="mb-8 space-y-4">
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="mb-2 text-xs text-gray-500 uppercase">Risk Level</p>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">{bot.riskLevel}</span>
                        <Badge variant={getRiskColor(bot.riskLevel)}>
                          {bot.riskLevel}
                        </Badge>
                      </div>
                    </div>

                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="mb-2 text-xs text-gray-500 uppercase">Minimum Capital</p>
                      <span className="text-2xl font-bold text-gold-400">
                        {formatCurrency(bot.minimumCapital)}
                      </span>
                    </div>

                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="mb-2 text-xs text-gray-500 uppercase">Supported Pairs</p>
                      <p className="font-semibold text-white">{bot.pairsSupported.join(', ')}</p>
                    </div>
                  </div>

                  <Link href={`/bots/${bot.id}`}>
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full justify-center gap-2"
                    >
                      View Details & Performance <ArrowRight size={20} />
                    </Button>
                  </Link>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 rounded-2xl border border-gold-500/30 bg-gradient-to-r from-gold-500/10 to-blue-500/10 p-12 text-center backdrop-blur-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-3xl font-bold text-white">Ready to Start Trading?</h3>
          <p className="mb-8 text-gray-400">Choose your bot and join 100+ successful traders today</p>
          <Link href="/pricing">
            <Button size="lg" variant="primary">
              View Pricing Plans
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
