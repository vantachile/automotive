import { notFound } from 'next/navigation';
import { VehicleDetail } from '@/components/sections/vehicle-detail';
import { VehicleGrid } from '@/components/sections/vehicle-grid';
import { Container, Section } from '@/components/ui/container';
import { vehicles } from '@/lib/config';

interface VehiclePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return vehicles.map((vehicle) => ({
    slug: vehicle.slug,
  }));
}

export async function generateMetadata({ params }: VehiclePageProps) {
  const resolvedParams = await params;
  const vehicle = vehicles.find((v) => v.slug === resolvedParams.slug);

  if (!vehicle) {
    return {
      title: 'Vehicle Not Found',
    };
  }

  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`,
    description: vehicle.description,
    openGraph: {
      title: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`,
      description: vehicle.description,
      images: vehicle.images,
    },
  };
}

export default async function VehiclePage({ params }: VehiclePageProps) {
  const resolvedParams = await params;
  const vehicle = vehicles.find((v) => v.slug === resolvedParams.slug);

  if (!vehicle) {
    notFound();
  }

  // Get similar vehicles (same make or body type, excluding current)
  const similarVehicles = vehicles
    .filter(
      (v) =>
        v.id !== vehicle.id &&
        (v.make === vehicle.make || v.bodyType === vehicle.bodyType)
    )
    .slice(0, 3);

  return (
    <>
      <VehicleDetail vehicle={vehicle} />

      {similarVehicles.length > 0 && (
        <Section background="gradient" spacing="lg">
          <Container>
            <VehicleGrid
              vehicles={similarVehicles}
              title="Similar Vehicles"
              subtitle="You May Also Like"
              columns={3}
            />
          </Container>
        </Section>
      )}
    </>
  );
}
