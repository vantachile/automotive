import { Hero } from '@/components/sections/hero';
import { VehicleGrid } from '@/components/sections/vehicle-grid';
import { ServicesGrid } from '@/components/sections/services-grid';
import { WhyUs } from '@/components/sections/why-us';
import { FinancingCalculator } from '@/components/sections/financing-calculator';
import { Testimonials } from '@/components/sections/testimonials';
import { TradeIn } from '@/components/sections/trade-in';
import { ContactSection } from '@/components/sections/contact-section';
import { Container, Section } from '@/components/ui/container';
import { vehicles, services, testimonials } from '@/lib/config';

export default function Home() {
  const featuredVehicles = vehicles.filter((v) => v.featured).slice(0, 6);
  const popularServices = services.filter((s) => s.popular);

  return (
    <>
      {/* Hero Section with Vehicle Search */}
      <Hero />

      {/* Featured Vehicles */}
      <Section background="darker" spacing="xl">
        <Container>
          <VehicleGrid
            vehicles={featuredVehicles}
            title="Featured Collection"
            subtitle="Exceptional Vehicles"
            showAll
            columns={3}
          />
        </Container>
      </Section>

      {/* Services */}
      <Section background="gradient" spacing="xl">
        <Container>
          <ServicesGrid
            services={popularServices}
            title="Premium Services"
            subtitle="Our Expertise"
            columns={3}
            showAll
          />
        </Container>
      </Section>

      {/* Why Choose Us */}
      <WhyUs />

      {/* Financing Calculator */}
      <FinancingCalculator />

      {/* Trade-In Section */}
      <TradeIn />

      {/* Testimonials */}
      <Testimonials
        testimonials={testimonials}
        variant="carousel"
      />

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}
