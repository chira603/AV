'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Container, Button, GlassmorphicCard, SectionTitle } from '@/components/Common';
import { PRICING_PACKAGES } from '@/lib/constants';
import { Check } from 'lucide-react';

export default function PricingPage() {
  const [selectedPackage, setSelectedPackage] = React.useState<string | null>(null);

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
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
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
          <SectionTitle>ALGOVORTEX EA Packages</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-gray-400 mx-auto">
            Choose the perfect plan for your trading needs. All packages include premium support and regular updates.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {PRICING_PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              variants={itemVariants}
              onMouseEnter={() => setSelectedPackage(pkg.id)}
              onMouseLeave={() => setSelectedPackage(null)}
            >
              <GlassmorphicCard
                className={`flex flex-col h-full overflow-hidden transition-all duration-300 ${
                  selectedPackage === pkg.id ? 'border-gold-500/50 ring-1 ring-gold-500/20' : ''
                } ${index === 3 ? 'lg:ring-2 lg:ring-gold-500/30' : ''}`}
              >
                {/* Premium Badge */}
                {index === 3 && (
                  <div className="bg-gradient-to-r from-gold-500/20 to-blue-500/20 border-b border-gold-500/30 px-6 py-3">
                    <p className="text-center text-sm font-semibold text-gold-400">MOST POPULAR</p>
                  </div>
                )}

                {/* Header */}
                <div className="border-b border-white/10 p-6">
                  <h3 className="mb-2 text-2xl font-bold text-white">{pkg.name}</h3>
                  <p className="text-gray-400">{pkg.licenseKeys} License Key{pkg.licenseKeys > 1 ? 's' : ''}</p>
                </div>

                {/* Price */}
                <div className="bg-gradient-to-r from-gold-500/10 to-transparent px-6 py-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gold-400">${pkg.price}</span>
                    <span className="text-gray-500">/{pkg.duration}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex-1 px-6 py-6 space-y-4">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check size={20} className="text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="border-t border-white/10 p-6">
                  <Link href="/purchase">
                    <Button
                      variant={index === 3 ? 'primary' : 'secondary'}
                      size="lg"
                      className="w-full"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              </GlassmorphicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Special Offer Banner */}
        <motion.div
          className="rounded-2xl border border-gold-500/30 bg-gradient-to-r from-gold-500/20 via-gold-500/10 to-blue-500/10 p-8 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-3 text-2xl font-bold text-white">Special Offer</h3>
          <p className="mb-4 text-lg text-gray-300">
            Open an account under our referral and receive an additional <span className="text-gold-400 font-bold">10% discount</span>
          </p>
          <Button variant="primary">Learn About Referral Program</Button>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GlassmorphicCard className="overflow-hidden">
            <div className="p-8">
              <h3 className="mb-8 text-2xl font-bold text-white">Package Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-4 px-4 text-gray-400 font-semibold">Feature</th>
                      {PRICING_PACKAGES.map((pkg) => (
                        <th key={pkg.id} className="text-center py-4 px-4 text-white font-semibold">
                          {pkg.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 text-gray-300">License Keys</td>
                      {PRICING_PACKAGES.map((pkg) => (
                        <td key={pkg.id} className="text-center py-4 px-4 text-white">
                          {pkg.licenseKeys}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 text-gray-300">Duration</td>
                      {PRICING_PACKAGES.map((pkg) => (
                        <td key={pkg.id} className="text-center py-4 px-4 text-white">
                          {pkg.duration}
                        </td>
                      ))}
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 text-gray-300">Supported Pairs</td>
                      {PRICING_PACKAGES.map((pkg) => (
                        <td key={pkg.id} className="text-center py-4 px-4 text-white">
                          {pkg.pairs.join(', ')}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </GlassmorphicCard>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-8 text-3xl font-bold text-center text-white">Frequently Asked Questions</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                q: 'Can I upgrade my package later?',
                a: 'Yes, you can upgrade anytime. We\'ll prorate the difference based on your remaining time.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept credit cards, bank transfers, and cryptocurrency payments.',
              },
              {
                q: 'Is there a refund policy?',
                a: '30-day money-back guarantee if you\'re not satisfied with our service.',
              },
              {
                q: 'Do prices include support?',
                a: 'Yes, all packages include email and chat support. Elite includes 24/7 priority support.',
              },
            ].map((item, idx) => (
              <GlassmorphicCard key={idx} className="p-6">
                <h4 className="mb-3 font-semibold text-white">{item.q}</h4>
                <p className="text-gray-400 text-sm">{item.a}</p>
              </GlassmorphicCard>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
