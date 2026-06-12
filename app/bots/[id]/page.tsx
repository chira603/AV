import React from 'react';
import { motion } from 'framer-motion';
import { Container, Button, GlassmorphicCard, Badge } from '@/components/Common';
import { TRADING_BOTS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function BotDetailsPage({ params }: { params: { id: string } }) {
  const bot = TRADING_BOTS.find((b) => b.id === params.id);

  if (!bot) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-black via-black to-blue-950/20 py-20">
        <Container>
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-white">Bot Not Found</h1>
            <Link href="/bots">
              <Button variant="primary">Back to Bots</Button>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            href="/bots"
            className="mb-6 inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
          >
            <ArrowLeft size={20} /> Back to Bots
          </Link>

          <h1 className="mb-4 text-5xl font-bold text-white">{bot.name}</h1>
          <p className="text-xl text-gray-400">{bot.description}</p>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Strategy Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlassmorphicCard className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-white">Strategy Overview</h2>
                <div className="space-y-4">
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 uppercase mb-2">Strategy Type</p>
                    <p className="text-xl font-semibold text-gold-400">{bot.strategyType}</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 uppercase mb-2">Supported Pairs</p>
                    <p className="text-lg font-semibold text-white">{bot.pairsSupported.join(', ')}</p>
                  </div>
                </div>
              </GlassmorphicCard>
            </motion.div>

            {/* Performance Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlassmorphicCard className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-white">Performance Dashboard</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-6 border border-green-500/30">
                    <p className="text-sm text-gray-400 mb-2">Today&apos;s PNL</p>
                    <p className="text-3xl font-bold text-green-400">+$245.50</p>
                  </div>
                  <div className="rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-6 border border-blue-500/30">
                    <p className="text-sm text-gray-400 mb-2">Weekly PNL</p>
                    <p className="text-3xl font-bold text-blue-400">+$1,850.75</p>
                  </div>
                  <div className="rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-6 border border-purple-500/30">
                    <p className="text-sm text-gray-400 mb-2">Monthly PNL</p>
                    <p className="text-3xl font-bold text-purple-400">+$5,240.00</p>
                  </div>
                  <div className="rounded-lg bg-gradient-to-br from-gold-500/20 to-yellow-500/20 p-6 border border-gold-500/30">
                    <p className="text-sm text-gray-400 mb-2">Net Profit</p>
                    <p className="text-3xl font-bold text-gold-400">+$18,500</p>
                  </div>
                </div>
              </GlassmorphicCard>
            </motion.div>

            {/* Trade Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlassmorphicCard className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-white">Trade Statistics</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 uppercase mb-3">Win Rate</p>
                    <p className="text-2xl font-bold text-white">72%</p>
                    <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[72%] bg-gradient-to-r from-green-500 to-emerald-500" />
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 uppercase mb-3">Profit Factor</p>
                    <p className="text-2xl font-bold text-white">2.45</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 uppercase mb-3">Max Drawdown</p>
                    <p className="text-2xl font-bold text-white">8.5%</p>
                  </div>
                </div>
              </GlassmorphicCard>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Key Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlassmorphicCard className="p-8 sticky top-28">
                <h3 className="mb-6 text-xl font-bold text-white">Key Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 uppercase mb-2">Risk Level</p>
                    <Badge variant={getRiskColor(bot.riskLevel)}>
                      {bot.riskLevel}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase mb-2">Minimum Capital</p>
                    <p className="text-2xl font-bold text-gold-400">
                      {formatCurrency(bot.minimumCapital)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4 my-4">
                    <p className="text-sm text-gray-400">Status: <span className="text-green-400 font-semibold">Active</span></p>
                  </div>
                  <Button variant="primary" size="lg" className="w-full">
                    Get Started
                  </Button>
                  <Button variant="secondary" size="lg" className="w-full">
                    Learn More
                  </Button>
                </div>
              </GlassmorphicCard>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
