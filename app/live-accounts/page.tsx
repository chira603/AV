'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, GlassmorphicCard, SectionTitle, Badge } from '@/components/Common';
import { LIVE_ACCOUNTS } from '@/lib/constants';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { TrendingUp } from 'lucide-react';

export default function LiveAccountsPage() {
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
          <SectionTitle>Live Trading Accounts</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-muted mx-auto">
            Monitor our trading systems through real trading accounts with transparent reporting and live performance statistics.
          </p>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          className="grid gap-6 md:grid-cols-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <GlassmorphicCard className="p-6 text-center robotic-panel">
              <p className="text-muted text-sm uppercase mb-2">Total Accounts</p>
              <p className="text-3xl font-bold text-accent-green">4</p>
            </GlassmorphicCard>
          </motion.div>
          <motion.div variants={itemVariants}>
            <GlassmorphicCard className="p-6 text-center robotic-panel">
              <p className="text-muted text-sm uppercase mb-2">Total Equity</p>
              <p className="text-3xl font-bold text-accent-green">{formatCurrency(50010)}</p>
            </GlassmorphicCard>
          </motion.div>
          <motion.div variants={itemVariants}>
            <GlassmorphicCard className="p-6 text-center robotic-panel">
              <p className="text-muted text-sm uppercase mb-2">Total Profit</p>
              <p className="text-3xl font-bold text-accent-green">{formatCurrency(7510)}</p>
            </GlassmorphicCard>
          </motion.div>
          <motion.div variants={itemVariants}>
            <GlassmorphicCard className="p-6 text-center robotic-panel">
              <p className="text-muted text-sm uppercase mb-2">Avg Win Rate</p>
              <p className="text-3xl font-bold text-accent-green">71.5%</p>
            </GlassmorphicCard>
          </motion.div>
        </motion.div>

        {/* Account Cards */}
        <motion.div
          className="grid gap-8 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {LIVE_ACCOUNTS.map((account) => (
            <motion.div key={account.id} variants={itemVariants}>
              <GlassmorphicCard className="overflow-hidden hover:border-accent-green/50 transition-all">
                {/* Header */}
                <div className="bg-gradient-to-r from-accent-green/10 to-accent-red/10 border-b border-subtle p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-foreground">{account.botName}</h3>
                    <Badge variant="success">{account.status}</Badge>
                  </div>
                  <p className="text-sm text-muted">{account.broker}</p>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Account Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg robotic-panel p-3">
                      <p className="text-xs text-muted uppercase mb-1">Account ID</p>
                      <p className="font-mono text-sm text-foreground">{account.accountId}</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-3">
                      <p className="text-xs text-muted uppercase mb-1">Server</p>
                      <p className="text-sm text-foreground">{account.server}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-accent-green/10 border border-accent-green/30 p-4">
                      <p className="text-xs text-muted uppercase mb-2">Balance</p>
                      <p className="text-lg font-bold text-accent-green">{formatCurrency(account.balance)}</p>
                    </div>
                    <div className="rounded-lg bg-accent-green/10 border border-accent-green/30 p-4">
                      <p className="text-xs text-muted uppercase mb-2">Equity</p>
                      <p className="text-lg font-bold text-accent-green">{formatCurrency(account.equity)}</p>
                    </div>
                  </div>

                  {/* Performance */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Profit</p>
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-accent-green" />
                        <span className="text-lg font-bold text-accent-green">{formatCurrency(account.profit)}</span>
                      </div>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Return %</p>
                      <p className="text-lg font-bold text-accent-green">{formatPercent(account.pnlPercent)}</p>
                    </div>
                  </div>

                  {/* Trade Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Trades</p>
                      <p className="text-lg font-bold text-foreground">{account.trades}</p>
                    </div>
                    <div className="rounded-lg robotic-panel p-4">
                      <p className="text-xs text-muted uppercase mb-2">Win Rate</p>
                      <p className="text-lg font-bold text-accent-green">{account.winRate}%</p>
                    </div>
                  </div>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          className="mt-12 rounded-lg border border-accent-red/30 bg-accent-red/10 p-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-accent-red">
            ⚠️ Past performance does not guarantee future results. All trading involves substantial risk.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
