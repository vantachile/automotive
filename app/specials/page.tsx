'use client';

import { telegramLink } from '@/lib/telegram';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Tag, Car, Wrench, CreditCard, Calendar, ChevronRight, ArrowRight } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { specials, siteConfig } from '@/lib/config';
import type { Special } from '@/lib/config';

const typeIcons = {
  vehicle: Car,
  service: Wrench,
  financing: CreditCard,
};

const typeLabels = {
  vehicle: 'Vehicle Sale',
  service: 'Service Special',
  financing: 'Financing Offer',
};

const typeColors = {
  vehicle: 'primary',
  service: 'success',
  financing: 'warning',
} as const;

export default function SpecialsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'vehicle' | 'service' | 'financing'>('all');

  const filteredSpecials = activeFilter === 'all'
    ? specials
    : specials.filter((s) => s.type === activeFilter);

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
              Current Specials & Offers
            </h1>
            <p className="text-xl text-secondary-300 max-w-2xl mx-auto">
              Take advantage of our limited-time deals on vehicles, services, and financing.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Filter Tabs */}
      <Section background="white" spacing="sm">
        <Container>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { value: 'all', label: 'All Specials', icon: Tag },
              { value: 'vehicle', label: 'Vehicle Sales', icon: Car },
              { value: 'service', label: 'Service Specials', icon: Wrench },
              { value: 'financing', label: 'Financing Offers', icon: CreditCard },
            ].map((filter) => (
              <Button
                key={filter.value}
                variant={activeFilter === filter.value ? 'primary' : 'outline'}
                leftIcon={<filter.icon className="w-4 h-4" />}
                onClick={() => setActiveFilter(filter.value as typeof activeFilter)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </Container>
      </Section>

      {/* Specials Grid */}
      <Section background="white" spacing="lg">
        <Container>
          {filteredSpecials.length > 0 ? (
            <div className="space-y-12">
              {/* Featured Special */}
              {filteredSpecials.filter((s) => s.featured).slice(0, 1).map((special) => (
                <motion.div
                  key={special.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card padding="none" className="overflow-hidden">
                    <div className="grid lg:grid-cols-2">
                      <div className="relative h-64 lg:h-auto">
                        <Image
                          src={special.image}
                          alt={special.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge variant={typeColors[special.type]} size="lg">
                            {typeLabels[special.type]}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-8 lg:p-12 flex flex-col justify-center">
                        <div className="text-4xl md:text-5xl font-display font-bold text-primary-600 mb-4">
                          {special.discount}
                        </div>
                        <h2 className="text-2xl md:text-3xl font-display font-bold text-secondary-900 mb-2">
                          {special.title}
                        </h2>
                        <p className="text-lg text-primary-600 font-semibold mb-4">
                          {special.subtitle}
                        </p>
                        <p className="text-secondary-600 mb-6">
                          {special.description}
                        </p>

                        {special.salePrice && (
                          <div className="flex items-center gap-4 mb-6">
                            <span className="text-secondary-400 line-through text-lg">
                              {special.originalPrice}
                            </span>
                            <span className="text-primary-600 font-bold text-2xl">
                              {special.salePrice}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-2 text-secondary-500 mb-6">
                          <Calendar className="w-5 h-5" />
                          <span>Valid until {special.validUntil}</span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                          <a href={telegramLink(`Hello! I would like to claim this offer: ${special.title}.`)}>
                            <Button
                              variant="primary"
                              size="lg"
                              rightIcon={<ArrowRight className="w-5 h-5" />}
                            >
                              Claim This Offer
                            </Button>
                          </a>
                          <Link href="/contact">
                            <Button variant="outline" size="lg">
                              Contact Us
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}

              {/* Other Specials */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredSpecials.filter((s) => !s.featured).map((special, index) => {
                  const Icon = typeIcons[special.type];
                  return (
                    <motion.div
                      key={special.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card padding="none" hover className="h-full group">
                        <div className="relative h-48">
                          <Image
                            src={special.image}
                            alt={special.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent" />
                          <div className="absolute top-4 left-4">
                            <Badge variant={typeColors[special.type]}>
                              {typeLabels[special.type]}
                            </Badge>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="text-3xl font-display font-bold text-white">
                              {special.discount}
                            </div>
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="font-bold text-secondary-900 mb-1 group-hover:text-primary-600 transition-colors">
                            {special.title}
                          </h3>
                          <p className="text-primary-600 font-semibold text-sm mb-3">
                            {special.subtitle}
                          </p>
                          <p className="text-secondary-600 text-sm mb-4 line-clamp-2">
                            {special.description}
                          </p>

                          {special.salePrice && (
                            <div className="flex items-center gap-3 mb-4">
                              <span className="text-secondary-400 line-through text-sm">
                                {special.originalPrice}
                              </span>
                              <span className="text-primary-600 font-bold text-lg">
                                {special.salePrice}
                              </span>
                            </div>
                          )}

                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-1 text-secondary-500">
                              <Calendar className="w-4 h-4" />
                              <span>Until {special.validUntil}</span>
                            </div>
                            <span className="text-primary-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                              Details
                              <ChevronRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-secondary-600 mb-4">
                No specials found in this category
              </p>
              <Button variant="outline" onClick={() => setActiveFilter('all')}>
                View All Specials
              </Button>
            </div>
          )}
        </Container>
      </Section>

      {/* Terms & Conditions */}
      <Section background="white" spacing="md">
        <Container size="md">
          <Card padding="lg">
            <h3 className="font-bold text-secondary-900 mb-4">Terms & Conditions</h3>
            <ul className="space-y-2 text-sm text-secondary-600">
              <li>All offers subject to prior sale and cannot be combined with other offers unless specified.</li>
              <li>Vehicle specials: Prices plus tax, title, license, and dealer fees. See dealer for complete details.</li>
              <li>Service specials: Most vehicles. Some exclusions may apply. See service advisor for details.</li>
              <li>Financing specials: On approved credit. Not all buyers will qualify. See dealer for details.</li>
              <li>Offers valid while supplies last. {siteConfig.name} reserves the right to modify or cancel offers at any time.</li>
            </ul>
          </Card>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="dark" spacing="md">
        <Container>
          <div className="text-center">
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Don&apos;t Miss Out on These Deals!
            </h2>
            <p className="text-secondary-400 mb-6 max-w-xl mx-auto">
              Contact us today to take advantage of these limited-time offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button variant="primary" size="lg">
                  Contact Us
                </Button>
              </Link>
              <a href={siteConfig.telegram}>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary-900">
                  Telegram
                </Button>
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
