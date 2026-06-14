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
    <section className="min-h-screen trading-bg py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <SectionTitle>Free Trading Signals</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-muted mx-auto">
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
              <GlassmorphicCard className="p-6 hover:border-accent-green/50 transition-all">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  {/* Left Side */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm text-muted">{signal.timestamp}</span>
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        signal.direction === 'Buy'
                          ? 'bg-accent-green/20 text-accent-green'
                          : 'bg-accent-red/20 text-accent-red'
                      }`}>
                        {signal.direction === 'Buy' ? <TrendingUp size={16} className="inline mr-1" /> : <TrendingDown size={16} className="inline mr-1" />}
                        {signal.direction}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{signal.pair}</h3>
                    <p className="text-muted">{signal.description}</p>
                  </div>

                  {/* Middle Stats */}
                  <div className="grid grid-cols-2 gap-4 md:w-60">
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-1">Entry Price</p>
                      <p className="text-lg font-bold text-foreground">{signal.entryPrice}</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-1">Target</p>
                      <p className="text-lg font-bold text-accent-green">{signal.targetPrice}</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-1">Stop Loss</p>
                      <p className="text-lg font-bold text-accent-red">{signal.stopLoss}</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-1">Risk/Reward</p>
                      <p className="text-lg font-bold text-accent-green">1:{signal.riskReward.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="rounded-2xl border border-accent-green/30 bg-gradient-to-r from-accent-green/10 to-accent-red/10 p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-3xl font-bold text-foreground">Join Our Telegram Community</h3>
          <p className="mb-8 max-w-2xl mx-auto text-muted">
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
