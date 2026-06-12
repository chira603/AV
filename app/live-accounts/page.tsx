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
    <section className="min-h-screen bg-gradient-to-b from-black via-black to-blue-950/20 py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <SectionTitle>Live Trading Accounts</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-gray-400 mx-auto">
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
            <GlassmorphicCard className="p-6 text-center">
              <p className="text-gray-500 text-sm uppercase mb-2">Total Accounts</p>
              <p className="text-3xl font-bold text-gold-400">4</p>
            </GlassmorphicCard>
          </motion.div>
          <motion.div variants={itemVariants}>
            <GlassmorphicCard className="p-6 text-center">
              <p className="text-gray-500 text-sm uppercase mb-2">Total Equity</p>
              <p className="text-3xl font-bold text-blue-400">{formatCurrency(50010)}</p>
            </GlassmorphicCard>
          </motion.div>
          <motion.div variants={itemVariants}>
            <GlassmorphicCard className="p-6 text-center">
              <p className="text-gray-500 text-sm uppercase mb-2">Total Profit</p>
              <p className="text-3xl font-bold text-green-400">{formatCurrency(7510)}</p>
            </GlassmorphicCard>
          </motion.div>
          <motion.div variants={itemVariants}>
            <GlassmorphicCard className="p-6 text-center">
              <p className="text-gray-500 text-sm uppercase mb-2">Avg Win Rate</p>
              <p className="text-3xl font-bold text-purple-400">71.5%</p>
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
              <GlassmorphicCard className="overflow-hidden hover:border-gold-500/50 transition-all">
                {/* Header */}
                <div className="bg-gradient-to-r from-gold-500/10 to-blue-500/10 border-b border-white/10 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{account.botName}</h3>
                    <Badge variant="success">{account.status}</Badge>
                  </div>
                  <p className="text-sm text-gray-400">{account.broker}</p>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Account Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-white/5 p-3">
                      <p className="text-xs text-gray-500 uppercase mb-1">Account ID</p>
                      <p className="font-mono text-sm text-white">{account.accountId}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-3">
                      <p className="text-xs text-gray-500 uppercase mb-1">Server</p>
                      <p className="text-sm text-white">{account.server}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 p-4">
                      <p className="text-xs text-gray-400 uppercase mb-2">Balance</p>
                      <p className="text-lg font-bold text-blue-400">{formatCurrency(account.balance)}</p>
                    </div>
                    <div className="rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 p-4">
                      <p className="text-xs text-gray-400 uppercase mb-2">Equity</p>
                      <p className="text-lg font-bold text-green-400">{formatCurrency(account.equity)}</p>
                    </div>
                  </div>

                  {/* Performance */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Profit</p>
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-green-400" />
                        <span className="text-lg font-bold text-green-400">{formatCurrency(account.profit)}</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Return %</p>
                      <p className="text-lg font-bold text-gold-400">{formatPercent(account.pnlPercent)}</p>
                    </div>
                  </div>

                  {/* Trade Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Trades</p>
                      <p className="text-lg font-bold text-white">{account.trades}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <p className="text-xs text-gray-500 uppercase mb-2">Win Rate</p>
                      <p className="text-lg font-bold text-white">{account.winRate}%</p>
                    </div>
                  </div>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          className="mt-12 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-yellow-400">
            ⚠️ Past performance does not guarantee future results. All trading involves substantial risk.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
