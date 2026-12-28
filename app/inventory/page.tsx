import type { Metadata } from 'next';
import { Container, Section } from '@/components/ui/container';
import { InventoryBrowser } from '@/components/sections/inventory-browser';
import { vehicles } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Luxury Vehicle Inventory',
  description: 'Browse our exclusive collection of luxury and exotic vehicles. Find your perfect Porsche, Ferrari, Lamborghini, Bentley, Rolls-Royce, and more.',
};

export default function InventoryPage() {
  return (
    <>
      {/* Page Header */}
      <Section background="spotlight" spacing="md">
        <Container>
          <div className="text-center py-8">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3">
              Browse Our Collection
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
              Luxury Vehicle Inventory
            </h1>
            <p className="text-xl text-chrome-400 max-w-2xl mx-auto">
              Discover our exceptional selection of {vehicles.length} premium automobiles,
              each representing the pinnacle of automotive excellence.
            </p>
          </div>
        </Container>
      </Section>

      {/* Inventory Browser with Filters */}
      <InventoryBrowser vehicles={vehicles} />
    </>
  );
}
