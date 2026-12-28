'use client';

import { sendToTelegram } from '@/lib/telegram';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send as Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Car,
  Wrench,
  CheckCircle,
} from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ServiceAppointment } from '@/components/sections/service-appointment';
import { siteConfig } from '@/lib/config';

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<'general' | 'service'>('general');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendToTelegram(formData);
    // In production, this would submit to an API
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      {/* Page Header */}
      <Section background="dark" spacing="md">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-secondary-300 max-w-2xl mx-auto">
              We&apos;re here to help. Reach out to us with any questions about our vehicles or services.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Contact Info Cards */}
      <Section background="white" spacing="md">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-16 relative z-10">
            {[
              {
                icon: Phone,
                title: 'Telegram',
                content: 'Write to us',
                action: siteConfig.telegram,
              },
              {
                icon: Mail,
                title: 'Email',
                content: siteConfig.email,
                action: `mailto:${siteConfig.email}`,
              },
              {
                icon: MapPin,
                title: 'Address',
                content: `${siteConfig.address.city}, ${siteConfig.address.state}`,
                action: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.address.full)}`,
              },
              {
                icon: Clock,
                title: 'Hours',
                content: 'Mon-Fri: 9AM-8PM',
                action: null,
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card padding="lg" className="text-center h-full">
                  <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h3 className="font-bold text-secondary-900 mb-2">{item.title}</h3>
                  {item.action ? (
                    <a
                      href={item.action}
                      target={item.action.startsWith('http') ? '_blank' : undefined}
                      rel={item.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-primary-600 hover:text-primary-700 font-semibold"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <span className="text-secondary-600">{item.content}</span>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Tab Navigation */}
      <Section background="white" spacing="sm">
        <Container>
          <div className="flex justify-center gap-4">
            <Button
              variant={activeTab === 'general' ? 'primary' : 'outline'}
              size="lg"
              leftIcon={<MessageSquare className="w-5 h-5" />}
              onClick={() => setActiveTab('general')}
            >
              General Inquiry
            </Button>
            <Button
              variant={activeTab === 'service' ? 'primary' : 'outline'}
              size="lg"
              leftIcon={<Wrench className="w-5 h-5" />}
              onClick={() => setActiveTab('service')}
            >
              Schedule Service
            </Button>
          </div>
        </Container>
      </Section>

      {/* General Contact Form */}
      {activeTab === 'general' && (
        <Section background="white" spacing="lg">
          <Container>
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card padding="lg" className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-display font-bold text-secondary-900 mb-4">
                        Message Sent!
                      </h2>
                      <p className="text-secondary-600 mb-6">
                        Your message is ready. Press Send in Telegram to submit it.
                      </p>
                      <Button
                        variant="primary"
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            phone: '',
                            subject: '',
                            message: '',
                          });
                        }}
                      >
                        Send Another Message
                      </Button>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card padding="lg">
                      <h2 className="text-2xl font-display font-bold text-secondary-900 mb-6">
                        Send Us a Message
                      </h2>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-secondary-700 mb-2">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              className="input-field"
                              placeholder="John Doe"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-secondary-700 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="input-field"
                              placeholder="john@example.com"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-secondary-700 mb-2">
                              Subject *
                            </label>
                            <select
                              name="subject"
                              value={formData.subject}
                              onChange={handleChange}
                              className="select-field"
                              required
                            >
                              <option value="">Select a topic...</option>
                              <option value="sales">Vehicle Sales Inquiry</option>
                              <option value="trade">Trade-In Appraisal</option>
                              <option value="financing">Financing Question</option>
                              <option value="service">Service Question</option>
                              <option value="parts">Parts Department</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">
                            Message *
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={6}
                            className="input-field resize-none"
                            placeholder="How can we help you today?"
                            required
                          />
                        </div>

                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          fullWidth
                          rightIcon={<Send className="w-5 h-5" />}
                        >
                          Send Message
                        </Button>
                      </form>
                    </Card>
                  </motion.div>
                )}
              </div>

              {/* Sidebar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-6"
              >
                {/* Hours Card */}
                <Card variant="dark" padding="lg">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary-500" />
                    Business Hours
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-primary-400 font-semibold mb-2">Sales</h4>
                      <ul className="text-secondary-300 text-sm space-y-1">
                        <li className="flex justify-between">
                          <span>Mon - Fri</span>
                          <span>{siteConfig.hours.sales.weekdays}</span>
                        </li>
                        <li className="flex justify-between">
                          <span>Saturday</span>
                          <span>{siteConfig.hours.sales.saturday}</span>
                        </li>
                        <li className="flex justify-between">
                          <span>Sunday</span>
                          <span>{siteConfig.hours.sales.sunday}</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-primary-400 font-semibold mb-2">Service</h4>
                      <ul className="text-secondary-300 text-sm space-y-1">
                        <li className="flex justify-between">
                          <span>Mon - Fri</span>
                          <span>{siteConfig.hours.service.weekdays}</span>
                        </li>
                        <li className="flex justify-between">
                          <span>Saturday</span>
                          <span>{siteConfig.hours.service.saturday}</span>
                        </li>
                        <li className="flex justify-between">
                          <span>Sunday</span>
                          <span>{siteConfig.hours.service.sunday}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Location Card */}
                <Card padding="lg">
                  <h3 className="font-bold text-secondary-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    Our Location
                  </h3>
                  <p className="text-secondary-600 mb-4">
                    {siteConfig.address.full}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address.full)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" fullWidth>
                      Get Directions
                    </Button>
                  </a>
                </Card>

                {/* Quick Links */}
                <Card padding="lg" variant="outlined">
                  <h3 className="font-bold text-secondary-900 mb-4">Quick Links</h3>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="/inventory"
                        className="flex items-center gap-2 text-secondary-700 hover:text-primary-600 transition-colors"
                      >
                        <Car className="w-4 h-4" />
                        Browse Inventory
                      </a>
                    </li>
                    <li>
                      <a
                        href="/financing"
                        className="flex items-center gap-2 text-secondary-700 hover:text-primary-600 transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Get Pre-Approved
                      </a>
                    </li>
                    <li>
                      <a
                        href="/specials"
                        className="flex items-center gap-2 text-secondary-700 hover:text-primary-600 transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        View Specials
                      </a>
                    </li>
                  </ul>
                </Card>
              </motion.div>
            </div>
          </Container>
        </Section>
      )}

      {/* Service Appointment Form */}
      {activeTab === 'service' && (
        <ServiceAppointment background="white" />
      )}

      {/* Map Section */}
      <Section background="white" spacing="md">
        <Container>
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden bg-secondary-200">
            {/* Map placeholder - in production, use Google Maps embed */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <p className="text-secondary-600 mb-4">Interactive map would be displayed here</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address.full)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary">
                    Open in Google Maps
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
