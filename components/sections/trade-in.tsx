'use client';

import { sendToTelegram } from '@/lib/telegram';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, DollarSign, Check, ArrowRight, Gauge, Calendar, Palette } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { tradeInInfo } from '@/lib/config';

export function TradeIn() {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    mileage: '',
    condition: '',
    color: '',
    name: '',
    email: '',
    phone: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendToTelegram(formData);
    // Handle form submission
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <Section background="gradient" spacing="xl">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3">
              {tradeInInfo.subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
              {tradeInInfo.title}
            </h2>
            <p className="text-chrome-400 text-lg mb-8 leading-relaxed">
              {tradeInInfo.description}
            </p>

            {/* Benefits */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {tradeInInfo.benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-600/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-accent-500" />
                  </div>
                  <span className="text-chrome-300 text-sm">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Trust Indicator */}
            <Card variant="glass" padding="md">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-accent-600 flex items-center justify-center shadow-glow-red">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">Instant Preliminary Offer</p>
                  <p className="text-chrome-400 text-sm">Get an estimate in under 2 minutes</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Content - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <Card variant="premium" padding="lg" className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-600/20 flex items-center justify-center">
                  <Check className="w-10 h-10 text-accent-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Almost done</h3>
                <p className="text-chrome-400 mb-6">
                  Your message is ready. Press Send in Telegram to submit it.
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Submit Another Vehicle
                </Button>
              </Card>
            ) : (
              <Card variant="premium" padding="lg">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-accent-600 flex items-center justify-center shadow-glow-red">
                    <Car className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Vehicle Information</h3>
                    <p className="text-chrome-400 text-sm">Tell us about your vehicle</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Make</label>
                      <select
                        name="make"
                        value={formData.make}
                        onChange={handleChange}
                        className="select-field"
                        required
                      >
                        <option value="">Select Make</option>
                        <option value="audi">Audi</option>
                        <option value="bmw">BMW</option>
                        <option value="mercedes">Mercedes-Benz</option>
                        <option value="porsche">Porsche</option>
                        <option value="lexus">Lexus</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Model</label>
                      <input
                        type="text"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        placeholder="e.g., 911"
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        Year
                      </label>
                      <select
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        className="select-field"
                        required
                      >
                        <option value="">Select Year</option>
                        {Array.from({ length: 15 }, (_, i) => 2024 - i).map(year => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                        <Gauge className="w-3 h-3 inline mr-1" />
                        Mileage
                      </label>
                      <input
                        type="text"
                        name="mileage"
                        value={formData.mileage}
                        onChange={handleChange}
                        placeholder="e.g., 25,000"
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Condition</label>
                      <select
                        name="condition"
                        value={formData.condition}
                        onChange={handleChange}
                        className="select-field"
                        required
                      >
                        <option value="">Select Condition</option>
                        <option value="excellent">Excellent</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                        <Palette className="w-3 h-3 inline mr-1" />
                        Color
                      </label>
                      <input
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                        placeholder="e.g., Silver"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div className="border-t border-chrome-800/50 pt-5 mt-6">
                    <p className="text-white font-semibold mb-4">Contact Information</p>
                    <div className="space-y-4">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className="input-field"
                        required
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email Address"
                          className="input-field"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                  >
                    Get My Instant Offer
                  </Button>

                  <p className="text-chrome-500 text-xs text-center">
                    By submitting, you agree to our privacy policy. No obligation.
                  </p>
                </form>
              </Card>
            )}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
