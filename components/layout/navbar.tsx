'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Send as Phone, Car, MapPin, Clock, ChevronRight, Gauge } from 'lucide-react';
import { clsx } from 'clsx';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig, navLinks } from '@/lib/config';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Premium Top Strip - Dealership Info */}
      <div
        className={clsx(
          'hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
        )}
      >
        <div className="bg-gradient-to-r from-primary-950 via-primary-900 to-primary-950">
          <Container>
            <div className="flex items-center justify-between py-2">
              {/* Left - Hours with racing stripe accent */}
              <div className="flex items-center">
                <div className="flex items-center gap-1 pr-4 border-r border-chrome-800/50">
                  <div className="w-1 h-4 bg-accent-500 rounded-full" />
                  <div className="w-1 h-4 bg-accent-600 rounded-full" />
                </div>
                <div className="flex items-center gap-6 pl-4">
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="w-3.5 h-3.5 text-accent-500" />
                    <span className="text-chrome-500">Sales:</span>
                    <span className="text-chrome-300 font-medium">{siteConfig.hours.sales.weekdays}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Gauge className="w-3.5 h-3.5 text-accent-500" />
                    <span className="text-chrome-500">Service:</span>
                    <span className="text-chrome-300 font-medium">{siteConfig.hours.service.weekdays}</span>
                  </div>
                </div>
              </div>

              {/* Right - Contact & Location */}
              <div className="flex items-center gap-6">
                <a
                  href={siteConfig.telegram}
                  className="flex items-center gap-2 text-chrome-300 hover:text-accent-400 transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-accent-600/20 flex items-center justify-center group-hover:bg-accent-600 transition-colors">
                    <Phone className="w-3.5 h-3.5 text-accent-400 group-hover:text-white" />
                  </div>
                  <span className="text-sm font-semibold tracking-wide">Telegram</span>
                </a>
                <div className="flex items-center gap-2 text-xs text-chrome-500">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Thessaloniki, Greece</span>
                </div>
              </div>
            </div>
          </Container>
        </div>
        {/* Racing stripe accent line */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-accent-500 to-transparent" />
      </div>

      {/* Main Navbar - Showroom Style */}
      <header
        className={clsx(
          'fixed left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'top-0 bg-primary-950/98 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'lg:top-[50px] top-0 bg-gradient-to-b from-primary-950/90 to-transparent'
        )}
      >
        {/* Subtle top accent when scrolled */}
        {isScrolled && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-500 to-transparent" />
        )}

        <Container>
          <nav className={clsx(
            'flex items-center justify-between transition-all duration-300',
            isScrolled ? 'h-18' : 'h-20 lg:h-24'
          )}>
            {/* Logo - Luxury Emblem Style */}
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative">
                {/* Emblem container */}
                <div className={clsx(
                  'relative transition-all duration-300',
                  isScrolled ? 'w-12 h-12' : 'w-14 h-14 lg:w-16 lg:h-16'
                )}>
                  {/* Outer ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-chrome-700 group-hover:border-accent-500 transition-colors" />
                  {/* Inner emblem */}
                  <div className="absolute inset-1.5 rounded-full bg-gradient-to-br from-chrome-800 to-primary-950 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">V</span>
                  </div>
                  {/* Shine effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="hidden sm:block">
                <span className={clsx(
                  'font-display font-bold text-white block leading-none tracking-tight transition-all',
                  isScrolled ? 'text-xl' : 'text-xl lg:text-2xl'
                )}>
                  {siteConfig.name}
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-[1px] bg-gradient-to-r from-accent-500 to-transparent" />
                  <span className="text-[10px] text-chrome-500 uppercase tracking-[0.25em] font-medium">
                    Thessaloniki
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation - Dashboard Style */}
            <div className="hidden lg:flex items-center">
              <div className="flex items-center bg-chrome-900/30 rounded-full px-2 py-1.5 border border-chrome-800/50">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={clsx(
                      'relative px-5 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-full',
                      pathname === link.href
                        ? 'text-white bg-accent-600 shadow-lg shadow-accent-600/30'
                        : 'text-chrome-400 hover:text-white hover:bg-chrome-800/50'
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA Buttons - High Performance Style */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/inventory"
                className="group flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-chrome-300 hover:text-white border border-chrome-700 hover:border-chrome-500 rounded-full transition-all duration-300"
              >
                <Car className="w-4 h-4" />
                <span>Inventory</span>
                <ChevronRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
              </Link>
              <a
                href={siteConfig.telegram}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-accent-600 hover:bg-accent-500 rounded-full shadow-lg shadow-accent-600/30 hover:shadow-accent-500/40 transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
                <span>Telegram</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={clsx(
                'lg:hidden p-3 rounded-full transition-all duration-300',
                isOpen
                  ? 'bg-accent-600 text-white'
                  : 'text-chrome-400 hover:text-white bg-chrome-900/50 hover:bg-chrome-800'
              )}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </nav>
        </Container>

        {/* Mobile Menu - Showroom Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-primary-950/98 backdrop-blur-xl border-t border-chrome-800/50"
            >
              <Container>
                <div className="py-6">
                  {/* Navigation Links */}
                  <div className="space-y-1">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          className={clsx(
                            'flex items-center justify-between px-4 py-4 rounded-xl font-medium transition-all duration-300',
                            pathname === link.href
                              ? 'text-white bg-accent-600/20 border-l-2 border-accent-500'
                              : 'text-chrome-400 hover:text-white hover:bg-chrome-900/50'
                          )}
                        >
                          <span className="uppercase tracking-wider text-sm">{link.name}</span>
                          <ChevronRight className="w-4 h-4 opacity-50" />
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* Mobile CTAs */}
                  <div className="mt-6 pt-6 border-t border-chrome-800/50 space-y-3">
                    <Link
                      href="/inventory"
                      className="flex items-center justify-center gap-3 w-full px-6 py-4 text-white font-semibold bg-chrome-800 hover:bg-chrome-700 rounded-xl transition-colors"
                    >
                      <Car className="w-5 h-5" />
                      <span>Browse Inventory</span>
                    </Link>
                    <a
                      href={siteConfig.telegram}
                      className="flex items-center justify-center gap-3 w-full px-6 py-4 text-white font-semibold bg-accent-600 hover:bg-accent-500 rounded-xl transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Telegram</span>
                    </a>
                  </div>

                  {/* Hours Info */}
                  <div className="mt-6 p-4 bg-chrome-900/30 rounded-xl">
                    <div className="flex items-center gap-2 text-chrome-500 text-xs uppercase tracking-wider mb-3">
                      <Clock className="w-4 h-4" />
                      <span>Showroom Hours</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-chrome-500">Sales</span>
                        <p className="text-chrome-300">{siteConfig.hours.sales.weekdays}</p>
                      </div>
                      <div>
                        <span className="text-chrome-500">Service</span>
                        <p className="text-chrome-300">{siteConfig.hours.service.weekdays}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
