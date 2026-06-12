'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container, GlassmorphicCard, SectionTitle, Button } from '@/components/Common';
import { Mail, MessageSquare, Phone, Globe, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-black to-blue-950/20 py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <SectionTitle>Get In Touch</SectionTitle>
          <p className="mb-16 max-w-3xl text-center text-lg text-gray-400 mx-auto">
            Have questions? Our dedicated support team is here to help. Reach out through any channel that works best for you.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassmorphicCard className="h-full p-8">
              <h3 className="mb-8 text-xl font-bold text-white">Contact Information</h3>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gold-500/20">
                    <Mail size={24} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Email</p>
                    <a href="mailto:support@algovortex.com" className="text-gray-400 hover:text-gold-400 transition-colors">
                      support@algovortex.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/20">
                    <Phone size={24} className="text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">WhatsApp</p>
                    <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                {/* Telegram */}
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20">
                    <MessageSquare size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Telegram</p>
                    <a href="https://t.me/algovortex" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                      @algovortex
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 border-t border-white/10 pt-8">
                <p className="font-semibold text-white mb-4">Follow Us</p>
                <div className="grid grid-cols-3 gap-3">
                  <a href="#" className="flex items-center justify-center h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Globe size={20} className="text-gray-400" />
                  </a>
                  <a href="#" className="flex items-center justify-center h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <MapPin size={20} className="text-gray-400" />
                  </a>
                  <a href="#" className="flex items-center justify-center h-10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <Send size={20} className="text-gray-400" />
                  </a>
                </div>
              </div>
            </GlassmorphicCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassmorphicCard className="p-8">
              <h3 className="mb-6 text-xl font-bold text-white">Send us a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email Row */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Phone & Subject Row */}
                <div className="grid gap-6 md:grid-cols-2">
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
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10"
                    >
                      <option value="">Select subject</option>
                      <option value="support">Technical Support</option>
                      <option value="sales">Sales Inquiry</option>
                      <option value="partnership">Partnership</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-gold-500/50 focus:outline-none focus:bg-white/10 resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                {/* Submit Status */}
                {submitStatus === 'success' && (
                  <div className="rounded-lg bg-green-500/20 border border-green-500/30 p-4">
                    <p className="text-green-400 font-semibold">✓ Message sent successfully! We will get back to you soon.</p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="rounded-lg bg-red-500/20 border border-red-500/30 p-4">
                    <p className="text-red-400 font-semibold">✗ Error sending message. Please try again.</p>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  {submitStatus === 'loading' ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </GlassmorphicCard>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GlassmorphicCard className="overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-gold-500/10 to-blue-500/10 flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-400 text-lg">🗺️ Interactive Map</p>
                <p className="text-gray-500 text-sm mt-2">Coming soon</p>
              </div>
            </div>
          </GlassmorphicCard>
        </motion.div>
      </Container>
    </section>
  );
}
