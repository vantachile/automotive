'use client';

import { motion } from 'framer-motion';
import {
  Award,
  Shield,
  ArrowLeftRight,
  CreditCard,
  UserCheck,
  Globe,
} from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { whyChooseUs, companyStats } from '@/lib/config';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  Shield,
  ArrowLeftRight,
  CreditCard,
  UserCheck,
  Globe,
};

export function WhyUs() {
  return (
    <Section background="darker" spacing="xl">
      <Container>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4"
          >
            The vantachile Difference
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-chrome-400 max-w-2xl mx-auto"
          >
            Experience world-class service and an unparalleled selection of luxury vehicles.
            We set the standard for automotive excellence.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {companyStats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-primary-900/30 border border-chrome-800/30"
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <p className="text-chrome-400 text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Shield;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card variant="default" padding="lg" hover className="h-full group">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl bg-accent-600/10 border border-accent-600/30 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-600 group-hover:border-accent-600 transition-all duration-300">
                      <Icon className="w-7 h-7 text-accent-500 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-500 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-chrome-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
