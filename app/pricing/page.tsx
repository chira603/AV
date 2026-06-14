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
    <section className="min-h-screen trading-bg py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <SectionTitle>ALGOVORTEX EA Packages</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-muted mx-auto">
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
                  selectedPackage === pkg.id ? 'border-accent-green/50 ring-1 ring-accent-green/20' : ''
                } ${index === 3 ? 'lg:ring-2 lg:ring-accent-green/30' : ''}`}
              >
                {/* Premium Badge */}
                {index === 3 && (
                  <div className="bg-gradient-to-r from-accent-green/10 to-accent-red/10 border-b border-accent-green/30 px-6 py-3">
                    <p className="text-center text-sm font-semibold text-accent-green">MOST POPULAR</p>
                  </div>
                )}

                {/* Header */}
                <div className="border-b border-subtle p-6">
                  <h3 className="mb-2 text-2xl font-bold text-foreground">{pkg.name}</h3>
                  <p className="text-muted">{pkg.licenseKeys} License Key{pkg.licenseKeys > 1 ? 's' : ''}</p>
                </div>

                {/* Price */}
                <div className="bg-accent-green/10 px-6 py-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-accent-green">${pkg.price}</span>
                    <span className="text-muted">/{pkg.duration}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex-1 px-6 py-6 space-y-4">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check size={20} className="text-accent-green mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="border-t border-subtle p-6">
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
          className="rounded-2xl border border-accent-green/30 bg-gradient-to-r from-accent-green/10 via-accent-green/10 to-accent-red/10 p-8 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-3 text-2xl font-bold text-foreground">Special Offer</h3>
          <p className="mb-4 text-lg text-muted">
            Open an account under our referral and receive an additional <span className="text-accent-green font-bold">10% discount</span>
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
              <h3 className="mb-8 text-2xl font-bold text-foreground">Package Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-subtle">
                      <th className="text-left py-4 px-4 text-muted font-semibold">Feature</th>
                      {PRICING_PACKAGES.map((pkg) => (
                        <th key={pkg.id} className="text-center py-4 px-4 text-foreground font-semibold">
                          {pkg.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-subtle hover:bg-panel transition-colors">
                      <td className="py-4 px-4 text-muted">License Keys</td>
                      {PRICING_PACKAGES.map((pkg) => (
                        <td key={pkg.id} className="text-center py-4 px-4 text-foreground">
                          {pkg.licenseKeys}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-subtle hover:bg-panel transition-colors">
                      <td className="py-4 px-4 text-muted">Duration</td>
                      {PRICING_PACKAGES.map((pkg) => (
                        <td key={pkg.id} className="text-center py-4 px-4 text-foreground">
                          {pkg.duration}
                        </td>
                      ))}
                    </tr>
                    <tr className="hover:bg-panel transition-colors">
                      <td className="py-4 px-4 text-muted">Supported Pairs</td>
                      {PRICING_PACKAGES.map((pkg) => (
                        <td key={pkg.id} className="text-center py-4 px-4 text-foreground">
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
          <h3 className="mb-8 text-3xl font-bold text-center text-foreground">Frequently Asked Questions</h3>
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
                <h4 className="mb-3 font-semibold text-foreground">{item.q}</h4>
                <p className="text-muted text-sm">{item.a}</p>
              </GlassmorphicCard>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
