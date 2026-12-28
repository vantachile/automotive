import { telegramLink } from '@/lib/telegram';
import { notFound } from 'next/navigation';
import * as motion from 'framer-motion/client';
import Image from 'next/image';
import Link from 'next/link';
import {
  Clock,
  DollarSign,
  CheckCircle,
  Send as Phone,
  Calendar,
  ChevronRight,
  ChevronLeft,
  Droplet,
  Disc,
  Circle,
  Cpu,
  Snowflake,
  Cog,
  Sparkles,
  AlignCenter,
} from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ServicesGrid } from '@/components/sections/services-grid';
import { services, siteConfig } from '@/lib/config';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Droplet,
  Disc,
  Circle,
  Cpu,
  Snowflake,
  Cog,
  Sparkles,
  AlignCenter,
};

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.icon] || Cog;

  // Get other services (excluding current)
  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-secondary-50 py-4">
        <Container>
          <nav className="flex items-center text-sm text-secondary-600">
            <Link href="/" className="hover:text-primary-600">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/services" className="hover:text-primary-600">
              Services
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-secondary-900 font-medium">{service.name}</span>
          </nav>
        </Container>
      </div>

      {/* Service Header */}
      <Section background="white" spacing="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-primary-600" />
                </div>
                {service.popular && (
                  <Badge variant="primary" size="lg">
                    Popular Service
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-display font-bold text-secondary-900 mb-4">
                {service.name}
              </h1>

              <p className="text-lg text-secondary-600 mb-6">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary-600" />
                  <span className="font-semibold text-secondary-900">
                    {service.price}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-600" />
                  <span className="text-secondary-700">{service.duration}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href={telegramLink(`Hello! I would like to book this service: ${service.name}.`)}>
                  <Button
                    variant="primary"
                    size="lg"
                    leftIcon={<Calendar className="w-5 h-5" />}
                  >
                    Schedule Now
                  </Button>
                </a>
                <a href={siteConfig.telegram}>
                  <Button
                    variant="outline"
                    size="lg"
                    leftIcon={<Phone className="w-5 h-5" />}
                  >
                    Telegram
                  </Button>
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Service Features */}
      <Section background="white" spacing="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* What's Included */}
            <Card padding="lg">
              <h2 className="text-2xl font-display font-bold text-secondary-900 mb-6">
                What&apos;s Included
              </h2>
              <div className="space-y-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-secondary-700">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Contact Card */}
            <Card variant="dark" padding="lg">
              <h2 className="text-2xl font-display font-bold text-white mb-4">
                Ready to Schedule?
              </h2>
              <p className="text-secondary-300 mb-6">
                Our service team is ready to help keep your vehicle running at its best.
                Schedule online or give us a call.
              </p>

              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-secondary-400 text-sm">Service Hours</p>
                  <p className="text-white font-semibold">
                    Mon-Fri: {siteConfig.hours.service.weekdays}
                  </p>
                  <p className="text-white font-semibold">
                    Saturday: {siteConfig.hours.service.saturday}
                  </p>
                </div>
                <div>
                  <p className="text-secondary-400 text-sm">Telegram</p>
                  <a
                    href={siteConfig.telegram}
                    className="text-white font-semibold hover:text-primary-400 transition-colors"
                  >
                    Write to us
                  </a>
                </div>
              </div>

              <a href={telegramLink(`Hello! I would like to book this service: ${service.name}.`)}>
                <Button variant="primary" fullWidth size="lg">
                  Schedule Service Appointment
                </Button>
              </a>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Other Services */}
      <Section background="white" spacing="lg">
        <Container>
          <ServicesGrid
            services={otherServices}
            title="Other Services"
            subtitle="Explore More"
            variant="compact"
            columns={4}
          />

          <div className="text-center mt-8">
            <Link href="/services">
              <Button variant="outline" leftIcon={<ChevronLeft className="w-4 h-4" />}>
                Back to All Services
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
