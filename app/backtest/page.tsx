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
    <section className="min-h-screen trading-bg py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <SectionTitle>Backtest Reports</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-muted mx-auto">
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
              <GlassmorphicCard className="h-full overflow-hidden hover:border-accent-green/50 transition-all flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-r from-accent-green/10 to-accent-red/10 border-b border-subtle p-6">
                  <h3 className="text-xl font-bold text-foreground mb-1">{report.botName}</h3>
                  <p className="text-sm text-muted">{report.period}</p>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 space-y-4">
                  {/* Main Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Total Trades</p>
                      <p className="text-2xl font-bold text-foreground">{report.trades}</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Win Rate</p>
                      <p className="text-2xl font-bold text-accent-green">{report.winRate.toFixed(1)}%</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Profit Factor</p>
                      <p className="text-2xl font-bold text-accent-green">{report.profitFactor.toFixed(2)}</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Max Drawdown</p>
                      <p className="text-2xl font-bold text-accent-red">{report.maxDrawdown.toFixed(1)}%</p>
                    </div>
                  </div>

                  {/* Total Profit */}
                  <div className="rounded-lg bg-accent-green/10 border border-accent-green/30 p-6">
                    <p className="text-sm text-muted uppercase mb-2">Total Profit (Backtest)</p>
                    <p className="text-3xl font-bold text-accent-green">${report.totalProfit.toLocaleString()}</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-subtle p-6">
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
              <BarChart3 size={32} className="text-accent-green" />
              <h3 className="text-2xl font-bold text-foreground">Performance Analytics</h3>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="mb-4 font-semibold text-foreground">Key Metrics Explained</h4>
                <ul className="space-y-3 text-sm text-muted">
                  <li>
                    <strong className="text-accent-green">Win Rate:</strong> Percentage of profitable trades
                  </li>
                  <li>
                    <strong className="text-accent-green">Profit Factor:</strong> Gross profit divided by gross loss
                  </li>
                  <li>
                    <strong className="text-accent-green">Max Drawdown:</strong> Largest peak-to-trough decline
                  </li>
                  <li>
                    <strong className="text-accent-green">Total Profit:</strong> Net profit from all trades
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-4 font-semibold text-foreground">Report Contents</h4>
                <ul className="space-y-3 text-sm text-muted">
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
