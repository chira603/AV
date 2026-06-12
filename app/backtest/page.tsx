'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, GlassmorphicCard, SectionTitle, Button } from '@/components/Common';
import { Download, BarChart3 } from 'lucide-react';

export default function BacktestPage() {
  const backtestReports = [
    {
      id: 1,
      botName: 'ATM HEDGE BASE',
      period: 'Jan 2024 - May 2024',
      trades: 245,
      winRate: 72.5,
      profitFactor: 2.45,
      maxDrawdown: 8.3,
      totalProfit: 45230,
    },
    {
      id: 2,
      botName: 'TRAVIDO EA',
      period: 'Jan 2024 - May 2024',
      trades: 188,
      winRate: 68.2,
      profitFactor: 2.12,
      maxDrawdown: 12.5,
      totalProfit: 38450,
    },
    {
      id: 3,
      botName: 'USD BOT',
      period: 'Jan 2024 - May 2024',
      trades: 312,
      winRate: 71.8,
      profitFactor: 2.38,
      maxDrawdown: 9.7,
      totalProfit: 52100,
    },
    {
      id: 4,
      botName: 'PRO GRID MASTER V4',
      period: 'Jan 2024 - May 2024',
      trades: 428,
      winRate: 70.1,
      profitFactor: 2.28,
      maxDrawdown: 15.2,
      totalProfit: 68500,
    },
  ];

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
          <SectionTitle>Backtest Reports</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-gray-400 mx-auto">
            Review comprehensive historical strategy performance with detailed analysis and statistics.
          </p>
        </motion.div>

        {/* Reports Grid */}
        <motion.div
          className="grid gap-8 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {backtestReports.map((report) => (
            <motion.div key={report.id} variants={itemVariants}>
              <GlassmorphicCard className="h-full overflow-hidden hover:border-gold-500/50 transition-all flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-r from-gold-500/10 to-blue-500/10 border-b border-white/10 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{report.botName}</h3>
                  <p className="text-sm text-gray-400">{report.period}</p>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 space-y-4">
                  {/* Main Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Total Trades</p>
                      <p className="text-2xl font-bold text-white">{report.trades}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Win Rate</p>
                      <p className="text-2xl font-bold text-green-400">{report.winRate.toFixed(1)}%</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Profit Factor</p>
                      <p className="text-2xl font-bold text-blue-400">{report.profitFactor.toFixed(2)}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Max Drawdown</p>
                      <p className="text-2xl font-bold text-red-400">{report.maxDrawdown.toFixed(1)}%</p>
                    </div>
                  </div>

                  {/* Total Profit */}
                  <div className="rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 p-6">
                    <p className="text-sm text-gray-400 uppercase mb-2">Total Profit (Backtest)</p>
                    <p className="text-3xl font-bold text-green-400">${report.totalProfit.toLocaleString()}</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-white/10 p-6">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full gap-2 justify-center"
                  >
                    <Download size={18} /> Download PDF Report
                  </Button>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Analytics Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GlassmorphicCard className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <BarChart3 size={32} className="text-gold-400" />
              <h3 className="text-2xl font-bold text-white">Performance Analytics</h3>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="mb-4 font-semibold text-white">Key Metrics Explained</h4>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li>
                    <strong className="text-gold-400">Win Rate:</strong> Percentage of profitable trades
                  </li>
                  <li>
                    <strong className="text-gold-400">Profit Factor:</strong> Gross profit divided by gross loss
                  </li>
                  <li>
                    <strong className="text-gold-400">Max Drawdown:</strong> Largest peak-to-trough decline
                  </li>
                  <li>
                    <strong className="text-gold-400">Total Profit:</strong> Net profit from all trades
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-4 font-semibold text-white">Report Contents</h4>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li>✓ Trade history and statistics</li>
                  <li>✓ Equity curve visualization</li>
                  <li>✓ Drawdown analysis</li>
                  <li>✓ Monthly and yearly returns</li>
                </ul>
              </div>
            </div>
          </GlassmorphicCard>
        </motion.div>
      </Container>
    </section>
  );
}
