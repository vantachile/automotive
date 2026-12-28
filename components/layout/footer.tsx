'use client';

import Link from 'next/link';
import {
  Car,
  Send as Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  Shield,
  Award,
  CreditCard,
  ArrowRight,
} from 'lucide-react';
import { Container, Divider } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig, navLinks, filterOptions } from '@/lib/config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const inventoryLinks = [
    { name: 'New Inventory', href: '/inventory?condition=new' },
    { name: 'Pre-Owned', href: '/inventory?condition=pre-owned' },
    { name: 'Certified Pre-Owned', href: '/inventory?condition=cpo' },
    { name: 'Special Offers', href: '/inventory?special=true' },
    { name: 'New Arrivals', href: '/inventory?sort=new-arrival' },
  ];

  const serviceLinks = [
    { name: 'Schedule Service', href: '/contact#service' },
    { name: 'Service Center', href: '/services/service-center' },
    { name: 'Parts Department', href: '/services/performance-parts' },
    { name: 'Detailing', href: '/services/detailing' },
    { name: 'Vehicle Storage', href: '/services/storage' },
  ];

  return (
    <footer className="bg-primary-950 border-t border-chrome-800/30 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-900/20 to-primary-950 pointer-events-none" />

      {/* CTA Section */}
      <div className="relative border-b border-chrome-800/30">
        <Container>
          <div className="py-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Experience Luxury?
              </h3>
              <p className="text-chrome-400">
                Schedule a private viewing or speak with our concierge team today.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/inventory">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  View Inventory
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" leftIcon={<Phone className="w-5 h-5" />}>
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Footer */}
      <div className="relative py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-accent-600 to-accent-700 rounded-xl flex items-center justify-center shadow-glow-red">
                  <span className="text-3xl font-bold text-white">V</span>
                </div>
                <div>
                  <span className="font-display text-2xl font-bold text-white block leading-tight">
                    {siteConfig.name}
                  </span>
                  <span className="text-xs text-chrome-500 uppercase tracking-[0.2em]">
                    Luxury Auto
                  </span>
                </div>
              </Link>
              <p className="text-chrome-400 mb-6 max-w-sm">
                {siteConfig.tagline}
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  { icon: Phone, href: siteConfig.telegram, label: 'Telegram' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-primary-900 border border-chrome-800/50 flex items-center justify-center text-chrome-400 hover:text-white hover:bg-accent-600 hover:border-accent-600 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Inventory Links */}
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-6">
                Inventory
              </h4>
              <ul className="space-y-3">
                {inventoryLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-chrome-400 hover:text-accent-500 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Links */}
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-6">
                Services
              </h4>
              <ul className="space-y-3">
                {serviceLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-chrome-400 hover:text-accent-500 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-6">
                Contact
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href={siteConfig.telegram}
                    className="flex items-start gap-3 text-chrome-400 hover:text-white transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Telegram</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-start gap-3 text-chrome-400 hover:text-white transition-colors"
                  >
                    <Mail className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{siteConfig.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address.full)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-chrome-400 hover:text-white transition-colors"
                  >
                    <MapPin className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">
                      {siteConfig.address.full}
                    </span>
                  </a>
                </li>
              </ul>

              {/* Hours */}
              <div className="mt-6 pt-6 border-t border-chrome-800/50">
                <div className="flex items-center gap-2 text-accent-500 text-xs uppercase tracking-wider mb-2">
                  <Clock className="w-4 h-4" />
                  <span>Showroom Hours</span>
                </div>
                <div className="text-chrome-400 text-sm space-y-1">
                  <p>Mon-Fri: {siteConfig.hours.sales.weekdays}</p>
                  <p>Saturday: {siteConfig.hours.sales.saturday}</p>
                  <p>Sunday: {siteConfig.hours.sales.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Trust Badges */}
      <div className="relative border-t border-chrome-800/30 py-8">
        <Container>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
            {[
              { icon: Shield, label: 'Authorized Dealer' },
              { icon: Award, label: 'Certified Pre-Owned' },
              { icon: CreditCard, label: 'Premium Financing' },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-3 text-chrome-500">
                <badge.icon className="w-5 h-5 text-accent-500" />
                <span className="text-sm uppercase tracking-wider">{badge.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-chrome-800/30 py-6">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-chrome-600 text-sm text-center md:text-left">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-chrome-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-chrome-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-chrome-500 hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
