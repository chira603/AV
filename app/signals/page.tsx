'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, GlassmorphicCard, SectionTitle, Button } from '@/components/Common';
import { SIGNALS_DATA } from '@/lib/constants';
import { TrendingUp, TrendingDown, Send } from 'lucide-react';

export default function SignalsPage() {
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
    <section className="min-h-screen bg-gradient-to-b from-black via-black to-blue-950/20 py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <SectionTitle>Free Trading Signals</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-gray-400 mx-auto">
            Get daily trading signals with detailed analysis and risk management guidelines.
          </p>
        </motion.div>

        {/* Signal Cards */}
        <motion.div
          className="grid gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {SIGNALS_DATA.map((signal) => (
            <motion.div key={signal.id} variants={itemVariants}>
              <GlassmorphicCard className="p-6 hover:border-gold-500/50 transition-all">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  {/* Left Side */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm text-gray-500">{signal.timestamp}</span>
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        signal.direction === 'Buy'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {signal.direction === 'Buy' ? <TrendingUp size={16} className="inline mr-1" /> : <TrendingDown size={16} className="inline mr-1" />}
                        {signal.direction}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{signal.pair}</h3>
                    <p className="text-gray-300">{signal.description}</p>
                  </div>

                  {/* Middle Stats */}
                  <div className="grid grid-cols-2 gap-4 md:w-60">
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-1">Entry Price</p>
                      <p className="text-lg font-bold text-white">{signal.entryPrice}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-1">Target</p>
                      <p className="text-lg font-bold text-gold-400">{signal.targetPrice}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-1">Stop Loss</p>
                      <p className="text-lg font-bold text-red-400">{signal.stopLoss}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-1">Risk/Reward</p>
                      <p className="text-lg font-bold text-blue-400">1:{signal.riskReward.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="rounded-2xl border border-gold-500/30 bg-gradient-to-r from-gold-500/10 to-blue-500/10 p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-3xl font-bold text-white">Join Our Telegram Community</h3>
          <p className="mb-8 max-w-2xl mx-auto text-gray-300">
            Get real-time signals, market analysis, and join 5000+ traders in our exclusive Telegram group
          </p>
          <a href="https://t.me/algovortex" target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="primary" className="gap-2">
              <Send size={20} /> Join Telegram Channel
            </Button>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
