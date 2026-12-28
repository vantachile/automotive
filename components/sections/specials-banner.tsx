'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Tag, Calendar, Clock } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Special } from '@/lib/config';

interface SpecialCardProps {
  special: Special;
  index?: number;
  size?: 'default' | 'large';
}

export function SpecialCard({ special, index = 0, size = 'default' }: SpecialCardProps) {
  const typeColors = {
    vehicle: 'primary',
    service: 'success',
    financing: 'warning',
  } as const;

  const typeLabels = {
    vehicle: 'Vehicle Sale',
    service: 'Service Special',
    financing: 'Financing Offer',
  };

  if (size === 'large') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="relative overflow-hidden rounded-2xl"
      >
        <div className="relative h-[400px]">
          <Image
            src={special.image}
            alt={special.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/90 via-secondary-900/70 to-transparent" />
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="px-8 md:px-12 max-w-xl">
            <Badge variant={typeColors[special.type]} className="mb-4">
              {typeLabels[special.type]}
            </Badge>

            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
              {special.title}
            </h2>
            <p className="text-xl text-primary-400 font-bold mb-4">
              {special.subtitle}
            </p>
            <p className="text-secondary-300 mb-6">
              {special.description}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="text-4xl font-display font-bold text-primary-500">
                {special.discount}
              </div>
              {special.salePrice && (
                <div>
                  <p className="text-secondary-400 line-through text-sm">
                    {special.originalPrice}
                  </p>
                  <p className="text-white font-bold text-xl">
                    {special.salePrice}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 mb-8 text-sm text-secondary-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Valid until {special.validUntil}</span>
              </div>
            </div>

            <Link href="/specials">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card padding="none" hover className="h-full group cursor-pointer">
        <div className="relative h-48 overflow-hidden">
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
            <div className="text-2xl font-display font-bold text-white">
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
            <Link
              href="/specials"
              className="text-primary-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              Details
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

interface SpecialsBannerProps {
  specials: Special[];
  title?: string;
  subtitle?: string;
  showFeatured?: boolean;
}

export function SpecialsBanner({
  specials,
  title = 'Current Specials & Offers',
  subtitle = 'Limited Time Deals',
  showFeatured = true,
}: SpecialsBannerProps) {
  const featuredSpecials = specials.filter((s) => s.featured);
  const otherSpecials = specials.filter((s) => !s.featured);

  return (
    <Section background="white" spacing="lg">
      <Container>
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            {subtitle}
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mt-2">
            {title}
          </h2>
        </div>

        {/* Featured Special */}
        {showFeatured && featuredSpecials.length > 0 && (
          <div className="mb-12">
            <SpecialCard special={featuredSpecials[0]} size="large" />
          </div>
        )}

        {/* Other Specials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(showFeatured ? otherSpecials : specials).slice(0, 6).map((special, index) => (
            <SpecialCard key={special.id} special={special} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/specials">
            <Button
              variant="outline"
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              View All Specials
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
