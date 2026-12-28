import type { Metadata } from 'next';
import { TradeIn } from '@/components/sections/trade-in';
import { Testimonials } from '@/components/sections/testimonials';
import { Container, Section } from '@/components/ui/container';
import { testimonials } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Trade-In Your Vehicle',
  description: 'Get an instant trade-in valuation for your luxury vehicle. Competitive offers, no obligation, and apply the value to any purchase.',
};

export default function TradeInPage() {
  return (
    <>
      {/* Page Header */}
      <Section background="spotlight" spacing="md">
        <Container>
          <div className="text-center py-8">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3">
              Instant Valuation
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
              Trade-In Your Vehicle
            </h1>
            <p className="text-xl text-chrome-400 max-w-2xl mx-auto">
              Get a competitive offer for your current vehicle in minutes.
              Our experts provide fair, transparent valuations.
            </p>
          </div>
        </Container>
      </Section>

      {/* Trade-In Section */}
      <TradeIn />

      {/* Testimonials */}
      <Testimonials
        testimonials={testimonials}
        title="What Clients Say"
        subtitle="Testimonials"
        variant="grid"
      />
    </>
  );
}
