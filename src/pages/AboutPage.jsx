import { BadgeCheck, Palette, Ruler } from 'lucide-react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { testimonials } from '../data/products';

export default function AboutPage() {
  const values = [
    {
      icon: Palette,
      title: 'Intentional styling',
      body: 'Every page uses the same earthy palette, soft contrast, and airy spacing so the brand feels steady.',
    },
    {
      icon: Ruler,
      title: 'Practical proportion',
      body: 'Layouts are built to feel roomy on desktop and structured on mobile without visual clutter.',
    },
    {
      icon: BadgeCheck,
      title: 'Trusted quality',
      body: 'The tone of the site mirrors the idea of furniture that is reliable, durable, and worth the investment.',
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        title="Furniture made to feel calm, warm, and lived in"
        description="We designed this site so every page shares one visual voice: handcrafted warmth, modern structure, and easy browsing."
        ctaLabel="See products"
        ctaTo="/products"
        secondaryLabel="Contact team"
        secondaryTo="/contact"
        image="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1600"
        stats={[
          { label: 'Design focus', value: 'Warm minimal' },
          { label: 'Service style', value: 'White glove' },
          { label: 'Support', value: 'Human-first' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why it works"
          title="The theme is intentionally consistent across every page"
          description="That consistency makes browsing feel premium and reduces the feeling of jumping between unrelated sections."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {values.map((value) => (
            <ThemePanel key={value.title}>
              <value.icon className="h-10 w-10 text-primary-600" />
              <h3 className="mt-6 text-2xl font-semibold text-gray-900">{value.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{value.body}</p>
            </ThemePanel>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <ThemePanel>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-600">
                Process
              </p>
              <h2 className="mt-3 text-3xl font-serif font-bold text-gray-900">
                From discovery to delivery
              </h2>
              <div className="mt-8 space-y-5">
                {[
                  ['Discover', 'Browse categories, filters, and inspiration sections with a calm visual rhythm.'],
                  ['Choose', 'Compare products with clear pricing, ratings, and room-friendly descriptions.'],
                  ['Enjoy', 'Complete the journey with a warm checkout, delivery details, and aftercare.'],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-2xl bg-stone-50 p-4">
                    <p className="font-semibold text-gray-900">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-gray-600">{copy}</p>
                  </div>
                ))}
              </div>
            </ThemePanel>

            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.slice(0, 4).map((item) => (
                <ThemePanel key={item.id}>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
                    Trusted by {item.role}
                  </p>
                  <p className="mt-4 leading-7 text-gray-600">"{item.content}"</p>
                  <div className="mt-6">
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.role}</p>
                  </div>
                </ThemePanel>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
