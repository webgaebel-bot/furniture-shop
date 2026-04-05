import { ArrowRight, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
import heroImg from '../assets/hero.png';
import PageHero from '../components/theme/PageHero';
import ProductCard from '../components/theme/ProductCard';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { adminStats, categories, testimonials, products } from '../data/products';

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 6);
  const heroBanner = {
    subtitle: 'Refresh your living space with our new arrivals',
    title: 'Spring Collection 2026',
    description: 'Discover handpicked furniture pieces that blend timeless elegance with modern design',
    cta: 'Shop Collection',
    link: '/products',
  };

  return (
    <div>
      <PageHero
        eyebrow={<span className="inline-flex items-center"><Sparkles className="mr-2 h-4 w-4" />{heroBanner.subtitle}</span>}
        title={heroBanner.title}
        description={heroBanner.description}
        ctaLabel={heroBanner.cta}
        ctaTo={heroBanner.link}
        secondaryLabel="Explore Categories"
        secondaryTo="/categories"
        image={heroImg}
        stats={[
          { label: 'Revenue', value: adminStats.totalRevenue.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }) },
          { label: 'Orders', value: adminStats.totalOrders.toLocaleString('en-US') },
          { label: 'Customers', value: adminStats.totalCustomers.toLocaleString('en-US') },
        ]}
      />

      <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Categories"
            title="Designed for every room in your home"
            description="Browse collections curated for quiet bedrooms, lively dining rooms, and statement living spaces."
          />
          <a href="/categories" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary-700">
            View full catalog
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <ThemePanel key={category.id}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-lg font-semibold text-primary-700">
                {category.name.slice(0, 1)}
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-gray-900">{category.name}</h3>
              <p className="mt-2 text-gray-600">{category.count} curated pieces</p>
            </ThemePanel>
          ))}
        </div>
      </section>

      <section id="featured" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Pieces"
            title="Best sellers chosen by designers and homeowners"
            description="Premium materials, soft silhouettes, and timeless finishes that bring warmth into modern spaces."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: Truck,
              title: 'White-glove delivery',
              body: 'Delivery teams bring, place, and assemble large pieces so your home is ready immediately.',
            },
            {
              icon: ShieldCheck,
              title: 'Quality guaranteed',
              body: 'Every item is inspected for finish quality, comfort, and structural integrity before dispatch.',
            },
            {
              icon: Sparkles,
              title: 'Seasonal styling support',
              body: 'Get curated pairing suggestions so new purchases work naturally with your existing decor.',
            },
          ].map((feature) => (
            <ThemePanel key={feature.title}>
              <feature.icon className="h-10 w-10 text-primary-600" />
              <h3 className="mt-6 text-2xl font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{feature.body}</p>
            </ThemePanel>
          ))}
        </div>
      </section>

      <section className="bg-[#201a17] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-300">
              Testimonials
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold">
              People keep coming back for comfort that lasts
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {testimonials.slice(0, 4).map((item) => (
              <ThemePanel key={item.id} className="border-white/10 bg-white/5 text-white backdrop-blur-sm">
                <div className="flex items-center gap-1 text-amber-300">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-6 text-lg leading-8 text-stone-200">"{item.content}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-stone-400">{item.role}</p>
                </div>
              </ThemePanel>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
