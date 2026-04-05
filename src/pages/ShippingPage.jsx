import { Clock3, PackageCheck, Truck } from 'lucide-react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';

export default function ShippingPage() {
  const steps = [
    {
      icon: Clock3,
      title: 'Dispatch within 2-4 business days',
      body: 'Orders are prepared carefully so the delivery experience matches the premium feel of the site.',
    },
    {
      icon: Truck,
      title: 'White-glove delivery',
      body: 'Large pieces are delivered, placed, and assembled by a professional team.',
    },
    {
      icon: PackageCheck,
      title: 'Careful arrival',
      body: 'Every package is handled with the same detail-oriented attitude as the storefront design.',
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow="Shipping"
        title="Delivery information that matches the rest of the site"
        description="This page keeps the same warm identity, because support content should feel like part of the brand too."
        ctaLabel="Browse products"
        ctaTo="/products"
        secondaryLabel="Contact support"
        secondaryTo="/contact"
        image="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1600"
        stats={[
          { label: 'Free shipping', value: '500+' },
          { label: 'Handling', value: 'Careful' },
          { label: 'Assembly', value: 'Included' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How it works"
          title="Simple steps, same premium tone"
          description="Shipping content stays visually aligned with the product and support pages."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {steps.map((step) => (
            <ThemePanel key={step.title}>
              <step.icon className="h-10 w-10 text-primary-600" />
              <h3 className="mt-6 text-2xl font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{step.body}</p>
            </ThemePanel>
          ))}
        </div>
      </section>
    </div>
  );
}
