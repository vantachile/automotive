'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play, Zap, Shield, Award, Star } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/config';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryCta?: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
  backgroundImage?: string;
  showStats?: boolean;
  featuredVehicle?: {
    name: string;
    price: string;
    specs: string;
    image: string;
  };
}

export function Hero({
  title = 'Experience Luxury',
  subtitle = 'vantachile',
  description = 'Discover an exceptional collection of the world\'s finest automobiles. Each vehicle hand-selected to meet the highest standards of performance, craftsmanship, and prestige.',
  primaryCta = { text: 'View Inventory', href: '/inventory' },
  secondaryCta = { text: 'Schedule Viewing', href: '/contact' },
  backgroundImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920',
  showStats = true,
  featuredVehicle,
}: HeroProps) {
  const stats = [
    { icon: Zap, value: '640+', label: 'Horsepower' },
    { icon: Shield, value: '25+', label: 'Years Excellence' },
    { icon: Award, value: '20+', label: 'Premium Brands' },
    { icon: Star, value: '99%', label: 'Client Satisfaction' },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary-950">
      {/* Background Image with Spotlight Effect */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt="Luxury vehicle"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-950/90 to-primary-950/70" />
        {/* Spotlight effect from top */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent-600/10 via-transparent to-primary-950" />
        {/* Radial spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[60%] bg-gradient-radial from-accent-600/20 via-transparent to-transparent opacity-60" />
        {/* Noise texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-noise mix-blend-overlay" />
      </div>

      {/* Red accent glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-600/20 rounded-full blur-[150px] animate-pulse-slow" />

      {/* Content */}
      <Container className="relative z-10 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] mb-4">
                {subtitle}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-[1.1]"
            >
              {title.split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? 'text-gradient-chrome' : ''}>
                  {word}{' '}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-chrome-400 mb-10 leading-relaxed max-w-xl"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href={primaryCta.href}>
                <Button
                  variant="primary"
                  size="xl"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  {primaryCta.text}
                </Button>
              </Link>
              <Link href={secondaryCta.href}>
                <Button variant="outline" size="xl">
                  {secondaryCta.text}
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            {showStats && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
              >
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                  >
                    <stat.icon className="w-6 h-6 text-accent-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-chrome-500 text-xs uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right Content - Vehicle Search */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Glass card search */}
              <div className="bg-primary-900/50 backdrop-blur-xl border border-chrome-700/30 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Find Your Vehicle</h3>
                <p className="text-chrome-400 text-sm mb-8">Search our exclusive inventory</p>

                <div className="space-y-4">
                  <div>
                    <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Make</label>
                    <select className="select-field">
                      <option value="">All Makes</option>
                      <option value="porsche">Porsche</option>
                      <option value="ferrari">Ferrari</option>
                      <option value="lamborghini">Lamborghini</option>
                      <option value="bentley">Bentley</option>
                      <option value="rolls-royce">Rolls-Royce</option>
                      <option value="mclaren">McLaren</option>
                      <option value="mercedes-amg">Mercedes-AMG</option>
                      <option value="aston-martin">Aston Martin</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Model</label>
                    <select className="select-field">
                      <option value="">All Models</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Year</label>
                      <select className="select-field">
                        <option value="">Any Year</option>
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                        <option value="2022">2022</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Price Range</label>
                      <select className="select-field">
                        <option value="">Any Price</option>
                        <option value="150000">Under $150K</option>
                        <option value="250000">$150K - $250K</option>
                        <option value="400000">$250K - $400K</option>
                        <option value="600000">$400K+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-chrome-400 text-xs uppercase tracking-wider mb-2 block">Mileage</label>
                    <select className="select-field">
                      <option value="">Any Mileage</option>
                      <option value="1000">Under 1,000 mi</option>
                      <option value="5000">Under 5,000 mi</option>
                      <option value="15000">Under 15,000 mi</option>
                    </select>
                  </div>

                  <Link href="/inventory" className="block mt-6">
                    <Button variant="primary" fullWidth size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                      Search Inventory
                    </Button>
                  </Link>
                </div>

                <p className="text-chrome-500 text-xs text-center mt-6">
                  Or write to us: <a href={siteConfig.telegram} className="text-accent-500 hover:text-accent-400">Telegram</a>
                </p>
              </div>

              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-600/20 via-transparent to-transparent rounded-3xl blur-xl -z-10" />
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-950 to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-chrome-600 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-accent-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
