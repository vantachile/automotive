'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Send as Phone, Clock, Shield, Award, CheckCircle } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ServicesGrid } from '@/components/sections/services-grid';
import { ServiceAppointment } from '@/components/sections/service-appointment';
import { services, siteConfig } from '@/lib/config';

export default function ServicesPage() {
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
              Service Center
            </h1>
            <p className="text-xl text-secondary-300 max-w-2xl mx-auto">
              Expert auto care from factory-trained technicians. We service all makes and models.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Quick Info Bar */}
      <Section background="accent" spacing="sm">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-white">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <span><a href={siteConfig.telegram}><strong>Telegram</strong></a></span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white/30" />
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5" />
              <span>Mon-Fri: <strong>{siteConfig.hours.service.weekdays}</strong></span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white/30" />
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5" />
              <span><strong>Free</strong> Multi-Point Inspection</span>
            </div>
          </div>
        </Container>
      </Section>

      {/* Services Grid */}
      <Section background="white" spacing="lg">
        <Container>
          <ServicesGrid
            services={services}
            title="Our Services"
            subtitle="What We Offer"
            columns={4}
          />
        </Container>
      </Section>

      {/* Why Service With Us */}
      <Section background="white" spacing="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                Expert Care
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mt-2 mb-6">
                Why Service With {siteConfig.name}?
              </h2>
              <p className="text-secondary-600 mb-8">
                Our state-of-the-art service center is equipped with the latest diagnostic
                equipment and staffed by ASE-certified technicians who know your vehicle
                inside and out.
              </p>

              <div className="space-y-4">
                {[
                  'Factory-trained & ASE-certified technicians',
                  'Genuine OEM and quality aftermarket parts',
                  'Competitive, transparent pricing',
                  'Complimentary multi-point inspection with every service',
                  'Comfortable waiting area with WiFi',
                  'Shuttle service and loaner vehicles available',
                  '12-month / 12,000-mile warranty on repairs',
                  'Online appointment scheduling',
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-secondary-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-6"
            >
              <Card padding="lg" className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-secondary-900 mb-1">35+</div>
                <p className="text-secondary-600 text-sm">Years of Experience</p>
              </Card>

              <Card padding="lg" className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-secondary-900 mb-1">100%</div>
                <p className="text-secondary-600 text-sm">Satisfaction Guarantee</p>
              </Card>

              <Card padding="lg" className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-secondary-900 mb-1">Same Day</div>
                <p className="text-secondary-600 text-sm">Service Available</p>
              </Card>

              <Card padding="lg" className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-secondary-900 mb-1">200K+</div>
                <p className="text-secondary-600 text-sm">Vehicles Serviced</p>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Service Appointment Form */}
      <ServiceAppointment />

      {/* CTA */}
      <Section background="dark" spacing="md">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Need Immediate Assistance?
              </h2>
              <p className="text-secondary-400">
                Our service advisors are standing by to help you.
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
