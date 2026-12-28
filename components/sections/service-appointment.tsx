'use client';

import { sendToTelegram } from '@/lib/telegram';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Send as Phone,
  Car,
  Wrench,
  MessageSquare,
  CheckCircle,
  Send,
} from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { siteConfig, services } from '@/lib/config';

interface ServiceAppointmentProps {
  showSidebar?: boolean;
  background?: 'white' | 'dark';
}

export function ServiceAppointment({
  showSidebar = true,
  background = 'white',
}: ServiceAppointmentProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleYear: '',
    vehicleMake: '',
    vehicleModel: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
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

  if (isSubmitted) {
    return (
      <Section background={background} spacing="lg">
        <Container size="sm">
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
                Almost done
              </h2>
              <p className="text-secondary-600 mb-6">
                Your message is ready. Press Send in Telegram to submit it.
              </p>
              <p className="text-sm text-secondary-500 mb-6">
                If you need immediate assistance, please write to us on{' '}
                <a
                  href={siteConfig.telegram}
                  className="text-primary-600 font-semibold"
                >
                  Telegram
                </a>
              </p>
              <Button
                variant="primary"
                onClick={() => setIsSubmitted(false)}
              >
                Schedule Another Appointment
              </Button>
            </Card>
          </motion.div>
        </Container>
      </Section>
    );
  }

  return (
    <Section background={background} spacing="lg">
      <Container>
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Service Department
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mt-2">
            Schedule Your Service Appointment
          </h2>
          <p className="text-secondary-600 mt-4 max-w-2xl mx-auto">
            Our expert technicians are ready to keep your vehicle running at its best.
            Schedule your appointment online and well confirm within 24 hours.
          </p>
        </div>

        <div className={`grid ${showSidebar ? 'lg:grid-cols-3' : ''} gap-8`}>
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={showSidebar ? 'lg:col-span-2' : ''}
          >
            <Card padding="lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary-600" />
                    Contact Information
                  </h3>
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
                </div>

                {/* Vehicle Information */}
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                    <Car className="w-5 h-5 text-primary-600" />
                    Vehicle Information
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Year *
                      </label>
                      <input
                        type="text"
                        name="vehicleYear"
                        value={formData.vehicleYear}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="2024"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Make *
                      </label>
                      <input
                        type="text"
                        name="vehicleMake"
                        value={formData.vehicleMake}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Toyota"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Model *
                      </label>
                      <input
                        type="text"
                        name="vehicleModel"
                        value={formData.vehicleModel}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Camry"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-primary-600" />
                    Service Needed
                  </h3>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="select-field"
                    required
                  >
                    <option value="">Select a service...</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.slug}>
                        {service.name} - {service.price}
                      </option>
                    ))}
                    <option value="other">Other Service</option>
                  </select>
                </div>

                {/* Date & Time */}
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary-600" />
                    Preferred Date & Time
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Preferred Time
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="select-field"
                      >
                        <option value="">Any time</option>
                        <option value="morning">Morning (7AM - 10AM)</option>
                        <option value="midday">Midday (10AM - 1PM)</option>
                        <option value="afternoon">Afternoon (1PM - 4PM)</option>
                        <option value="evening">Evening (4PM - 6PM)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Additional Comments */}
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary-600" />
                    Additional Comments
                  </h3>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="input-field resize-none"
                    placeholder="Please describe any specific issues or concerns with your vehicle..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<Send className="w-5 h-5" />}
                >
                  Request Appointment
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Sidebar */}
          {showSidebar && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card variant="dark" padding="lg" className="mb-6">
                <h3 className="font-bold text-white mb-4">Service Hours</h3>
                <ul className="space-y-3 text-secondary-300">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-white">{siteConfig.hours.service.weekdays}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-white">{siteConfig.hours.service.saturday}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-white">{siteConfig.hours.service.sunday}</span>
                  </li>
                </ul>
              </Card>

              <Card padding="lg" className="mb-6">
                <h3 className="font-bold text-secondary-900 mb-4">Contact Service</h3>
                <div className="space-y-4">
                  <a
                    href={siteConfig.telegram}
                    className="flex items-center gap-3 text-secondary-700 hover:text-primary-600 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-primary-600" />
                    Telegram
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-secondary-700 hover:text-primary-600 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-primary-600" />
                    {siteConfig.email}
                  </a>
                </div>
              </Card>

              <Card padding="lg" variant="outlined">
                <h3 className="font-bold text-secondary-900 mb-4">Why Service With Us?</h3>
                <ul className="space-y-3">
                  {[
                    'Factory-trained technicians',
                    'Genuine OEM parts',
                    'Competitive pricing',
                    'Complimentary multi-point inspection',
                    'Comfortable waiting area',
                    'Shuttle service available',
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-secondary-700 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          )}
        </div>
      </Container>
    </Section>
  );
}
