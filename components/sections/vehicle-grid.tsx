'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Gauge,
  Fuel,
  Settings,
  Zap,
  ChevronRight,
  Heart,
  Eye,
  Scale,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge, PriceBadge, ConditionBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Vehicle } from '@/lib/config';

interface VehicleCardProps {
  vehicle: Vehicle;
  index?: number;
  onCompare?: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, index = 0, onCompare }: VehicleCardProps) {
  const formatNumber = (num: number) => num.toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/inventory/${vehicle.slug}`}>
        <Card
          padding="none"
          variant="default"
          hover
          className="vehicle-card group cursor-pointer h-full"
        >
          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <Image
              src={vehicle.images[0]}
              alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
              fill
              className="object-cover vehicle-image"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/20 to-transparent z-10" />

            {/* Top badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
              <ConditionBadge condition={vehicle.condition} />
              {vehicle.newArrival && (
                <Badge variant="new">New Arrival</Badge>
              )}
              {vehicle.specialOffer && (
                <Badge variant="danger">Special Offer</Badge>
              )}
            </div>

            {/* Savings badge */}
            {vehicle.originalPrice && vehicle.originalPrice > vehicle.price && (
              <div className="absolute top-4 right-4 z-20">
                <Badge variant="primary">
                  Save ${formatNumber(vehicle.originalPrice - vehicle.price)}
                </Badge>
              </div>
            )}

            {/* Action buttons */}
            <div className="absolute bottom-4 right-4 flex gap-2 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <button
                className="w-10 h-10 rounded-lg bg-primary-900/90 backdrop-blur-sm border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-accent-500 hover:border-accent-500 transition-all"
                onClick={(e) => {
                  e.preventDefault();
                  // Add to favorites logic
                }}
                aria-label="Add to favorites"
              >
                <Heart className="w-5 h-5" />
              </button>
              {onCompare && (
                <button
                  className="w-10 h-10 rounded-lg bg-primary-900/90 backdrop-blur-sm border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-accent-500 hover:border-accent-500 transition-all"
                  onClick={(e) => {
                    e.preventDefault();
                    onCompare(vehicle);
                  }}
                  aria-label="Compare"
                >
                  <Scale className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Title */}
            <div className="mb-4">
              <h3 className="text-xl font-bold text-white group-hover:text-accent-500 transition-colors">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-chrome-500">{vehicle.trim}</p>
            </div>

            {/* Price */}
            <PriceBadge
              price={vehicle.price}
              originalPrice={vehicle.originalPrice}
              className="mb-4"
            />

            {/* Key Specs */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-chrome-400">
                <Gauge className="w-4 h-4 text-chrome-500" />
                <span>{formatNumber(vehicle.mileage)} mi</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-chrome-400">
                <Zap className="w-4 h-4 text-chrome-500" />
                <span>{vehicle.horsepower} HP</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-chrome-400">
                <Settings className="w-4 h-4 text-chrome-500" />
                <span>{vehicle.transmission}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-chrome-400">
                <Fuel className="w-4 h-4 text-chrome-500" />
                <span>{vehicle.drivetrain}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-chrome-800/50">
              <span className="text-xs text-chrome-600 uppercase tracking-wider">
                Stock #{vehicle.stockNumber}
              </span>
              <span className="text-accent-500 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-wider">
                View Details
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

interface VehicleGridProps {
  vehicles: Vehicle[];
  title?: string;
  subtitle?: string;
  showAll?: boolean;
  columns?: 2 | 3 | 4;
  onCompare?: (vehicle: Vehicle) => void;
}

export function VehicleGrid({
  vehicles,
  title,
  subtitle,
  showAll = false,
  columns = 3,
  onCompare,
}: VehicleGridProps) {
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
        {vehicles.map((vehicle, index) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            index={index}
            onCompare={onCompare}
          />
        ))}
      </div>

      {showAll && vehicles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/inventory">
            <Button
              variant="outline"
              size="lg"
              rightIcon={<ChevronRight className="w-5 h-5" />}
            >
              View All Inventory
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
