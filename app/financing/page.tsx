'use client';

import { sendToTelegram } from '@/lib/telegram';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  Calculator,
  CheckCircle,
  Shield,
  Clock,
  FileText,
  Send as Phone,
  Send,
  DollarSign,
  Percent,
  TrendingUp,
  Check,
} from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FinancingCalculator } from '@/components/sections/financing-calculator';
import { siteConfig, financingInfo } from '@/lib/config';

export default function FinancingPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    employmentStatus: '',
    monthlyIncome: '',
    socialSecurityLast4: '',
    dateOfBirth: '',
    vehicleInterest: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendToTelegram(formData);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      {/* Page Header */}
      <Section background="spotlight" spacing="md">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-8"
          >
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3">
              {financingInfo.subtitle}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
              {financingInfo.title}
            </h1>
            <p className="text-xl text-chrome-400 max-w-2xl mx-auto">
              Get pre-approved in minutes with our quick and secure application.
              Competitive rates tailored to your needs.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Benefits Bar */}
      <Section background="dark" spacing="sm">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-chrome-300">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-accent-500" />
              <span><strong className="text-white">Quick</strong> Approval</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-chrome-700" />
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-accent-500" />
              <span><strong className="text-white">Secure</strong> Application</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-chrome-700" />
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-accent-500" />
              <span><strong className="text-white">All Credit</strong> Welcome</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-chrome-700" />
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-accent-500" />
              <span><strong className="text-white">Competitive</strong> Rates</span>
            </div>
          </div>
        </Container>
      </Section>

      {/* Financing Overview */}
      <Section background="darker" spacing="xl">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3">
                Easy Financing
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
                Financing Made Simple
              </h2>
              <p className="text-chrome-400 text-lg mb-8 leading-relaxed">
                {financingInfo.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {financingInfo.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent-600/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-accent-500" />
                    </div>
                    <span className="text-chrome-300">{benefit}</span>
                  </div>
                ))}
              </div>

              <a href="#apply">
                <Button variant="primary" size="lg">
                  Apply Now
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {financingInfo.creditTiers.map((tier, index) => (
                <Card
                  key={tier.tier}
                  variant={index === 0 ? 'premium' : 'default'}
                  padding="lg"
                  hover
                >
                  {index === 0 && (
                    <Badge variant="new" className="mb-3">
                      Best Rate
                    </Badge>
                  )}
                  <h3 className="font-bold text-white text-lg mb-1">
                    {tier.tier} Credit
                  </h3>
                  <p className="text-chrome-500 text-sm mb-3">
                    Score: {tier.score}
                  </p>
                  <p className="text-accent-500 font-bold text-xl">
                    {tier.rate}
                  </p>
                </Card>
              ))}
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Payment Calculator */}
      <FinancingCalculator />

      {/* How It Works */}
      <Section background="darker" spacing="xl">
        <Container>
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3">
              Simple Process
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                icon: FileText,
                title: 'Apply Online',
                description: 'Complete our secure online application in just a few minutes.',
              },
              {
                step: '2',
                icon: Clock,
                title: 'Quick Review',
                description: 'Our finance team reviews your application and contacts you promptly.',
              },
              {
                step: '3',
                icon: CheckCircle,
                title: 'Get Approved',
                description: 'Receive your pre-approval with competitive rate options.',
              },
              {
                step: '4',
                icon: CreditCard,
                title: 'Drive Away',
                description: 'Choose your vehicle, complete the paperwork, and drive home happy!',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-primary-900/50 border border-chrome-700/30 flex items-center justify-center mx-auto">
                    <item.icon className="w-10 h-10 text-accent-500" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent-600 text-white font-bold flex items-center justify-center text-sm shadow-glow-red">
                    {item.step}
                  </div>
                </div>
                <h3 className="font-bold text-white text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-chrome-400 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Application Form */}
      <Section background="gradient" spacing="xl" id="apply">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3">
                Get Started
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
                Finance Application
              </h2>
              <p className="text-chrome-400">
                Complete the form below to get pre-approved. All information is encrypted and secure.
              </p>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card variant="premium" padding="lg" className="text-center">
                  <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-white mb-4">
                    Almost done
                  </h2>
                  <p className="text-chrome-400 mb-6">
                    Your message is ready. Press Send in Telegram to submit it.
                  </p>
                  <p className="text-sm text-chrome-500 mb-6">
                    For immediate assistance, call{' '}
                    <a
                      href={siteConfig.telegram}
                      className="text-accent-500 font-semibold"
                    >
                      Telegram
                    </a>
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Submit Another Application
                  </Button>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card variant="premium" padding="lg">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Personal Information */}
                    <div>
                      <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-accent-500" />
                        Personal Information
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            First Name *
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            Date of Birth *
                          </label>
                          <input
                            type="date"
                            name="dateOfBirth"
                            value={formData.dateOfBirth}
                            onChange={handleChange}
                            className="input-field"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-accent-500" />
                        Address Information
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            Street Address *
                          </label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            City *
                          </label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                              State *
                            </label>
                            <input
                              type="text"
                              name="state"
                              value={formData.state}
                              onChange={handleChange}
                              className="input-field"
                              maxLength={2}
                              required
                            />
                          </div>
                          <div>
                            <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                              ZIP *
                            </label>
                            <input
                              type="text"
                              name="zip"
                              value={formData.zip}
                              onChange={handleChange}
                              className="input-field"
                              maxLength={5}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Employment */}
                    <div>
                      <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                        <Percent className="w-5 h-5 text-accent-500" />
                        Employment Information
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            Employment Status *
                          </label>
                          <select
                            name="employmentStatus"
                            value={formData.employmentStatus}
                            onChange={handleChange}
                            className="select-field"
                            required
                          >
                            <option value="">Select...</option>
                            <option value="employed">Employed Full-Time</option>
                            <option value="partTime">Employed Part-Time</option>
                            <option value="selfEmployed">Self-Employed</option>
                            <option value="retired">Retired</option>
                            <option value="student">Student</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                            Monthly Income *
                          </label>
                          <select
                            name="monthlyIncome"
                            value={formData.monthlyIncome}
                            onChange={handleChange}
                            className="select-field"
                            required
                          >
                            <option value="">Select...</option>
                            <option value="under5000">Under $5,000</option>
                            <option value="5000-10000">$5,000 - $10,000</option>
                            <option value="10000-20000">$10,000 - $20,000</option>
                            <option value="20000-35000">$20,000 - $35,000</option>
                            <option value="35000-50000">$35,000 - $50,000</option>
                            <option value="over50000">Over $50,000</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Vehicle Interest */}
                    <div>
                      <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-accent-500" />
                        Vehicle Interest
                      </h3>
                      <div>
                        <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">
                          What type of vehicle are you interested in?
                        </label>
                        <select
                          name="vehicleInterest"
                          value={formData.vehicleInterest}
                          onChange={handleChange}
                          className="select-field"
                        >
                          <option value="">No preference</option>
                          <option value="new">New Vehicle</option>
                          <option value="cpo">Certified Pre-Owned</option>
                          <option value="used">Pre-Owned</option>
                          <option value="specific">I have a specific vehicle in mind</option>
                        </select>
                      </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="bg-primary-900/50 p-4 rounded-xl border border-chrome-800/30">
                      <p className="text-xs text-chrome-500">
                        <strong className="text-chrome-400">Privacy Notice:</strong> By submitting this application, you
                        authorize {siteConfig.name} and its financing partners to obtain your
                        credit report and verify the information provided. Your information is
                        encrypted and will only be used for the purpose of processing your
                        financing application.
                      </p>
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      rightIcon={<Send className="w-5 h-5" />}
                    >
                      Submit Application
                    </Button>
                  </form>
                </Card>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="dark" spacing="md">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Have Questions About Financing?
              </h2>
              <p className="text-chrome-400">
                Our finance team is here to help you find the best solution for your budget.
              </p>
            </div>
            <a href={siteConfig.telegram}>
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Phone className="w-5 h-5" />}
              >
                Telegram
              </Button>
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
