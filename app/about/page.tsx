'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  Shield,
  Users,
  Heart,
  Target,
  Clock,
  Mail,
  Send as Phone,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { siteConfig, teamMembers, companyStats } from '@/lib/config';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We believe in transparent, honest dealings with every customer. No hidden fees, no surprises.',
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We go above and beyond to exceed your expectations.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We stand behind every vehicle we sell and every service we perform with our quality guarantee.',
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We continuously strive to improve and provide the best automotive experience in the region.',
    },
  ];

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
              About {siteConfig.name}
            </h1>
            <p className="text-xl text-secondary-300 max-w-2xl mx-auto">
              {siteConfig.tagline}
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Our Story */}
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
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mt-2 mb-6">
                Serving Our Community Since 1985
              </h2>
              <div className="space-y-4 text-secondary-600">
                <p>
                  {siteConfig.name} was founded with a simple mission: to provide our community with
                  quality vehicles and exceptional service at fair prices. What started as a small
                  family-owned dealership has grown into one of the region&apos;s most trusted automotive
                  destinations.
                </p>
                <p>
                  Over the past 35+ years, we&apos;ve helped over 50,000 families find their perfect
                  vehicle and performed more than 200,000 service jobs. Our success is built on the
                  relationships we&apos;ve developed with our customers - many of whom have been with us
                  for generations.
                </p>
                <p>
                  Today, we continue to uphold the values that made us successful: integrity,
                  transparency, and an unwavering commitment to customer satisfaction. Whether
                  you&apos;re buying your first car or your tenth, scheduling routine maintenance or
                  major repairs, our team is here to help.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/contact">
                  <Button
                    variant="primary"
                    size="lg"
                    rightIcon={<ChevronRight className="w-5 h-5" />}
                  >
                    Visit Our Showroom
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800"
                  alt="Premier Auto Group showroom"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary-600 text-white p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-display font-bold">35+</div>
                <div className="text-primary-100">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Section background="dark" spacing="md">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-500 mb-2">
                  {stat.value}
                </div>
                <p className="text-secondary-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Our Values */}
      <Section background="white" spacing="lg">
        <Container>
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mt-2">
              Our Core Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card padding="lg" className="h-full text-center">
                  <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="font-bold text-secondary-900 text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Meet Our Team */}
      <Section background="white" spacing="lg">
        <Container>
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              The People Behind Premier
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mt-2">
              Meet Our Leadership Team
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card padding="none" hover className="overflow-hidden group">
                  <div className="relative h-64">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-secondary-900 text-lg">
                      {member.name}
                    </h3>
                    <p className="text-primary-600 font-semibold text-sm mb-3">
                      {member.role}
                    </p>
                    <p className="text-secondary-600 text-sm mb-4">
                      {member.bio}
                    </p>
                    <a
                      href={`mailto:${member.email}`}
                      className="text-primary-600 hover:text-primary-700 text-sm font-semibold flex items-center gap-1"
                    >
                      <Mail className="w-4 h-4" />
                      Contact
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Awards & Recognition */}
      <Section background="white" spacing="lg">
        <Container size="md">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Recognition
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mt-2">
              Awards & Certifications
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'BBB A+ Rating',
              'Dealer of the Year 2023',
              'Customer Satisfaction Award',
              'ASE Certified Service Center',
              'EPA Green Partner',
              'Community Champion Award',
            ].map((award, index) => (
              <motion.div
                key={award}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card padding="md" className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary-600" />
                  </div>
                  <span className="font-semibold text-secondary-900">{award}</span>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Location & Hours */}
      <Section background="white" spacing="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-display font-bold text-secondary-900 mb-6">
                Visit Our Dealership
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 mb-1">Address</h3>
                    <p className="text-secondary-600">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 mb-1">Telegram</h3>
                    <a
                      href={siteConfig.telegram}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      Write to us
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 mb-1">Business Hours</h3>
                    <div className="text-secondary-600 space-y-1">
                      <p><strong>Sales:</strong> {siteConfig.hours.sales.weekdays} (Mon-Fri)</p>
                      <p><strong>Service:</strong> {siteConfig.hours.service.weekdays} (Mon-Fri)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address.full)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="lg">
                    Get Directions
                  </Button>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative aspect-video rounded-2xl overflow-hidden bg-secondary-100"
            >
              {/* Map placeholder - in production, use Google Maps embed */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                  <p className="text-secondary-600">Map would be displayed here</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="accent" spacing="lg">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Ready to Experience the Difference?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Visit our showroom today or browse our inventory online. We look forward to serving you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/inventory">
                <Button variant="secondary" size="xl">
                  Browse Inventory
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="xl"
                  className="border-white text-white hover:bg-white hover:text-primary-600"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
