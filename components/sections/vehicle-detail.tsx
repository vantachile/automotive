'use client';

import { telegramLink } from '@/lib/telegram';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Gauge,
  Fuel,
  Settings,
  Calendar,
  Palette,
  Car,
  Shield,
  Send as Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Check,
  Calculator,
  Heart,
  Share2,
  Printer,
  RotateCcw,
  Maximize2,
  Zap,
} from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Badge, PriceBadge, ConditionBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { siteConfig, type Vehicle } from '@/lib/config';

interface VehicleDetailProps {
  vehicle: Vehicle;
}

export function VehicleDetail({ vehicle }: VehicleDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === vehicle.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? vehicle.images.length - 1 : prev - 1
    );
  };

  const specs = [
    { icon: Gauge, label: 'Mileage', value: `${vehicle.mileage.toLocaleString()} miles` },
    { icon: Zap, label: 'Horsepower', value: `${vehicle.horsepower} HP` },
    { icon: Fuel, label: 'Fuel Type', value: vehicle.fuelType },
    { icon: Settings, label: 'Transmission', value: vehicle.transmission },
    { icon: Car, label: 'Drivetrain', value: vehicle.drivetrain },
    { icon: Calendar, label: 'Year', value: vehicle.year.toString() },
    { icon: Palette, label: 'Exterior', value: vehicle.exteriorColor },
    { icon: Palette, label: 'Interior', value: vehicle.interiorColor },
  ];

  const estimateMonthlyPayment = (
    price: number,
    downPayment: number = price * 0.2,
    term: number = 60,
    rate: number = 4.99
  ) => {
    const principal = price - downPayment;
    const monthlyRate = rate / 100 / 12;
    const payment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) /
      (Math.pow(1 + monthlyRate, term) - 1);
    return Math.round(payment);
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-primary-950 border-b border-chrome-800/30 py-4">
        <Container>
          <nav className="flex items-center text-sm text-chrome-500">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 text-chrome-700" />
            <Link href="/inventory" className="hover:text-white transition-colors">
              Inventory
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 text-chrome-700" />
            <span className="text-white font-medium">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </span>
          </nav>
        </Container>
      </div>

      <Section background="darker" spacing="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-primary-900">
                <Image
                  src={vehicle.images[currentImageIndex]}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                  fill
                  className="object-cover"
                  priority
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 via-transparent to-transparent" />

                {/* Navigation Arrows */}
                {vehicle.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-900/90 backdrop-blur-sm border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-white hover:border-accent-600 transition-all"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-900/90 backdrop-blur-sm border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-white hover:border-accent-600 transition-all"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <ConditionBadge condition={vehicle.condition} />
                  {vehicle.newArrival && <Badge variant="new">New Arrival</Badge>}
                </div>

                {/* 360 View & Gallery buttons */}
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button className="w-10 h-10 rounded-lg bg-primary-900/90 backdrop-blur-sm border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-white hover:border-accent-600 transition-all">
                    <RotateCcw className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setShowGallery(true)}
                    className="w-10 h-10 rounded-lg bg-primary-900/90 backdrop-blur-sm border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-white hover:border-accent-600 transition-all"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              {vehicle.images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                  {vehicle.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 ${
                        index === currentImageIndex
                          ? 'ring-2 ring-accent-600 ring-offset-2 ring-offset-primary-950'
                          : 'opacity-60 hover:opacity-100'
                      } transition-all`}
                    >
                      <Image
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <Button variant="ghost" size="sm" leftIcon={<Heart className="w-4 h-4" />}>
                  Save
                </Button>
                <Button variant="ghost" size="sm" leftIcon={<Share2 className="w-4 h-4" />}>
                  Share
                </Button>
                <Button variant="ghost" size="sm" leftIcon={<Printer className="w-4 h-4" />}>
                  Print
                </Button>
              </div>
            </motion.div>

            {/* Vehicle Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="mb-6">
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h1>
                <p className="text-xl text-chrome-400">{vehicle.trim}</p>
              </div>

              <PriceBadge
                price={vehicle.price}
                originalPrice={vehicle.originalPrice}
                size="lg"
                className="mb-4"
              />

              <p className="text-chrome-400 mb-8">
                Est. ${estimateMonthlyPayment(vehicle.price).toLocaleString()}/mo*
                <Link
                  href="/financing"
                  className="text-accent-500 hover:text-accent-400 ml-2 underline"
                >
                  Calculate Payment
                </Link>
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex items-center gap-3 p-3 bg-primary-900/50 rounded-xl border border-chrome-800/30">
                    <div className="w-10 h-10 rounded-lg bg-accent-600/10 flex items-center justify-center">
                      <spec.icon className="w-5 h-5 text-accent-500" />
                    </div>
                    <div>
                      <p className="text-xs text-chrome-500 uppercase tracking-wider">{spec.label}</p>
                      <p className="font-semibold text-white">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Engine Info */}
              <Card variant="glass" padding="md" className="mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-chrome-500">Engine</p>
                    <p className="text-lg font-bold text-white">{vehicle.engine}</p>
                    <p className="text-accent-500 font-semibold">
                      {vehicle.horsepower} HP / {vehicle.torque} lb-ft
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-chrome-500">Fuel Economy</p>
                    <p className="text-white font-semibold">
                      {vehicle.mpgCity} City / {vehicle.mpgHighway} Hwy
                    </p>
                  </div>
                </div>
              </Card>

              {/* VIN & Stock */}
              <div className="flex gap-6 mb-8 text-sm">
                <div>
                  <span className="text-chrome-500">VIN:</span>{' '}
                  <span className="font-mono text-white">{vehicle.vin}</span>
                </div>
                <div>
                  <span className="text-chrome-500">Stock #:</span>{' '}
                  <span className="text-white">{vehicle.stockNumber}</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a href={telegramLink(`Hello! I would like to order the ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}. Price: $${vehicle.price.toLocaleString('en-US')}.`)} className="block"><Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  leftIcon={<Phone className="w-5 h-5" />}
                >
                  Telegram
                </Button></a>
                <a href={telegramLink(`Hello! I would like to order the ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}. Price: $${vehicle.price.toLocaleString('en-US')}.`)} className="block"><Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  leftIcon={<Mail className="w-5 h-5" />}
                >
                  Send Inquiry
                </Button></a>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-6 text-sm text-chrome-400">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent-500" />
                  <span>Free Vehicle History</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-500" />
                  <span>172-Point Inspection</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Description & Features */}
          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-display font-bold text-white mb-4">
                Vehicle Description
              </h2>
              <p className="text-chrome-400 leading-relaxed mb-8">
                {vehicle.description}
              </p>

              <h2 className="text-2xl font-display font-bold text-white mb-4">
                Features & Options
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {vehicle.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 p-3 bg-primary-900/30 rounded-lg border border-chrome-800/30">
                    <Check className="w-5 h-5 text-accent-500 flex-shrink-0" />
                    <span className="text-chrome-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Card */}
            <div>
              <Card variant="premium" padding="lg">
                <h3 className="text-xl font-bold text-white mb-4">
                  Interested in this vehicle?
                </h3>
                <p className="text-chrome-400 mb-6">
                  Our team is ready to answer your questions and help you schedule a test drive.
                </p>
                <div className="space-y-4">
                  <a
                    href={siteConfig.telegram}
                    className="flex items-center gap-3 text-chrome-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-5 h-5 text-accent-500" />
                    Telegram
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-chrome-300 hover:text-white transition-colors"
                  >
                    <Mail className="w-5 h-5 text-accent-500" />
                    {siteConfig.email}
                  </a>
                </div>
                <div className="mt-6 pt-6 border-t border-chrome-800/50">
                  <Link href="/financing">
                    <Button
                      variant="primary"
                      fullWidth
                      leftIcon={<Calculator className="w-4 h-4" />}
                    >
                      Get Pre-Approved
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
