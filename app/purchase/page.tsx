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
    <section className="min-h-screen trading-bg py-20">
      <Container>
        {/* Header */}
        <Link
          href="/pricing"
          className="mb-6 inline-flex items-center gap-2 text-accent-green hover:text-accent-green/80 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Pricing
        </Link>

        <motion.h1
          className="mb-12 text-4xl font-bold text-foreground"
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
                <h2 className="mb-6 text-2xl font-bold text-foreground">Package Selection</h2>

                {/* Package Selector */}
                <div className="mb-8 grid gap-4 sm:grid-cols-2">
                  {PRICING_PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg.id)}
                      className={`rounded-lg border-2 p-4 text-left transition-all ${
                        selectedPackage === pkg.id
                          ? 'border-accent-green bg-accent-green/10'
                          : 'border-subtle hover:border-accent-green/30 bg-panel'
                      }`}
                    >
                      <p className="font-semibold text-foreground">{pkg.name}</p>
                      <p className="text-lg font-bold text-accent-green">${pkg.price}</p>
                      <p className="text-xs text-muted">{pkg.duration}</p>
                    </button>
                  ))}
                </div>

                <hr className="my-8 border-subtle" />

                <h2 className="mb-6 text-2xl font-bold text-foreground">Customer Information</h2>

                <form onSubmit={handlePayment} className="space-y-6">
                  {/* Name Row */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-subtle bg-panel px-4 py-3 text-foreground placeholder-gray-500 transition-colors focus:border-accent-green/50 focus:outline-none"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-subtle bg-panel px-4 py-3 text-foreground placeholder-gray-500 transition-colors focus:border-accent-green/50 focus:outline-none"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-subtle bg-panel px-4 py-3 text-foreground placeholder-gray-500 transition-colors focus:border-accent-green/50 focus:outline-none"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-subtle bg-panel px-4 py-3 text-foreground placeholder-gray-500 transition-colors focus:border-accent-green/50 focus:outline-none"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Country *</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-subtle bg-panel px-4 py-3 text-foreground transition-colors focus:border-accent-green/50 focus:outline-none"
                    >
                      <option value="">Select country</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <hr className="my-8 border-subtle" />

                  <h2 className="mb-6 text-2xl font-bold text-foreground">Payment Method</h2>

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
                        <span className="text-foreground">{method.label}</span>
                      </label>
                    ))}
                  </div>

                  <hr className="my-8 border-subtle" />

                  {/* Discount Code */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Discount Code</label>
                    <input
                      type="text"
                      name="discountCode"
                      value={formData.discountCode}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-subtle bg-panel px-4 py-3 text-foreground placeholder-gray-500 transition-colors focus:border-accent-green/50 focus:outline-none"
                      placeholder="e.g., SAVE10"
                    />
                    <p className="mt-2 text-xs text-muted">Use code &quot;SAVE10&quot; for 10% discount</p>
                  </div>

                  {/* Terms */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" required className="mt-1" />
                    <span className="text-sm text-muted">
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
                <h3 className="mb-6 text-xl font-bold text-foreground">Order Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted mb-1">Package</p>
                    <p className="font-semibold text-foreground">{selectedPkg?.name}</p>
                  </div>
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted mb-1">License Keys</p>
                    <p className="font-semibold text-foreground">{selectedPkg?.licenseKeys}</p>
                  </div>
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted mb-1">Duration</p>
                    <p className="font-semibold text-foreground">{selectedPkg?.duration}</p>
                  </div>
                </div>

                <hr className="my-6 border-subtle" />

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <p className="text-muted">Subtotal</p>
                    <p className="text-foreground font-semibold">${subtotal}</p>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-accent-green">
                      <p>Discount ({discount}%)</p>
                      <p>-${discountAmount.toFixed(2)}</p>
                    </div>
                  )}
                </div>

                <hr className="my-6 border-subtle" />

                <div className="mb-6 flex justify-between">
                  <p className="text-lg font-bold text-foreground">Total</p>
                  <p className="text-2xl font-bold text-accent-green">${total.toFixed(2)}</p>
                </div>

                {/* Security Badge */}
                <div className="rounded-lg border border-accent-green/30 bg-accent-green/10 p-4 text-center">
                  <p className="text-sm text-accent-green">🔒 Secure Payment</p>
                </div>

                {/* Features */}
                <div className="mt-6 space-y-2">
                  {selectedPkg?.features.slice(0, 3).map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      <Check size={16} className="text-accent-green mt-0.5 flex-shrink-0" />
                      <span className="text-muted">{feature}</span>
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
