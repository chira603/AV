'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Container, GlassmorphicCard, Button } from '@/components/Common';
import { PRICING_PACKAGES } from '@/lib/constants';
import { Check, ArrowLeft } from 'lucide-react';

export default function PurchasePage() {
  const [selectedPackage, setSelectedPackage] = useState<string>('1');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    discountCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');

  const selectedPkg = PRICING_PACKAGES.find((p) => p.id === selectedPackage);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle payment processing
    alert('Payment processing initiated. This would connect to your payment gateway.');
  };

  const discount = formData.discountCode === 'SAVE10' ? 10 : 0;
  const subtotal = selectedPkg?.price || 0;
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-black to-blue-950/20 py-20">
      <Container>
        {/* Header */}
        <Link
          href="/pricing"
          className="mb-6 inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Pricing
        </Link>

        <motion.h1
          className="mb-12 text-4xl font-bold text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Secure Checkout
        </motion.h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <GlassmorphicCard className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-white">Package Selection</h2>

                {/* Package Selector */}
                <div className="mb-8 grid gap-4 sm:grid-cols-2">
                  {PRICING_PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg.id)}
                      className={`rounded-lg border-2 p-4 text-left transition-all ${
                        selectedPackage === pkg.id
                          ? 'border-gold-500 bg-gold-500/10'
                          : 'border-white/10 hover:border-white/20 bg-white/5'
                      }`}
                    >
                      <p className="font-semibold text-white">{pkg.name}</p>
                      <p className="text-lg font-bold text-gold-400">${pkg.price}</p>
                      <p className="text-xs text-gray-500">{pkg.duration}</p>
                    </button>
                  ))}
                </div>

                <hr className="my-8 border-white/10" />

                <h2 className="mb-6 text-2xl font-bold text-white">Customer Information</h2>

                <form onSubmit={handlePayment} className="space-y-6">
                  {/* Name Row */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Country *</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                    >
                      <option value="">Select country</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <hr className="my-8 border-white/10" />

                  <h2 className="mb-6 text-2xl font-bold text-white">Payment Method</h2>

                  {/* Payment Methods */}
                  <div className="space-y-3">
                    {[
                      { value: 'card', label: 'Credit / Debit Card' },
                      { value: 'bank', label: 'Bank Transfer' },
                      { value: 'crypto', label: 'Cryptocurrency' },
                    ].map((method) => (
                      <label key={method.value} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="payment"
                          value={method.value}
                          checked={paymentMethod === method.value}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-white">{method.label}</span>
                      </label>
                    ))}
                  </div>

                  <hr className="my-8 border-white/10" />

                  {/* Discount Code */}
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Discount Code</label>
                    <input
                      type="text"
                      name="discountCode"
                      value={formData.discountCode}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                      placeholder="e.g., SAVE10"
                    />
                    <p className="mt-2 text-xs text-gray-500">Use code &quot;SAVE10&quot; for 10% discount</p>
                  </div>

                  {/* Terms */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" required className="mt-1" />
                    <span className="text-sm text-gray-400">
                      I agree to the Terms & Conditions and Privacy Policy
                    </span>
                  </label>

                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handlePayment}
                  >
                    Complete Purchase
                  </Button>
                </form>
              </GlassmorphicCard>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <GlassmorphicCard className="sticky top-28 p-8">
                <h3 className="mb-6 text-xl font-bold text-white">Order Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 mb-1">Package</p>
                    <p className="font-semibold text-white">{selectedPkg?.name}</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 mb-1">License Keys</p>
                    <p className="font-semibold text-white">{selectedPkg?.licenseKeys}</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-sm text-gray-500 mb-1">Duration</p>
                    <p className="font-semibold text-white">{selectedPkg?.duration}</p>
                  </div>
                </div>

                <hr className="my-6 border-white/10" />

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <p className="text-gray-400">Subtotal</p>
                    <p className="text-white font-semibold">${subtotal}</p>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <p>Discount ({discount}%)</p>
                      <p>-${discountAmount.toFixed(2)}</p>
                    </div>
                  )}
                </div>

                <hr className="my-6 border-white/10" />

                <div className="mb-6 flex justify-between">
                  <p className="text-lg font-bold text-white">Total</p>
                  <p className="text-2xl font-bold text-gold-400">${total.toFixed(2)}</p>
                </div>

                {/* Security Badge */}
                <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-center">
                  <p className="text-sm text-green-400">🔒 Secure Payment</p>
                </div>

                {/* Features */}
                <div className="mt-6 space-y-2">
                  {selectedPkg?.features.slice(0, 3).map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      <Check size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </GlassmorphicCard>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
