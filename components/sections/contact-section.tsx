'use client';

import { telegramLink } from '@/lib/telegram';

import { sendToTelegram } from '@/lib/telegram';

import { motion } from 'framer-motion';
import { Send as Phone, Mail, MapPin, Clock, Calendar, Send } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/config';

export function ContactSection() {
  return (
    <Section background="darker" spacing="xl">
      <Container>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3"
          >
            Contact Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4"
          >
            Visit Our Showroom
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-chrome-400 max-w-2xl mx-auto"
          >
            Experience our collection of luxury vehicles at one of our premier locations.
            Our concierge team is ready to assist you.
          </motion.p>
        </div>

        {/* Locations Grid */}
        <div className="mx-auto mb-16 w-full max-w-3xl">
          {siteConfig.locations.map((location) => (
            <motion.div key={location.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-8 md:p-10 shadow-2xl">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-600/30 blur-3xl" />
              <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-accent-500">Our showroom</p>
                  <h3 className="mt-3 text-3xl md:text-4xl font-bold text-white">{location.city}</h3>
                  <p className="mt-2 flex items-center gap-2 text-chrome-400"><MapPin className="w-4 h-4 shrink-0 text-accent-500" />{location.state}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <a href={siteConfig.telegram} className="flex items-center justify-center gap-3 rounded-xl bg-accent-600 px-5 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-500">
                    <Phone className="w-5 h-5 shrink-0" />Telegram
                  </a>
                  <a href={`mailto:${location.email}`} className="flex items-center justify-center gap-3 rounded-xl border border-white/15 px-4 py-4 text-sm text-white transition hover:border-accent-500">
                    <Mail className="w-5 h-5 shrink-0 text-accent-500" /><span className="break-all">{location.email}</span>
                  </a>
                  <a href="https://maps.google.com/?q=Thessaloniki%2C%20Greece" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/15 px-4 py-4 text-center text-sm font-semibold uppercase tracking-wider text-white transition hover:border-accent-500">
                    Get Directions
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hours & Contact Form */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card variant="glass" padding="lg">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-accent-600 flex items-center justify-center shadow-glow-red">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Business Hours</h3>
                  <p className="text-chrome-400 text-sm">Sales & Service schedules</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Sales Hours */}
                <div>
                  <h4 className="text-accent-500 font-semibold text-sm uppercase tracking-wider mb-4">
                    Sales Showroom
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-chrome-400">Monday - Friday</span>
                      <span className="text-white font-medium">{siteConfig.hours.sales.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-chrome-400">Saturday</span>
                      <span className="text-white font-medium">{siteConfig.hours.sales.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-chrome-400">Sunday</span>
                      <span className="text-white font-medium">{siteConfig.hours.sales.sunday}</span>
                    </div>
                  </div>
                </div>

                {/* Service Hours */}
                <div>
                  <h4 className="text-accent-500 font-semibold text-sm uppercase tracking-wider mb-4">
                    Service Center
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-chrome-400">Monday - Friday</span>
                      <span className="text-white font-medium">{siteConfig.hours.service.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-chrome-400">Saturday</span>
                      <span className="text-white font-medium">{siteConfig.hours.service.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-chrome-400">Sunday</span>
                      <span className="text-white font-medium">{siteConfig.hours.service.sunday}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-chrome-800/50">
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={siteConfig.telegram} className="flex-1">
                    <Button variant="primary" fullWidth leftIcon={<Phone className="w-4 h-4" />}>
                      Telegram
                    </Button>
                  </a>
                  <a href={telegramLink('Hello! I would like to schedule an appointment.')} className="block"><Button variant="outline" fullWidth leftIcon={<Calendar className="w-4 h-4" />}>
                    Schedule Appointment
                  </Button></a>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card variant="premium" padding="lg">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-accent-600 flex items-center justify-center shadow-glow-red">
                  <Send className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Send a Message</h3>
                  <p className="text-chrome-400 text-sm">We'll respond within 24 hours</p>
                </div>
              </div>

              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); sendToTelegram({ details: Array.from(e.currentTarget.elements).map((el) => (el as HTMLInputElement).value).filter(Boolean).join(', ') }); }}>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="input-field"
                    required
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="input-field"
                  required
                />
                <select className="select-field">
                  <option value="">Select Interest</option>
                  <option value="purchase">Vehicle Purchase</option>
                  <option value="service">Service Appointment</option>
                  <option value="parts">Parts Inquiry</option>
                  <option value="financing">Financing</option>
                  <option value="trade-in">Trade-In</option>
                  <option value="other">Other</option>
                </select>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="input-field resize-none"
                ></textarea>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
