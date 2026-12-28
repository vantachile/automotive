'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Car,
  Wrench,
  Gauge,
  CreditCard,
  Sparkles,
  Warehouse,
  ChevronRight,
  Clock,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Service } from '@/lib/config';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Car,
  Wrench,
  Gauge,
  CreditCard,
  Sparkles,
  Warehouse,
};

interface ServiceCardProps {
  service: Service;
  index?: number;
  variant?: 'default' | 'compact';
}

export function ServiceCard({ service, index = 0, variant = 'default' }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Car;

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Link href={`/services/${service.slug}`}>
          <Card
            padding="md"
            variant="default"
            hover
            className="service-card group cursor-pointer h-full"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-accent-600/10 border border-accent-600/30 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-600 group-hover:border-accent-600 transition-all duration-300">
                <Icon className="w-7 h-7 text-accent-500 group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white mb-1 group-hover:text-accent-500 transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm text-chrome-400 line-clamp-2">
                  {service.shortDescription}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-accent-500 font-semibold text-sm">
                    {service.price}
                  </span>
                  <ChevronRight className="w-4 h-4 text-chrome-500 group-hover:text-accent-500 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          </Card>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/services/${service.slug}`}>
        <Card
          padding="none"
          variant="default"
          hover
          className="service-card group cursor-pointer h-full"
        >
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/50 to-transparent" />

            {/* Icon */}
            <div className="absolute bottom-4 left-6">
              <div className="w-14 h-14 rounded-xl bg-accent-600 flex items-center justify-center shadow-glow-red">
                <Icon className="w-7 h-7 text-white" />
              </div>
            </div>

            {/* Popular Badge */}
            {service.popular && (
              <div className="absolute top-4 right-4">
                <Badge variant="new">Popular</Badge>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-500 transition-colors">
              {service.name}
            </h3>
            <p className="text-chrome-400 text-sm mb-4 line-clamp-2">
              {service.shortDescription}
            </p>

            {/* Price & Duration */}
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="text-white font-semibold">{service.price}</span>
              <div className="flex items-center gap-1 text-chrome-500">
                <Clock className="w-4 h-4" />
                <span>{service.duration}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-chrome-800/50">
              <span className="text-xs text-chrome-600 uppercase tracking-wider">
                Learn More
              </span>
              <span className="text-accent-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                <ChevronRight className="w-5 h-5" />
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

interface ServicesGridProps {
  services: Service[];
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'compact';
  columns?: 2 | 3 | 4;
  showAll?: boolean;
}

export function ServicesGrid({
  services,
  title,
  subtitle,
  variant = 'default',
  columns = 3,
  showAll = false,
}: ServicesGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  };

  return (
    <div>
      {(title || subtitle) && (
        <div className="text-center mb-16">
          {subtitle && (
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3"
            >
              {subtitle}
            </motion.span>
          )}
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white"
            >
              {title}
            </motion.h2>
          )}
        </div>
      )}

      <div className={`grid grid-cols-1 ${gridCols[columns]} gap-8`}>
        {services.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={index}
            variant={variant}
          />
        ))}
      </div>

      {showAll && services.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/services">
            <Button
              variant="outline"
              size="lg"
              rightIcon={<ChevronRight className="w-5 h-5" />}
            >
              View All Services
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}

// Icon-based service display for compact views
interface ServiceIconGridProps {
  services: Service[];
}

export function ServiceIconGrid({ services }: ServiceIconGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {services.map((service, index) => {
        const Icon = iconMap[service.icon] || Car;
        return (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/services/${service.slug}`}>
              <div className="group text-center p-6 rounded-2xl bg-primary-900/30 border border-chrome-800/30 hover:border-accent-600/50 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-accent-600/10 border border-accent-600/30 flex items-center justify-center group-hover:bg-accent-600 group-hover:border-accent-600 transition-all duration-300">
                  <Icon className="w-8 h-8 text-accent-500 group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-bold text-white mb-1 group-hover:text-accent-500 transition-colors">
                  {service.name}
                </h4>
                <p className="text-chrome-500 text-sm">{service.price}</p>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
