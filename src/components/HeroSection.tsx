'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, TrendingUp } from 'lucide-react';
import { Container, Button, GradientText } from './Common';

export const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-black via-black to-blue-950/20 pt-32 pb-20">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl opacity-50" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl opacity-30" />
      </div>

      <Container className="relative z-10">
        <motion.div
          className="flex flex-col items-center justify-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-block rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-2">
              <p className="text-sm font-semibold text-gold-400">
                🚀 Trusted by 100+ Active Traders
              </p>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className="mb-6 text-5xl font-bold leading-tight sm:text-7xl">
            Trade Smarter With<br />
            <GradientText>Advanced Algorithmic Trading</GradientText>
          </motion.h1>

          {/* Subheadline */}
          <motion.p variants={itemVariants} className="mb-8 max-w-2xl text-lg text-gray-400 sm:text-xl">
            Professional Trading Bots, Real-Time Performance Tracking, Transparent Results, and Expert
            Support for Modern Traders.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              variant="primary"
              href="/bots"
              className="flex items-center justify-center gap-2"
            >
              Explore Bots <ChevronRight size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              href="/live-accounts"
            >
              View Live Accounts
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="mt-16 grid gap-8 sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
              <div className="text-3xl font-bold text-gold-400">5+</div>
              <p className="text-sm text-gray-400">Years Experience</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
              <div className="text-3xl font-bold text-gold-400">100+</div>
              <p className="text-sm text-gray-400">Active Clients</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
              <div className="text-3xl font-bold text-gold-400">24/5</div>
              <p className="text-sm text-gray-400">Live Trading</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Animated Floating Card */}
        <motion.div
          className="mx-auto mt-20 max-w-2xl"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="rounded-2xl border border-gold-500/20 bg-gradient-to-br from-gold-500/10 via-transparent to-blue-500/10 p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-400">Live Equity Performance</p>
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp size={16} />
                <span>+23%</span>
              </div>
            </div>
            <div className="h-24 rounded-lg bg-gradient-to-r from-blue-500/20 to-gold-500/20" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
